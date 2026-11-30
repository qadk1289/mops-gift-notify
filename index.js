const axios = require("axios");
const fs = require("fs");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

const giftDB = JSON.parse(
  fs.readFileSync("./giftDatabase.json", "utf8")
);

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

  let msg = "🎁 股東會紀念品追蹤\n\n";

  Object.entries(giftDB).forEach(([id, data]) => {

    msg +=
`${id} ${data.name}

紀念品：${data.gift}
零股可領：${data.oddLot ? "是" : "否"}

`;
  });

  await sendTelegram(msg);
}

main();
