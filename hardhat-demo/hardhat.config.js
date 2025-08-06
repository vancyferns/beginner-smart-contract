require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    hardhat: {},
    sepolia_eth: {
      url: "https://billowing-virulent-choice.matic-amoy.quiknode.pro/5f14f336322d00dfb393e3d00f3b7c19e9dea3f4", // remove curly braces
      accounts: [
        "0xd9867823742628528d90989bdc3f8087cea62d99da1c130bf283a2c35bcc6210" // remove backticks and curly braces
      ]
    }
  }
};
