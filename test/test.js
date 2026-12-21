"use strict";
const assert = require("assert");
const mobileUserAgent = require("../MobileUserAgent");

const PATTERNS = [
  /^Mozilla\/5\.0 \(Linux; Android (1[3-7]); [^)]+\) AppleWebKit\/537\.36 \(KHTML, like Gecko\) Chrome\/1(5[3-9])\.0\.\d+\.\d+ Mobile Safari\/537\.36$/,
  /^Mozilla\/5\.0 \(Linux; Android 10; K\) AppleWebKit\/537\.36 \(KHTML, like Gecko\) Chrome\/1(5[3-9])\.0\.0\.0 Mobile Safari\/537\.36$/,
  /^Mozilla\/5\.0 \(Android (1[3-7]); Mobile; rv:(15[8-9]|16[0-2])\.0\) Gecko\/\2\.0 Firefox\/\2\.0$/,
  /^Mozilla\/5\.0 \((iPhone; CPU iPhone OS|iPad; CPU OS) 18_(6|6_2|7) like Mac OS X\) AppleWebKit\/605\.1\.15 \(KHTML, like Gecko\) Version\/(18\.7\.5|26\.\d+(\.\d+)?|27\.\d+) Mobile\/15E148 Safari\/604\.1$/,
  /^Mozilla\/5\.0 \((iPhone; CPU iPhone OS|iPad; CPU OS) (18_7_5|26_\d+(_\d+)?|27_\d+(_\d+)?) like Mac OS X\) AppleWebKit\/605\.1\.15 \(KHTML, like Gecko\) CriOS\/1(5[3-9])\.0\.\d+\.\d+ Mobile\/15E148 Safari\/604\.1$/,
  /^Mozilla\/5\.0 \(Macintosh; Intel Mac OS X 10_15_7\) AppleWebKit\/605\.1\.15 \(KHTML, like Gecko\) Version\/(18\.7\.5|26\.\d+(\.\d+)?|27\.\d+) Safari\/605\.1\.15$/,
];

function check(ua) {
  assert.strictEqual(typeof ua, "string");
  assert.ok(PATTERNS.some((re) => re.test(ua)), `unexpected UA format: ${ua}`);
}

// Backward-compatible API
for (let i = 0; i < 2000; i++) check(mobileUserAgent());
for (let i = 0; i < 2000; i++) {
  const ua = mobileUserAgent("android");
  check(ua);
  assert.ok(ua.includes("Android"), ua);
}
for (let i = 0; i < 2000; i++) {
  const ua = mobileUserAgent("ios");
  check(ua);
  assert.ok(!ua.includes("Android"), ua);
}
check(mobileUserAgent("random"));
check(mobileUserAgent("ANDROID"));
check(mobileUserAgent("iOS"));
check(mobileUserAgent("nonsense")); // unknown -> random, as before
check(mobileUserAgent(null)); // used to crash in 1.0.x
check(mobileUserAgent(123)); // used to crash in 1.0.x

// New options
for (let i = 0; i < 500; i++) {
  assert.ok(mobileUserAgent("android", { browser: "firefox" }).includes("Firefox/"));
  assert.ok(mobileUserAgent("android", { reduced: true }).includes("Android 10; K"));
  assert.ok(mobileUserAgent("ios", { browser: "chrome" }).includes("CriOS/"));
  const safari = mobileUserAgent("ios", { browser: "safari" });
  assert.ok(!safari.includes("CriOS/"), safari);
  check(safari);
}

console.log("All tests passed.");
console.log("Android:", mobileUserAgent("android"));
console.log("iOS:    ", mobileUserAgent("ios"));
console.log("Random: ", mobileUserAgent());
