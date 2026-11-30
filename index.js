const Parser = require("rss-parser");
const axios = require("axios");

const parser = new Parser();

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

async function sendTelegram(message) {
  await axios.post(
    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
    {
      chat_id: CHAT_ID,
      text: message
    }
  );
}

async function main() {
  const feed = await parser.parseURL(
    "https://mopsov.twse.com.tw/nas/rss/mopsrss201002.xml"
  );

  const text = feed.items
    .slice(0, 5)
    .map(item => item.title)
    .join("\n");

  await sendTelegram(
`🎁 MOPS測試成功

最新5則公告：

${text}`
  );

  console.log("success");
}

main();
