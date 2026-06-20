export async function sendTelegramMessage(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // console.log("Sending Telegram message to chat ID:", chatId, token);
  const url = `https://api.telegram.org/bot${token}/sendMessage`;
  
  // console.log("Telegram API URL:", url);
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
    }),
  });
}
