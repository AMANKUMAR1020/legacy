//SPDX-License-Identifier: GPL-3.0

pragma solidity >= 0.8.7;


contract Simple {
    string public flower = 'rose';

    function getFlower(string memory _word) external{
        flower = _word;
    }

    function changeFlower(string memory _word) external{
        flower = _word;
    }
}