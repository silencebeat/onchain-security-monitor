import axios from "axios";

interface AlertPayload {
  chain: string;
  rule: string;
  severity: string;
  event: any;
}

// Console alert
export function sendAlert(payload: AlertPayload) {
  console.log(`[ALERT] Severity: ${payload.severity}`);
  console.log(`Rule: ${payload.rule}`);
  console.log(`Chain: ${payload.chain}`);
  console.log(`Event:`, payload.event);
  console.log("-------------------------");

//   Optional Telegram
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    axios.post(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: `🚨 [${payload.severity.toUpperCase()}] ${payload.rule}\nChain: ${payload.chain}\nEvent: ${JSON.stringify(payload.event)}`,
    }).catch(console.error);
  }
}
