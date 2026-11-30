const axios = require("axios");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

axios.post(
  `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
  {
    chat_id: CHAT_ID,
    text: "2026-11-30 22:50 測試"
  }
);
