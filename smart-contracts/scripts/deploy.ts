import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying com conta:", deployer.address);
  console.log("Saldo:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH");

  // Deploy VerdantCredit
  const VerdantCredit = await ethers.getContractFactory("VerdantCredit");
  const vcc = await VerdantCredit.deploy(deployer.address);
  await vcc.waitForDeployment();
  console.log("VerdantCredit deployado:", await vcc.getAddress());

  // Deploy AssetRegistry
  const AssetRegistry = await ethers.getContractFactory("AssetRegistry");
  const registry = await AssetRegistry.deploy(deployer.address);
  await registry.waitForDeployment();
  console.log("AssetRegistry deployado:", await registry.getAddress());

  // Testar mint de 0.0368 VCC (36.8 kg CO2e)
  const amount = ethers.parseEther("0.0368");
  const auditHash = ethers.id("INV-WEG-001:5000W:120000Wh:2026-05-27");
  await vcc.mint(deployer.address, amount, auditHash);
  console.log("Mint de 0.0368 VCC realizado!");

  const balance = await vcc.balanceOf(deployer.address);
  console.log("Saldo VCC:", ethers.formatEther(balance), "VCC");

  // Salvar enderecos
  const fs = require("fs");
  const addresses = {
    network: "hardhat-local",
    VerdantCredit: await vcc.getAddress(),
    AssetRegistry: await registry.getAddress(),
    deployer: deployer.address,
    deployedAt: new Date().toISOString(),
  };
  fs.writeFileSync("deployments.json", JSON.stringify(addresses, null, 2));
  console.log("\n✅ Enderecos salvos em deployments.json");
}

main().catch(console.error);
