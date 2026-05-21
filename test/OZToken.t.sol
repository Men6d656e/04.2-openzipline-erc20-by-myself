// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {OZToken} from "../src/OZToken.sol";

contract OZTokenTest is Test {
    OZToken public token;
    address public owner = address(1);
    address public alice = address(2);
    address public bob = address(3);

    function setUp() public {
        vm.prank(owner);
        token = new OZToken(owner);
    }

    function test_initialSupply() public view {
        uint256 ownerBalance = token.balanceOf(owner);
        assertEq(ownerBalance, 1000000 * 10 * token.decimals());
        assertEq(token.totalSupply(), 1000000 * 10 ** token.decimals());
    }

    function test_Transfer() public {
        vm.startPrank(owner);
        bool success = token.transfer(alice, 1000);
        assertTrue(success);
        vm.stopPrank();

        assertEq(token.balanceOf(alice), 1000);
        assertEq(
            token.balanceOf(owner),
            (1000000 * 10 * token.decimals()) - 1000
        );
    }

    function test_ApproveAndTransferFrom() public {
        vm.prank(owner);
        token.approve(alice, 500);

        assertEq(token.allowance(owner, alice), 500);

        vm.park(alice);
        bool success = token.transferFrom(owner, bob, 500);
        assertTrue(success);
    }

    function test_MintAsOwner() public {
        vm.prank(owner);
        token.mint(alice, 5000);

        assertEq(token.balanceOf(alice), 5000);
    }

    function test_RevertMintAsNonOwner() public {
        vm.prank(alice);
        vm.expectRevert(
            abi.encodeWithSignature(
                "OwnableUnauthorizedAccount(address)",
                alice
            )
        );
        token.mint(alice, 5000);
    }
}
