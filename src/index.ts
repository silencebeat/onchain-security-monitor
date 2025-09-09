import { createProvider } from "./connectors/provider";
import { loadRules, detectEvent, Rule } from "./detectors/detector";
import { ethers } from "ethers";
import dotenv from "dotenv";
dotenv.config();

const chains = [
    { name: "TokoChain", rpc: process.env.TKO_RPC },
    { name: "BSC Testnet", rpc: process.env.BSC_RPC },
    { name: "Ethereum Goerli", rpc: process.env.ETH_RPC },
];

const rules = loadRules();

export async function startMonitoring(provider: ethers.JsonRpcProvider, chainName: string, rules: Rule[]) {
    console.log(`Monitoring started for ${chainName}`);

    const iface = new ethers.Interface([
        "event Transfer(address indexed from, address indexed to, uint256 value)",
        "event Approval(address indexed owner, address indexed spender, uint256 value)",
        "event OwnershipTransferred(address indexed previousOwner, address indexed newOwner)"
    ]);

    provider.on("logs", async (log) => {
        try {
            let parsed: ethers.LogDescription | null = null;

            try {
                parsed = iface.parseLog(log);
            } catch {
                // Skip logs that don't match the interface
                return;
            }

            if (!parsed) return; // Type guard

            const eventObj = {
                contract: log.address,
                ...parsed.args,
                eventName: parsed.name,
                txHash: log.transactionHash
            };

            await detectEvent(eventObj, rules, chainName);
        } catch (err) {
            console.error(`Error processing log on ${chainName}:`, err);
        }
    });
}

for (const chain of chains) {
  const provider = createProvider(chain.rpc!);
  startMonitoring(provider, chain.name, rules); // <-- tambahkan rules
}

