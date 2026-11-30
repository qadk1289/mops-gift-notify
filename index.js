const axios = require("axios");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

async function sendTelegram(msg) {
  await axios.post(
    `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
    {
      chat_id: CHAT_ID,
      text: msg
    }
  );
}

async function main() {

  const response = await axios.get(
    "https://mopsov.twse.com.tw/nas/rss/mopsrss201002.xml",
    {
      responseType: "text"
    }
  );

  const xml = response.data;

  const matches =
    [...xml.matchAll(/\((\d{4})\)/g)]
      .slice(0, 20);

  const stocks =
    [...new Set(
      matches.map(x => x[1])
    )];

  await sendTelegram(
`🎁 股東會公告測試

今日出現股票：

${stocks.join("\n")}`
  );
}

main();
