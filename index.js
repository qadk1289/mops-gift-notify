const axios = require("axios");
const Parser = require("rss-parser");

const parser = new Parser();

async function main() {

  const feed = await parser.parseURL(
    "https://mopsov.twse.com.tw/nas/rss/mopsrss201002.xml"
  );

  const item = feed.items[0];

  console.log("TITLE");
  console.log(item.title);

  console.log("LINK");
  console.log(item.link);

  console.log("DESCRIPTION");
  console.log(item.content || item.contentSnippet || item.summary);

}

main();
