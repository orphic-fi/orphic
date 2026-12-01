// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

// CUSTOM, UNAUDITED. Small glue written for Orphic; every HyperCore call goes through hyper-evm-lib (Obsidian Audits,
// MIT) unchanged, and the share token is OpenZeppelin's ERC4626 unchanged.

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {ERC4626} from "@openzeppelin/contracts/token/ERC20/extensions/ERC4626.sol";
import {Math} from "@openzeppelin/contracts/utils/math/Math.sol";
import {CoreWriterLib} from "@hyper-evm-lib/src/CoreWriterLib.sol";
import {PrecompileLib} from "@hyper-evm-lib/src/PrecompileLib.sol";
import {HLConstants} from "@hyper-evm-lib/src/common/HLConstants.sol";
import {HLConversions} from "@hyper-evm-lib/src/common/HLConversions.sol";

/// @title HlpAdapter
/// @notice Junior's leg in Hyperliquid's HLP vault. An ERC-4626 over USDC with exactly one holder, the junior vault,
///         so junior adds it with its existing addVault and values it with its existing vaultAssets read.
///         USDC moves EVM -> Core spot -> (perp, standard accounts only) -> HLP and back, one step per call, each
///         step called by junior's agent through junior.execute. Every destination is fixed: this contract's own
///         Core account, the HLP vault set at deploy, and the USDC system address back to this contract on HyperEVM.
///
///         Valuation is USDC here + Core spot USDC + Core perp withdrawable + HLP equity, read from the precompiles.
///         A Core step takes a few seconds to land (EVM escrow, vault transfer delay, Core -> EVM credit), and while it
///         is in the air the reads undercount. So for FLIGHT after any step totalAssets reverts on purpose: junior then
///         treats the venue as unreadable and refuses deposits and settle until the step has landed, and the next
///         step cannot start before it either. Nothing in this design can overcount.
contract HlpAdapter is ERC4626 {
    uint256 public constant FLIGHT = 5 minutes; // observed landing 2 to 30 s; generous on purpose
    uint64 public constant MIN_VAULT_DEPOSIT = 5e6; // Hyperliquid silently drops vault deposits under 5 USDC
    uint256 public constant MIN_FIRST_DEPOSIT = 1e6; // first deposit into an empty leg: at least 1 USDC
    uint64 internal constant USDC_TOKEN = HLConstants.USDC_TOKEN_INDEX;

    address public immutable junior;
    address public immutable hlp;
    uint256 public flightEnds; // no valuation and no new step before this

    event Step(bytes32 indexed kind, uint256 amount, uint256 flightEnds);

    error OnlyJunior();
    error InFlight(uint256 until);
    error NotActivated();
    error BelowMinimum();
    error BadAddress();

    constructor(IERC20 usdc, address junior_, address hlp_)
        ERC20("Orphic HLP leg", "ohlpUSDC")
        ERC4626(usdc)
    {
        if (address(usdc) != HLConstants.usdc() || junior_ == address(0) || hlp_ == address(0)) revert BadAddress();
        junior = junior_;
        hlp = hlp_;
    }

    modifier onlyJunior() {
        if (msg.sender != junior) revert OnlyJunior();
        _;
    }

    modifier landed() {
        if (block.timestamp < flightEnds) revert InFlight(flightEnds);
        _;
    }

    /* VALUATION */

    /// @notice Reverts while a Core step is in the air (see contract notes), never returns a partial number.
    ///         With no shares out it reports 0: the 1 USDC that Core activation leaves here, or any other gift that
    ///         arrives before junior's first deposit, then cannot set the share price. Junior's first deposit is
    ///         priced at the clean rate and every such gift becomes junior's the moment junior holds shares.
    function totalAssets() public view override returns (uint256) {
        if (block.timestamp < flightEnds) revert InFlight(flightEnds);
        if (totalSupply() == 0) return 0;
        return IERC20(asset()).balanceOf(address(this)) + coreAssets();
    }

    /// @dev 6 extra share decimals (OpenZeppelin's own mitigation): one share is 1e-12 USDC, so rounding on any
    ///      deposit or withdraw costs at most a few wei, whatever arrives as a gift later.
    function _decimalsOffset() internal pure override returns (uint8) {
        return 6;
    }

    /// @notice USDC this contract holds on HyperCore, 6 decimals: spot + perp withdrawable + HLP equity.
    ///         On a unified account perp reads zero and spot holds the balance, so nothing is counted twice.
    function coreAssets() public view returns (uint256) {
        if (!PrecompileLib.coreUserExists(address(this))) return 0;
        uint64 spotWei = PrecompileLib.spotBalance(address(this), USDC_TOKEN).total;
        uint256 spot = HLConversions.weiToEvm(USDC_TOKEN, spotWei);
        uint256 perp = PrecompileLib.withdrawable(address(this));
        uint256 vault = PrecompileLib.userVaultEquity(address(this), hlp).equity;
        return spot + perp + vault;
    }

    /// @notice USDC sitting here on HyperEVM, the only USDC a redeem can pay right now.
    function idle() public view returns (uint256) {
        return IERC20(asset()).balanceOf(address(this));
    }

    /* ERC-4626: one holder, and it is junior */

    function maxDeposit(address receiver) public view override returns (uint256) {
        return receiver == junior ? type(uint256).max : 0;
    }

    function maxMint(address receiver) public view override returns (uint256) {
        return receiver == junior ? type(uint256).max : 0;
    }

    function maxWithdraw(address owner) public view override returns (uint256) {
        if (owner != junior) return 0;
        return Math.min(_convertToAssets(balanceOf(owner), Math.Rounding.Floor), idle());
    }

    function maxRedeem(address owner) public view override returns (uint256) {
        if (owner != junior) return 0;
        return Math.min(balanceOf(owner), _convertToShares(idle(), Math.Rounding.Floor));
    }

    function _deposit(address caller, address receiver, uint256 assets, uint256 shares) internal override {
        if (caller != junior || receiver != junior) revert OnlyJunior();
        // A first deposit of at least 1 USDC keeps OpenZeppelin's virtual shares under one millionth of the leg.
        if (totalSupply() == 0 && assets < MIN_FIRST_DEPOSIT) revert BelowMinimum();
        super._deposit(caller, receiver, assets, shares);
    }

    function _withdraw(address caller, address receiver, address owner, uint256 assets, uint256 shares)
        internal
        override
    {
        if (caller != junior || receiver != junior || owner != junior) revert OnlyJunior();
        super._withdraw(caller, receiver, owner, assets, shares);
    }

    /// @dev Shares never leave junior: minted to it, burned from it, nothing else.
    function _update(address from, address to, uint256 value) internal override {
        if ((from != address(0) && from != junior) || (to != address(0) && to != junior)) revert OnlyJunior();
        super._update(from, to, value);
    }

    /* CORE STEPS (junior's agent, through junior.execute) */

    /// @notice HyperEVM -> this contract's Core spot. The Core account must exist first (activated with a
    ///         CoreDepositWallet.depositFor of more than 1 USDC), or the bridge would strand the USDC in EVM escrow.
    function toCore(uint256 amount) external onlyJunior landed {
        if (!PrecompileLib.coreUserExists(address(this))) revert NotActivated();
        CoreWriterLib.bridgeToCore(USDC_TOKEN, amount);
        _fly("toCore", amount);
    }

    /// @notice Core spot -> perp, needed only on a standard (not unified) account. 6 decimals.
    function toPerp(uint64 usd) external onlyJunior landed {
        CoreWriterLib.transferUsdClass(usd, true);
        _fly("toPerp", usd);
    }

    /// @notice Core perp -> spot, the way back on a standard account. 6 decimals.
    function toSpot(uint64 usd) external onlyJunior landed {
        CoreWriterLib.transferUsdClass(usd, false);
        _fly("toSpot", usd);
    }

    /// @notice Into HLP. 6 decimals, at least 5 USDC. Starts HLP's 4-day lock on the whole position.
    function toHlp(uint64 usd) external onlyJunior landed {
        if (usd < MIN_VAULT_DEPOSIT) revert BelowMinimum();
        CoreWriterLib.vaultTransfer(hlp, true, usd);
        _fly("toHlp", usd);
    }

    /// @notice Out of HLP. 6 decimals. Reverts while HLP's lock runs (checked by hyper-evm-lib). A partial withdraw
    ///         must leave at least 5 USDC in HLP or Hyperliquid drops it.
    function fromHlp(uint64 usd) external onlyJunior landed {
        CoreWriterLib.vaultTransfer(hlp, false, usd);
        _fly("fromHlp", usd);
    }

    /// @notice Core spot -> this contract on HyperEVM, 6 decimals. Leave spot room for the bridge fee (about 1 USDC
    ///         on the first send, about 0.001 after) or Hyperliquid drops the send.
    function toEvm(uint256 amount) external onlyJunior landed {
        CoreWriterLib.bridgeToEvm(USDC_TOKEN, amount, true);
        _fly("toEvm", amount);
    }

    function _fly(bytes32 kind, uint256 amount) internal {
        flightEnds = block.timestamp + FLIGHT;
        emit Step(kind, amount, flightEnds);
    }
}
