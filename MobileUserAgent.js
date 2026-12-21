"use strict";

/**
 * mobile-user-agent v1.1.0
 * Random, realistic mobile User-Agent strings for Android and iOS.
 * Data refreshed December 2026: Android 13-17, iOS 18.7 / 26 / 27,
 * Chrome 153-159, Firefox 158-162.
 *
 * Realism notes (verified Dec 2026):
 * - Safari on iOS 26+ freezes the OS token at "iPhone OS 18_7"; the real
 *   version is in the Version/ token. Mobile/15E148 and Safari/604.1 are
 *   frozen tokens on all modern iOS.
 * - Chrome on iOS (CriOS) still reports the real iOS version.
 * - Chrome on Android normally sends a reduced UA ("Android 10; K",
 *   Chrome/<major>.0.0.0). The full device format is still sent by
 *   Samsung Internet, WebViews and many Chromium browsers, so it stays
 *   the default here; pass { reduced: true } for the reduced form.
 */

// Weighted pick: entries are [value, weight].
function pickWeighted(entries) {
  let total = 0;
  for (const [, w] of entries) total += w;
  let r = Math.random() * total;
  for (const [value, w] of entries) {
    r -= w;
    if (r < 0) return value;
  }
  return entries[entries.length - 1][0];
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Android versions in the wild, Dec 2026 (17 is current, still rolling out).
const ANDROID_VERSIONS = [
  [13, 12],
  [14, 24],
  [15, 30],
  [16, 24],
  [17, 10],
];

// Devices with the Android range each can plausibly run: [model, min, max].
// Prevents impossible combos (e.g. Galaxy S10 on Android 14, Pixel 11 on 14).
const ANDROID_DEVICES = [
  // Samsung Galaxy S / Z
  ["SM-S901B", 12, 16], // S22
  ["SM-S908B", 12, 16], // S22 Ultra
  ["SM-S911B", 13, 17], // S23
  ["SM-S918B", 13, 17], // S23 Ultra
  ["SM-S921B", 14, 17], // S24
  ["SM-S926B", 14, 17], // S24+
  ["SM-S928B", 14, 17], // S24 Ultra
  ["SM-S931B", 15, 17], // S25
  ["SM-S936B", 15, 17], // S25+
  ["SM-S938B", 15, 17], // S25 Ultra
  ["SM-S942B", 16, 17], // S26 (2026)
  ["SM-F731B", 13, 16], // Z Flip5
  ["SM-F946B", 13, 16], // Z Fold5
  ["SM-F741B", 14, 17], // Z Flip6
  ["SM-F956B", 14, 17], // Z Fold6
  ["SM-F766B", 16, 17], // Z Flip7
  ["SM-F966B", 16, 17], // Z Fold7
  // Samsung Galaxy A / M
  ["SM-A346E", 13, 16], // A34
  ["SM-A546B", 13, 16], // A54
  ["SM-A156B", 14, 17], // A15 5G
  ["SM-A256B", 14, 17], // A25 5G
  ["SM-A356B", 14, 17], // A35 5G
  ["SM-A556B", 14, 17], // A55 5G
  ["SM-A166B", 14, 17], // A16 5G
  ["SM-A266B", 15, 17], // A26 5G
  ["SM-A366B", 15, 17], // A36 5G
  ["SM-A566B", 15, 17], // A56 5G
  ["SM-M346B", 13, 16], // M34 5G
  ["SM-M556B", 14, 17], // M55 5G
  // Google Pixel
  ["Pixel 7", 13, 17],
  ["Pixel 7 Pro", 13, 17],
  ["Pixel 7a", 13, 17],
  ["Pixel 8", 14, 17],
  ["Pixel 8 Pro", 14, 17],
  ["Pixel 8a", 14, 17],
  ["Pixel 9", 14, 17],
  ["Pixel 9 Pro", 14, 17],
  ["Pixel 9 Pro XL", 14, 17],
  ["Pixel 9a", 15, 17],
  ["Pixel 10", 16, 17],
  ["Pixel 10 Pro", 16, 17],
  ["Pixel 10 Pro XL", 16, 17],
  ["Pixel 11", 17, 17],
  ["Pixel 11 Pro", 17, 17],
  ["Pixel 11 Pro XL", 17, 17],
  // Xiaomi / Redmi / POCO (model codes as sent in UA)
  ["22101316G", 12, 15], // Redmi Note 12 Pro+ 5G
  ["2312DRA50G", 13, 16], // Redmi Note 13 Pro+ 5G
  ["2311DRK48C", 14, 17], // Xiaomi 14
  ["2312FPCA6G", 14, 17], // Xiaomi 14 Ultra
  ["2311DRSN5G", 14, 17], // POCO X6 Pro 5G
  ["23116PN5BC", 14, 17], // POCO F6 Pro
  ["23078PND5G", 13, 16], // Xiaomi 13T Pro
  // OnePlus / Oppo / Realme / Vivo / Asus / Infinix / Tecno
  ["CPH2513", 13, 16], // OnePlus 12
  ["CPH2613", 14, 17], // OnePlus 12R
  ["CPH2451", 13, 16], // OnePlus Nord 3
  ["CPH2505", 13, 16], // Oppo Reno10 5G
  ["CPH2511", 14, 17], // Oppo Reno11 5G
  ["CPH2525", 14, 17], // Oppo Find X7 Ultra
  ["RMX3706", 13, 16], // Realme 11 Pro+ 5G
  ["RMX3741", 14, 17], // Realme 12 Pro+ 5G
  ["V2314", 14, 17], // Vivo V30 5G
  ["V2309A", 14, 17], // Vivo X100 Pro
  ["ASUS_AI2401", 14, 17], // ROG Phone 8 Pro
  ["X678B", 14, 16], // Infinix Note 40 Pro+ 5G
  ["CL8", 14, 16], // Tecno Camon 30 Pro 5G
];

// Chrome builds seen in the wild, late 2026 (159 = current stable, Dec 2026).
const CHROME_VERSIONS = [
  ["153.0.8010.24", 8],
  ["156.0.8078.129", 14],
  ["158.0.8127.107", 30],
  ["159.0.8154.58", 24],
  ["159.0.8154.107", 24],
];

// Firefox for Android (162 = current stable, Dec 2026).
const FIREFOX_VERSIONS = [
  ["158.0", 10],
  ["159.0", 14],
  ["160.0", 20],
  ["161.0", 26],
  ["162.0", 30],
];

// iOS releases: [safariVersion, realOsToken]. Safari freezes the OS token
// at 18_7 from iOS 26.2 on; CriOS reports the real version.
const IOS_RELEASES = [
  [{ safari: "18.7.5", os: "18_7" }, 18], // iOS 18.7 (XS/XR and holdouts)
  [{ safari: "26.0", os: "18_6" }, 6],
  [{ safari: "26.1", os: "18_6_2" }, 8],
  [{ safari: "26.2", os: "18_7" }, 10],
  [{ safari: "26.6.1", os: "18_7" }, 14],
  [{ safari: "26.7.3", os: "18_7" }, 16],
  [{ safari: "27.0", os: "18_7" }, 8],
  [{ safari: "27.2", os: "18_7" }, 8],
  [{ safari: "27.3", os: "18_7" }, 12], // latest, 14 Dec 2026
];

function androidUA(options) {
  const browser = options.reduced
    ? "chrome"
    : options.browser === "firefox" || options.browser === "chrome"
      ? options.browser
      : pickWeighted([
          ["chrome", 88],
          ["firefox", 12],
        ]);

  if (browser === "firefox") {
    const v = pickWeighted(FIREFOX_VERSIONS);
    const os = pickWeighted(ANDROID_VERSIONS);
    return `Mozilla/5.0 (Android ${os}; Mobile; rv:${v}) Gecko/${v} Firefox/${v}`;
  }

  const chrome = pickWeighted(CHROME_VERSIONS);
  if (options.reduced) {
    // What stock Chrome on Android actually sends since UA reduction.
    const major = chrome.split(".")[0];
    return `Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${major}.0.0.0 Mobile Safari/537.36`;
  }
  const os = pickWeighted(ANDROID_VERSIONS);
  const compatible = ANDROID_DEVICES.filter(([, min, max]) => os >= min && os <= max);
  const device = pick(compatible)[0];
  return `Mozilla/5.0 (Linux; Android ${os}; ${device}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${chrome} Mobile Safari/537.36`;
}

function iosUA(options) {
  const rel = pickWeighted(IOS_RELEASES);
  const browser =
    options.browser === "chrome" || options.browser === "safari"
      ? options.browser
      : pickWeighted([
          ["safari", 78],
          ["chrome", 22],
        ]);

  // iPads mostly request desktop sites; keep a small share.
  const isIPad = Math.random() < 0.08;
  if (isIPad && browser === "safari") {
    return `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${rel.safari} Safari/605.1.15`;
  }

  if (browser === "chrome") {
    // CriOS reports the real iOS version, e.g. 27_3_0.
    const realOs = rel.safari.replace(/\./g, "_") + (rel.safari.split(".").length === 2 ? "_0" : "");
    const chrome = pickWeighted(CHROME_VERSIONS);
    const device = isIPad ? "iPad; CPU OS" : "iPhone; CPU iPhone OS";
    return `Mozilla/5.0 (${device} ${realOs} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/${chrome} Mobile/15E148 Safari/604.1`;
  }

  const device = isIPad ? "iPad; CPU OS" : "iPhone; CPU iPhone OS";
  return `Mozilla/5.0 (${device} ${rel.os} like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/${rel.safari} Mobile/15E148 Safari/604.1`;
}

/**
 * Generate a random mobile User-Agent string.
 * @param {string} [category='random'] 'android', 'ios', or anything else
 *   (including no argument) for a random platform. Case-insensitive.
 * @param {object} [options]
 * @param {string} [options.browser] Force a browser: 'chrome' or 'firefox'
 *   on Android, 'safari' or 'chrome' on iOS.
 * @param {boolean} [options.reduced] Android Chrome only: return the
 *   reduced UA stock Chrome actually sends ("Android 10; K").
 * @returns {string} A random mobile user agent string.
 */
function mobileUserAgent(category, options) {
  const opts = options && typeof options === "object" ? options : {};
  const cat = typeof category === "string" ? category.trim().toLowerCase() : "";
  const os =
    cat === "android" || cat === "ios"
      ? cat
      : pickWeighted([
          ["android", 62],
          ["ios", 38],
        ]);
  return os === "android" ? androidUA(opts) : iosUA(opts);
}

module.exports = mobileUserAgent;
module.exports.default = mobileUserAgent;
