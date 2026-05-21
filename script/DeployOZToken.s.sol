// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.20;

import {Script, console2} from "forge-std/Script.sol";
import {OZToken} from "../src/OZToken.sol";

contract DeployOZToken is Script {
    function run() public returns (OZToken) {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address deployerAddress = vm.addr(deployerPrivateKey);

        console2.log(
            "Deploying OZToken with deployer address:",
            deployerAddress
        );

        vm.startBroadcast(deployerPrivateKey);

        OZToken token = new OZToken(deployerAddress);

        vm.stopBroadcast();

        console2.log("OZToken deployed to:", address(token));

        return token;
    }
}
