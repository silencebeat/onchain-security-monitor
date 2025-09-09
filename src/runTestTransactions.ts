import fs from "fs";
import { detectEvent, loadRules, Rule } from "./detectors/detector";

async function runTestTransactions() {
  const rules: Rule[] = loadRules();

  const data = fs.readFileSync("examples/test_transactions.json", "utf8");
  const transactions = JSON.parse(data);

  for (const tx of transactions) {
    await detectEvent(tx, rules, "TestTransactions");
  }
}

runTestTransactions().then(() => {
  console.log("Test transactions processed.");
}).catch(console.error);
