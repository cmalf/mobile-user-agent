# Mobile User Agent

A Node.js module to generate random, realistic mobile user agent strings for Android and iOS. Zero dependencies.

Data is kept current (refreshed December 2026): Android 13–17, iOS 18.7 / 26 / 27, Chrome 153–159, Firefox 158–162. Versions and devices are weighted toward what is actually in use, and device/OS combinations are checked so impossible pairs (e.g. an old phone on a new Android) are never generated.

## Install

```bash
npm install mobile-user-agent
```

## Usage

```javascript
const mobileUserAgent = require('mobile-user-agent');

// Random platform (Android or iOS)
console.log(mobileUserAgent());

// Android only
console.log(mobileUserAgent('android'));

// iOS only
console.log(mobileUserAgent('ios'));
```

Example output:

```
Mozilla/5.0 (Linux; Android 16; SM-S938B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.107 Mobile Safari/537.36
Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.3 Mobile/15E148 Safari/604.1
```

## API

### `mobileUserAgent(category?, options?)`

- `category` (optional): `'android'`, `'ios'`, or anything else / omitted for a random platform. Case-insensitive.
- `options.browser` (optional): force a browser — `'chrome'` or `'firefox'` on Android, `'safari'` or `'chrome'` on iOS.
- `options.reduced` (optional, Android Chrome): return the reduced user agent stock Chrome actually sends since UA reduction (`Android 10; K`, `Chrome/<major>.0.0.0`) instead of the full device format still sent by Samsung Internet, WebViews, and other Chromium browsers.
- Returns: a user agent string.

```javascript
mobileUserAgent('android', { browser: 'firefox' });
mobileUserAgent('android', { reduced: true });
mobileUserAgent('ios', { browser: 'chrome' });
```

## Notes on realism

- Safari on iOS 26+ freezes the OS token at `iPhone OS 18_7`; the real version is in the `Version/` token. This module reproduces that, including the frozen `Mobile/15E148` and `Safari/604.1` tokens.
- Chrome on iOS (`CriOS`) still reports the real iOS version.
- A small share of iOS results are iPad, which usually requests the desktop site and sends a Macintosh user agent.

## License

[MIT](LICENSE)
