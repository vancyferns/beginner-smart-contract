const hardhat = require("hardhat");

async function main() {
  const MyTok = await hardhat.ethers.getContractFactory("MyToken");
  const myTok = await MyTok.deploy("MyTok", "MTo", 18, 0);

  await myTok.waitForDeployment(); // ✅ Ethers v6 way

  console.log(`Contract deployed to address: ${myTok.target}`); // ✅ Ethers v6
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
