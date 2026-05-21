// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.20;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title OpenZiplineToken
 * @dev Implementation of an ERC-20 token using OpenZeppeline with a custom minting function.
 */
contract OZToken is ERC20, Ownable {
    /**
     * @notice Constructor that initilizes the ERC20 token and Ownable context.
     * @param initialOwner The address that will receive the initial supply and the owner role.
     */
    constructor(
        address initialOwner
    ) ERC20("OPenZepplineToken", "OZT") Ownable(initialOwner) {
        _mint(initialOwner, 1000000 * 10 ** decimals());
    }

    /**
     * @notice Mints new tokens to the specified address.
     * @dev Restricted tot he owner of the contract.
     * @param to The Address to receive the minted tokens.
     * @param amount The number of tokens to mint (in smallest units).
     */
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
