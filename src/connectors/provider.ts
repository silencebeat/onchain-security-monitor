import { ethers } from "ethers";

export function createProvider(rpcUrl: string) {
  return new ethers.JsonRpcProvider(rpcUrl);
}
