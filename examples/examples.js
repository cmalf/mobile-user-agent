"use strict";

// npm i mobile-user-agent
const mobileUserAgent = require("mobile-user-agent");

async function main() {
  const ua = mobileUserAgent(); // or 'android' / 'ios'
  console.log("User-Agent:", ua);

  const res = await fetch("https://ipchicken.com/", {
    headers: { "user-agent": ua },
  });
  const html = await res.text();
  const browser = html.match(/Browser:\s+(.+?)<\/font>/);
  console.log("Browser:", browser ? browser[1].trim() : null);
}

main().catch(console.error);
