import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TokenSwapModule", (m) => {
  const tokenA = m.contract("MockERC20", ["TokenA", "TKA", 18], { id: "TokenA" });
  const tokenB = m.contract("MockERC20", ["TokenB", "TKB", 18], { id: "TokenB" });

  const tokenSwap = m.contract("FixedRateTokenSwap", [tokenA, tokenB], { id: "TokenSwap" });

  return { tokenA, tokenB, tokenSwap };
});
