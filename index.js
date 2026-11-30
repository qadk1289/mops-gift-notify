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

  const rss = await axios.get(
    "https://mopsov.twse.com.tw/nas/rss/mopsrss201002.xml"
  );

  const xml = rss.data;

  const matches =
    [...xml.matchAll(/\((\d{4})\)/g)];

  const stocks =
    [...new Set(matches.map(x => x[1]))];

  let messages = [];

  for (const stockId of stocks) {

    if (!giftDB[stockId])
      continue;

    const company =
      giftDB[stockId];

    let stars = "★★★";

    if (company.oddLot)
      stars = "★★★★★";

    messages.push(
`${stars}

${stockId} ${company.name}

去年紀念品：
${company.gift}

零股可領：
${company.oddLot ? "是" : "否"}`
    );
  }

  if (messages.length === 0) {

    await sendTelegram(
      "今日無追蹤股票公告"
    );

    return;
  }

  await sendTelegram(
`🎁 股東會紀念品追蹤

${messages.join("\n\n")}`
  );
}

main();
