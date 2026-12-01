// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {IERC4626} from "@openzeppelin/contracts/interfaces/IERC4626.sol";
import {JuniorVault} from "../../src/JuniorVault.sol";
import {HlpAdapter} from "../../src/HlpAdapter.sol";
import {PrecompileLib} from "@hyper-evm-lib/src/PrecompileLib.sol";
import {HyperCore} from "@hyper-evm-lib/test/simulation/HyperCore.sol";
import {CoreSimulatorLib} from "@hyper-evm-lib/test/simulation/CoreSimulatorLib.sol";

/// Share-price checks for the HLP leg, on today's chain state (junior v1.2 with the first adapter already wired as
/// vault 2). Core activation is reproduced the way it happened live: the account exists and holds 1 USDC of spot
/// before junior owns a single share. Run: forge test --match-path test/fork/HlpAdapterShares* \
///   --fork-url https://rpc.hyperliquid.xyz/evm
contract HlpAdapterSharesForkTest is Test {
    JuniorVault constant junior = JuniorVault(0xF293D890De6755aB40B8cbD60872aa00351796CE);
    IERC20 constant usdc = IERC20(0xb88339CB7199b77E23DB6E890353E22632Ba630f);
    address constant HLP = 0xdfc24b077bc1425AD1DEA75bCB6f8158E10Df303;
    address constant owner = 0x2DBE1Ba83084dAF698Acea79CBAfe0493f42FecC;
    address constant agent = 0xC772F0ea992236dA71Fa30b8899D71B680866956;
    address constant LIVE_V1 = 0x473e2B09202cC9f917BD307a5bC38BC1dE300AE1; // deployed 1 Dec, block 52757060
    uint256 constant NO_RECEIVER = type(uint256).max;
    uint64 constant USDC_TOKEN = 0;

    HyperCore hyperCore;
    HlpAdapter adapter;
    uint256 idx; // adapter's index in junior.vaults

    function setUp() public {
        hyperCore = CoreSimulatorLib.init();
        adapter = new HlpAdapter(usdc, address(junior), HLP);
        CoreSimulatorLib.makeAddressPersistent(address(adapter));
        CoreSimulatorLib.makeAddressPersistent(LIVE_V1);
        _wire(address(adapter));
        idx = _indexOf(address(adapter));
        deal(address(usdc), address(junior), usdc.balanceOf(address(junior)) + 2_000_000e6);
        CoreSimulatorLib.nextBlock();
    }

    function _wire(address a) internal {
        vm.startPrank(owner);
        junior.addVault(a);
        junior.setApprovalRule(address(usdc), a, true);
        junior.setRule(a, IERC4626.deposit.selector, true, 32);
        junior.setRule(a, IERC4626.redeem.selector, true, 32);
        junior.setRule(a, IERC4626.withdraw.selector, true, 32);
        junior.setRule(a, HlpAdapter.toCore.selector, true, NO_RECEIVER);
        junior.setRule(a, HlpAdapter.toPerp.selector, true, NO_RECEIVER);
        junior.setRule(a, HlpAdapter.toSpot.selector, true, NO_RECEIVER);
        junior.setRule(a, HlpAdapter.toHlp.selector, true, NO_RECEIVER);
        junior.setRule(a, HlpAdapter.fromHlp.selector, true, NO_RECEIVER);
        junior.setRule(a, HlpAdapter.toEvm.selector, true, NO_RECEIVER);
        vm.stopPrank();
    }

    function _indexOf(address a) internal view returns (uint256) {
        for (uint256 i; i < junior.vaultsLength(); i++) if (junior.vaults(i) == a) return i;
        revert("not a vault");
    }

    /// Live activation: Core account exists with `usd` of spot USDC on it (6 decimals), nothing else.
    function _activateLike(address a, uint256 usd) internal {
        CoreSimulatorLib.forceAccountActivation(a);
        CoreSimulatorLib.forceSpotBalance(a, USDC_TOKEN, uint64(usd * 100)); // Core USDC wei has 8 decimals
    }

    function _deposit(address a, uint256 assets) internal {
        vm.startPrank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (a, assets)));
        junior.execute(a, abi.encodeCall(IERC4626.deposit, (assets, address(junior))));
        vm.stopPrank();
    }

    function _exec(bytes memory data) internal {
        vm.prank(agent);
        junior.execute(address(adapter), data);
    }

    function _land() internal {
        CoreSimulatorLib.nextBlock();
        vm.warp(block.timestamp + adapter.FLIGHT());
    }

    /* The bug, on the adapter that is live today */

    function test_liveV1_isBroken_sharesWorthADollarEach() public {
        _activateLike(LIVE_V1, 1e6);
        _deposit(LIVE_V1, 20e6);
        uint256 shares = IERC4626(LIVE_V1).balanceOf(address(junior));
        assertEq(shares, 19, "v1: 20 USDC buys 19 shares, each about 1.05 USDC");
        // Junior put in 20 and the adapter holds 21, yet junior's books show under 20: OpenZeppelin's one virtual
        // share owns 1/20 of everything, the activation dollar and every future HLP gain included.
        assertLt(junior.vaultAssets(_indexOf(LIVE_V1)), 20e6, "v1: junior books less than it deposited");
        CoreSimulatorLib.forceSpotBalance(LIVE_V1, USDC_TOKEN, uint64(3e6 * 100)); // +2 USDC of gain on Core
        uint256 seen = junior.vaultAssets(_indexOf(LIVE_V1));
        assertLt(seen, 22e6 - 100_000, "v1: junior misses about 5% of every gain");
    }

    /* The fix */

    function test_fixed_firstDepositAfterLiveActivation_isClean() public {
        _activateLike(address(adapter), 1e6);
        assertEq(adapter.totalAssets(), 0, "no shares out: the activation dollar does not set the price");
        _deposit(address(adapter), 20e6);
        assertEq(adapter.balanceOf(address(junior)), 20e6 * 1e6, "one share per 1e-12 USDC");
        // The activation dollar is junior's now: 20 deposited + 1 on Core, less at most a few wei of rounding.
        assertApproxEqAbs(junior.vaultAssets(idx), 21e6, 2);
    }

    /// Any gift before the first deposit, any first deposit size: price stays clean and the gift goes to junior.
    function testFuzz_fixed_giftBeforeFirstDeposit(uint256 gift, uint256 first) public {
        gift = bound(gift, 0, 1_000_000e6); // up to 1M USDC dropped on the adapter first
        first = bound(first, 1e6, 1_000_000e6); // the adapter refuses a first deposit under 1 USDC
        deal(address(usdc), address(adapter), gift);
        _deposit(address(adapter), first);
        assertEq(adapter.balanceOf(address(junior)), first * 1e6);
        // OpenZeppelin's virtual shares keep 1e6 of (first * 1e6 + 1e6) shares: at most 1/first of a wei per wei,
        // i.e. under one millionth of the gift when the first deposit is at least 1 USDC.
        assertApproxEqAbs(junior.vaultAssets(idx), first + gift, 2 + (first + gift) / first, "junior owns the gift");
    }

    /// Full trip through HLP with a gain, after the live-style activation: junior ends with all of it, to the wei.
    function testFuzz_fixed_roundTripThroughHlp(uint256 amount, uint256 gainBps) public {
        amount = bound(amount, 10e6, 500_000e6);
        gainBps = bound(gainBps, 0, 3000); // 0 to +30%
        _activateLike(address(adapter), 1e6);
        uint256 idle0 = usdc.balanceOf(address(junior));
        _deposit(address(adapter), amount);
        _exec(abi.encodeCall(HlpAdapter.toCore, (amount)));
        _land();
        // spot now holds amount + the activation dollar
        _exec(abi.encodeCall(HlpAdapter.toPerp, (uint64(amount))));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toHlp, (uint64(amount))));
        _land();
        assertApproxEqAbs(junior.vaultAssets(idx), amount + 1e6, 2);

        CoreSimulatorLib.setVaultMultiplier(HLP, uint64(1e18 + gainBps * 1e14));
        uint256 inHlp = PrecompileLib.userVaultEquity(address(adapter), HLP).equity;
        assertApproxEqAbs(junior.vaultAssets(idx), inHlp + 1e6, 2, "junior sees the gain at once");

        vm.warp(block.timestamp + 4 days);
        _exec(abi.encodeCall(HlpAdapter.fromHlp, (uint64(inHlp))));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toSpot, (uint64(inHlp))));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toEvm, (inHlp))); // leaves the activation dollar on Core
        _land();
        uint256 total = adapter.idle() + adapter.coreAssets();
        assertApproxEqAbs(junior.vaultAssets(idx), total, 2, "book value = what the adapter really holds");

        uint256 w = adapter.maxWithdraw(address(junior));
        assertApproxEqAbs(w, adapter.idle(), 2, "everything on HyperEVM can be taken back");
        _exec(abi.encodeCall(IERC4626.withdraw, (w, address(junior), address(junior))));
        assertEq(usdc.balanceOf(address(junior)), idle0 - amount + w);
        assertGe(w + 2, inHlp, "junior got principal plus HLP gain back");
        assertApproxEqAbs(junior.vaultAssets(idx), adapter.coreAssets(), 2, "what stays on Core stays on junior's books");
    }

    /// Many small partial withdraws: each pays exactly what was asked and junior's books move by exactly that.
    function test_fixed_manyPartialWithdraws_noDrift() public {
        _activateLike(address(adapter), 1e6);
        _deposit(address(adapter), 100e6);
        uint256 book = junior.vaultAssets(idx);
        for (uint256 i; i < 50; i++) {
            uint256 amt = 1e6 + i * 13_337; // odd sizes
            _exec(abi.encodeCall(IERC4626.withdraw, (amt, address(junior), address(junior))));
            uint256 nowBook = junior.vaultAssets(idx);
            assertApproxEqAbs(book - nowBook, amt, 2, "books move by what was paid, to the wei");
            book = nowBook;
        }
        assertApproxEqAbs(junior.vaultAssets(idx), adapter.idle() + adapter.coreAssets(), 50, "no drift after 50 moves");
    }

    /// Anyone can gift the adapter; it only ever raises junior's book, never anyone else's claim.
    function test_fixed_giftMidLife_goesToJunior() public {
        _activateLike(address(adapter), 1e6);
        _deposit(address(adapter), 50e6);
        uint256 book = junior.vaultAssets(idx);
        deal(address(usdc), address(adapter), usdc.balanceOf(address(adapter)) + 7e6);
        assertApproxEqAbs(junior.vaultAssets(idx), book + 7e6, 2);
    }

    /// Junior empties the leg, something is left or arrives later; the next deposit picks it all up for junior.
    function test_fixed_zeroSupplyThenLeftovers_recapturedByNextDeposit() public {
        _deposit(address(adapter), 30e6);
        uint256 s = adapter.maxRedeem(address(junior));
        _exec(abi.encodeCall(IERC4626.redeem, (s, address(junior), address(junior))));
        assertEq(adapter.totalSupply(), 0);
        _activateLike(address(adapter), 3e6); // e.g. dust left on Core, or a gift
        deal(address(usdc), address(adapter), usdc.balanceOf(address(adapter)) + 2e6);
        assertEq(adapter.totalAssets(), 0);
        _deposit(address(adapter), 5e6);
        assertEq(adapter.balanceOf(address(junior)), 5e6 * 1e6, "clean price again");
        assertApproxEqAbs(junior.vaultAssets(idx), adapter.idle() + adapter.coreAssets(), 2, "leftovers are junior's");
        assertGe(junior.vaultAssets(idx) + 2, 10e6);
    }

    function test_fixed_firstDepositUnderOneUsdcRefused() public {
        vm.startPrank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 999_999)));
        vm.expectRevert(HlpAdapter.BelowMinimum.selector);
        junior.execute(address(adapter), abi.encodeCall(IERC4626.deposit, (999_999, address(junior))));
        vm.stopPrank();
    }

    /// The old adapter, once removed, leaves junior's valuation intact (junior holds none of its shares).
    function test_removeLiveV1_keepsJuniorWhole() public {
        uint256 n = junior.vaultsLength();
        uint256 i = _indexOf(LIVE_V1);
        vm.prank(owner);
        junior.removeVault(i);
        assertFalse(junior.isVault(LIVE_V1));
        assertEq(junior.vaultsLength(), n - 1);
        assertEq(IERC4626(LIVE_V1).balanceOf(address(junior)), 0, "junior held nothing in it");
        vm.prank(agent);
        vm.expectRevert();
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (LIVE_V1, 1)));
    }
}
