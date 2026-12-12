const hre = require("hardhat");

async function main() {
  const slp = await hre.ethers.getContractFactory("sleepingRose");
  const slpr = await slp.deploy()
  await slpr.deployed();

  console.log("Token deployed to:", slpr.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

// atlast - go to metamask -> go to import token -> paste the deployed address after(get by commond 'npx hardhat compile' -> and get token)