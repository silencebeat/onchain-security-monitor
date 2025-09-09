# On-chain Security Monitor (EVM Multi-chain)

## 🚀 Description
On-chain Security Monitor is a **multi-chain EVM-compatible monitoring tool** for detecting suspicious activity in smart contracts and wallets.  
This repository focuses on:

- Monitoring **EVM chains**: TKO Chain, BSC Testnet, Ethereum Goerli.  
- Detecting **3 core rules**:  
  1. OwnershipTransferred  
  2. Large Transfer  
  3. Unlimited Approval  
- Alerting via **console** and optionally **Telegram**.  
- Modular & extendable → easy to add new chains or rules.  

## 📂 Repository Structure
```bash
onchain-security-monitor/
├── src/
│   ├── connectors/       # Connect ke blockchain
│   ├── rules/            # Rule definitions (YAML/JSON)
│   ├── detectors/        # Logika deteksi event
│   └── alerts/           # Dispatch alerts (console / Telegram)
├── examples/             # Sample testnet transactions
├── tests/                # Unit & integration tests
├── README.md
└── package.json
```


## ⚡ Key Features
- Multi-chain EVM monitoring  
- Modular rules (YAML / JSON)  
- Console & Telegram alerts  
- Sample transactions & unit tests  
- Lightweight → can run locally without k8s / Kafka / ClickHouse


## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/silencebeat/onchain-security-monitor.git
cd onchain-security-monitor
```
2. **Install dependencies**
```bash
npm install
```

3. **Create .env file (fill in RPC endpoints & Telegram info)**
```ini
TKO_RPC=https://rpc.your-testnet.io
BSC_RPC=https://data-seed-prebsc-1-s1.binance.org:8545
ETH_RPC=https://goerli.infura.io/v3/YOUR_INFURA_KEY

TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN
TELEGRAM_CHAT_ID=YOUR_CHAT_ID
```

## 🚀 Running the Monitor

```bash
npm start
```

Starts multi-chain monitoring according to RPC endpoints in .env.

Alerts appear in console.

If Telegram bot is configured → alerts also sent to chat.

## 📖 Adding a New Rule

1. **Create a new YAML file in src/rules/:**
```yaml
name: New Rule
event: EventName
condition: <your_condition>
severity: medium
```
2. **Detector will automatically load the new rule on startup.**

## 🌐 Multi-chain Support

1. **Add a new chain in src/index.ts:**
```ts
chains.push({ name: "Polygon Mumbai", rpc: process.env.POLYGON_RPC });
```

2. **Existing rules will work automatically.**

## 🧪 Testing

1. **Run unit tests:**
```bash
npm test
```

2. **The examples/ folder contains sample JSON transactions for alert simulation.**

## ⚡ Example Alert Output

**Console**
```yaml
[ALERT] Severity: HIGH
Rule: Large Transfer
Chain: BSC Testnet
Event: { from: "0x222", to: "0x333", value: 150000, contract: "0xdef456...", txHash: "0xbbb222..." }
```

**Telegram**
```makefile
🚨 [CRITICAL] Unlimited Approval
User: 0x444444...
Token: 0xdef456...
Allowance: MAX
Tx: https://testnet.bscscan.com/tx/0xccc333...
```

## 📊 Example Alert Screenshot

Here is an example of alert output from running test transactions:

![Alert Output](images/result.png)


## 📌 Notes

EVM-only: this version does not support Solana or non-EVM chains.

For Solana → connector & detector need to be rewritten using @solana/web3.js.

The rule engine is modular → can be upgraded for more complex multi-chain or production-grade setups.

## 💡 Contribution

1. Fork the repository

2. Add new rules / chains / improvements

3. Submit a pull request → review & merge

## 📄 License
MIT License