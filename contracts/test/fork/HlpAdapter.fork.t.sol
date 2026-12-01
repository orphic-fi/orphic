// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {IERC4626} from "@openzeppelin/contracts/interfaces/IERC4626.sol";
import {JuniorVault} from "../../src/JuniorVault.sol";
import {HlpAdapter} from "../../src/HlpAdapter.sol";
import {CoreWriterLib} from "@hyper-evm-lib/src/CoreWriterLib.sol";
import {PrecompileLib} from "@hyper-evm-lib/src/PrecompileLib.sol";
import {HLConstants} from "@hyper-evm-lib/src/common/HLConstants.sol";
import {HyperCore} from "@hyper-evm-lib/test/simulation/HyperCore.sol";
import {CoreSimulatorLib} from "@hyper-evm-lib/test/simulation/CoreSimulatorLib.sol";

/// Junior v1.2 as deployed on HyperEVM (forked), wired to a fresh HlpAdapter exactly as the deploy plan will wire it,
/// with HyperCore simulated by hyper-evm-lib's CoreSimulatorLib. Run: forge test --match-path test/fork/HlpAdapter* \
///   --fork-url https://rpc.hyperliquid.xyz/evm
contract HlpAdapterForkTest is Test {
    JuniorVault constant junior = JuniorVault(0xF293D890De6755aB40B8cbD60872aa00351796CE);
    IERC20 constant usdc = IERC20(0xb88339CB7199b77E23DB6E890353E22632Ba630f);
    address constant HLP = 0xdfc24b077bc1425AD1DEA75bCB6f8158E10Df303;
    address constant owner = 0x2DBE1Ba83084dAF698Acea79CBAfe0493f42FecC;
    address constant agent = 0xC772F0ea992236dA71Fa30b8899D71B680866956;
    uint256 constant NO_RECEIVER = type(uint256).max;

    HyperCore hyperCore;
    HlpAdapter adapter;

    function setUp() public {
        hyperCore = CoreSimulatorLib.init();
        adapter = new HlpAdapter(usdc, address(junior), HLP);
        CoreSimulatorLib.makeAddressPersistent(address(adapter));

        // The owner's wiring, one call each, as plan11 will send them.
        vm.startPrank(owner);
        junior.addVault(address(adapter));
        junior.setApprovalRule(address(usdc), address(adapter), true);
        junior.setRule(address(adapter), IERC4626.deposit.selector, true, 32);
        junior.setRule(address(adapter), IERC4626.redeem.selector, true, 32);
        junior.setRule(address(adapter), IERC4626.withdraw.selector, true, 32);
        junior.setRule(address(adapter), HlpAdapter.toCore.selector, true, NO_RECEIVER);
        junior.setRule(address(adapter), HlpAdapter.toPerp.selector, true, NO_RECEIVER);
        junior.setRule(address(adapter), HlpAdapter.toSpot.selector, true, NO_RECEIVER);
        junior.setRule(address(adapter), HlpAdapter.toHlp.selector, true, NO_RECEIVER);
        junior.setRule(address(adapter), HlpAdapter.fromHlp.selector, true, NO_RECEIVER);
        junior.setRule(address(adapter), HlpAdapter.toEvm.selector, true, NO_RECEIVER);
        vm.stopPrank();

        // Give junior 100 USDC of idle to work with (a gift as far as its accounting goes).
        deal(address(usdc), address(junior), usdc.balanceOf(address(junior)) + 100e6);

        // Junior's other venues (senior's kHYPE markets) price through HyperCore precompiles that the simulator only
        // partly reproduces, so their reads on this fork come and go. Assertions below therefore check junior's view
        // of this leg (vaultAssets of the leg) and its idle USDC, which are exact, rather than junior's whole NAV.
        CoreSimulatorLib.nextBlock();
    }

    function _exec(bytes memory data) internal {
        vm.prank(agent);
        junior.execute(address(adapter), data);
    }

    function _land() internal {
        CoreSimulatorLib.nextBlock();
        vm.warp(block.timestamp + adapter.FLIGHT());
    }

    function _activate() internal {
        CoreSimulatorLib.forceAccountActivation(address(adapter));
    }

    function test_roundTrip_valueConservedAndYieldReachesJunior() public {
        _activate();
        uint256 idle0 = usdc.balanceOf(address(junior));

        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 100e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (100e6, address(junior))));
        assertEq(usdc.balanceOf(address(junior)), idle0 - 100e6);
        assertEq(adapter.balanceOf(address(junior)), adapter.convertToShares(100e6));
        assertEq(junior.vaultAssets(2), 100e6, "junior values its leg at what it put in");
        _exec(abi.encodeCall(HlpAdapter.toCore, (100e6)));
        // In flight: the adapter refuses to be valued, so junior refuses deposits and settle.
        vm.expectRevert();
        adapter.totalAssets();
        vm.expectRevert(abi.encodeWithSelector(HlpAdapter.InFlight.selector, block.timestamp + adapter.FLIGHT()));
        _exec(abi.encodeCall(HlpAdapter.toPerp, (100e6)));
        address user = makeAddr("depositor");
        deal(address(usdc), user, 10e6);
        vm.startPrank(user);
        usdc.approve(address(junior), 10e6);
        vm.expectRevert(JuniorVault.VenueBroken.selector);
        junior.deposit(10e6, user);
        vm.stopPrank();

        _land();
        assertEq(adapter.totalAssets(), 100e6, "on Core spot after landing");
        assertEq(junior.vaultAssets(2), 100e6);

        _exec(abi.encodeCall(HlpAdapter.toPerp, (100e6)));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toHlp, (100e6)));
        _land();
        assertEq(PrecompileLib.userVaultEquity(address(adapter), HLP).equity, 100e6, "in HLP");
        assertEq(adapter.totalAssets(), 100e6);
        assertEq(junior.vaultAssets(2), 100e6);

        // HLP earns 2%: junior's valuation of the leg sees it.
        CoreSimulatorLib.setVaultMultiplier(HLP, 1.02e18);
        assertEq(adapter.totalAssets(), 102e6);
        assertApproxEqAbs(junior.vaultAssets(2), 102e6, 1); // ERC-4626 rounds down by at most 1 wei

        // Locked right after deposit: hyper-evm-lib refuses before anything is sent.
        vm.expectRevert();
        _exec(abi.encodeCall(HlpAdapter.fromHlp, (102e6)));

        vm.warp(block.timestamp + 4 days);
        _exec(abi.encodeCall(HlpAdapter.fromHlp, (102e6)));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toSpot, (102e6)));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toEvm, (102e6)));
        _land();
        assertEq(adapter.idle(), 102e6, "back on HyperEVM");
        assertEq(adapter.coreAssets(), 0);

        uint256 idleBefore = usdc.balanceOf(address(junior));
        uint256 shares = adapter.maxRedeem(address(junior));
        _exec(abi.encodeCall(IERC4626.redeem, (shares, address(junior), address(junior))));
        assertApproxEqAbs(usdc.balanceOf(address(junior)) - idleBefore, 102e6, 1, "junior got principal plus yield");
        assertEq(adapter.totalSupply(), 0);
        assertEq(junior.vaultAssets(2), 0);
    }

    function test_hlpLossIsJuniorsLoss() public {
        _activate();
        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 100e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (100e6, address(junior))));
        _exec(abi.encodeCall(HlpAdapter.toCore, (100e6)));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toPerp, (100e6)));
        _land();
        _exec(abi.encodeCall(HlpAdapter.toHlp, (100e6)));
        _land();
        assertEq(junior.vaultAssets(2), 100e6);
        CoreSimulatorLib.setVaultMultiplier(HLP, 0.9e18); // HLP draws down 10%
        assertEq(adapter.totalAssets(), 90e6);
        assertApproxEqAbs(junior.vaultAssets(2), 90e6, 1, "first loss lands on junior's valuation, exactly");
    }

    function test_settleWorksOnceLanded() public {
        _activate();
        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 50e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (50e6, address(junior))));
        vm.warp(junior.lastSettle() + junior.SETTLE_INTERVAL());
        _exec(abi.encodeCall(HlpAdapter.toCore, (50e6)));
        vm.expectRevert(JuniorVault.VenueBroken.selector);
        junior.settle();
        _land();
        junior.settle();
        assertGt(junior.pricePerShare(), 0);
    }

    function test_toCoreRefusesBeforeActivation() public {
        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 10e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (10e6, address(junior))));
        vm.expectRevert(HlpAdapter.NotActivated.selector);
        _exec(abi.encodeCall(HlpAdapter.toCore, (10e6)));
    }

    function test_vaultDepositBelowFiveRefused() public {
        _activate();
        vm.expectRevert(HlpAdapter.BelowMinimum.selector);
        _exec(abi.encodeCall(HlpAdapter.toHlp, (4_999_999)));
    }

    function test_onlyJuniorCanAct() public {
        _activate();
        address stranger = makeAddr("stranger");
        deal(address(usdc), stranger, 10e6);
        vm.startPrank(stranger);
        usdc.approve(address(adapter), 10e6);
        vm.expectRevert(); // maxDeposit(stranger) = 0
        adapter.deposit(10e6, stranger);
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.deposit(10e6, address(junior)); // even paying in for junior: only junior deposits
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.toCore(1e6);
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.fromHlp(1e6);
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.toEvm(1e6);
        vm.stopPrank();
        // The agent cannot route a redeem anywhere but junior: junior's own receiver check stops it first.
        vm.prank(agent);
        vm.expectRevert(JuniorVault.BadReceiver.selector);
        junior.execute(address(adapter), abi.encodeCall(IERC4626.redeem, (1, stranger, address(junior))));
        // And the agent cannot call the adapter directly.
        vm.prank(agent);
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.toCore(1e6);
    }

    function test_sharesNeverLeaveJunior() public {
        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 10e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (10e6, address(junior))));
        vm.prank(address(junior));
        vm.expectRevert(HlpAdapter.OnlyJunior.selector);
        adapter.transfer(makeAddr("x"), 1);
        // and junior's own rules never allow a raw transfer of a venue's shares
        vm.prank(owner);
        vm.expectRevert(JuniorVault.NotAllowed.selector);
        junior.setRule(address(adapter), IERC20.transfer.selector, true, 0);
    }

    function test_redeemLimitedToIdleOnEvm() public {
        _activate();
        vm.prank(agent);
        junior.execute(address(usdc), abi.encodeCall(IERC20.approve, (address(adapter), 40e6)));
        _exec(abi.encodeCall(IERC4626.deposit, (40e6, address(junior))));
        _exec(abi.encodeCall(HlpAdapter.toCore, (30e6)));
        _land();
        assertEq(adapter.maxWithdraw(address(junior)), 10e6, "only the 10 still on HyperEVM can be paid now");
        vm.prank(agent);
        vm.expectRevert();
        junior.execute(address(adapter), abi.encodeCall(IERC4626.withdraw, (11e6, address(junior), address(junior))));
        _exec(abi.encodeCall(IERC4626.withdraw, (10e6, address(junior), address(junior))));
        assertEq(adapter.totalAssets(), 30e6);
    }
}
