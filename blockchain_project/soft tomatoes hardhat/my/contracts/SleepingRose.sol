// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.9;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";

contract SleepingRose is ERC20{
    constructor() ERC20("SleepingRose","SPR"){
        _mint(msg.sender, 5000*10*10);
    }
}