import fs from "fs";
import YAML from "yaml";
import { ethers } from "ethers";
import { sendAlert } from "../alerts/alert";

export interface Rule {
  name: string;
  event: string;
  threshold?: { absolute?: number; relative?: number };
  condition?: any;
  severity: string;
}

export function loadRules(): Rule[] {
  const ruleFiles = ["large_transfer.yaml", "ownership_transferred.yaml", "unlimited_approval.yaml"];
  return ruleFiles.map(file => {
    const content = fs.readFileSync(`src/rules/${file}`, "utf8");
    return YAML.parse(content);
  });
}

export async function detectEvent(event: any, rules: Rule[], chain: string) {
  for (const rule of rules) {
    switch (rule.event) {
      case "Transfer":
        const value = Number(event.value);
        if (value >= (rule.threshold?.absolute || 0)) {
          sendAlert({
            chain,
            rule: rule.name,
            severity: rule.severity,
            event,
          });
        }
        break;

      case "OwnershipTransferred":
        sendAlert({
          chain,
          rule: rule.name,
          severity: rule.severity,
          event,
        });
        break;

      case "Approval":
        if (event.allowance === BigInt("0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff")) {
          sendAlert({
            chain,
            rule: rule.name,
            severity: rule.severity,
            event,
          });
        }
        break;

      default:
        break;
    }
  }
}
