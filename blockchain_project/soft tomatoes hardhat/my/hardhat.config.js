require("@nomicfoundation/hardhat-toolbox");
require(dotenv).config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.9",
  networks:{
    sepolia:{
      url: "https://eth-sepolia.g.alchemy.com/v2/eBnyMbjWB4BkJmv6wm5ZPLdJXDh2tEqF",
      accounts:[`0x${process.env.PRIVATE_KEY}`]
    }
  }
};
