// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract MyToken{
    string public name;
    string public symbol;
    uint8 public decimal;
    uint256 public totalSupply; 
    
    mapping(address => uint256) public balanceOf;
    event Transfer(address indexed from,address indexed to,uint256 value);

    constructor(
    string memory _name,
    string memory _symbol,
    uint8 _decimal,
    uint256 _totalSupply
    ){
     name=_name;
     symbol=_symbol;
     decimal=_decimal;
     totalSupply=_totalSupply*10**uint256(_decimal);
     balanceOf[msg.sender]=totalSupply;
    }

    
    function transfer(address to,uint256 value) external
    {
    if(value==0){
     revert("insufficent balance");
    }
     balanceOf[msg.sender]-=value;
     balanceOf[to]+=value;
     emit Transfer(msg.sender,to,value);

    }

}

