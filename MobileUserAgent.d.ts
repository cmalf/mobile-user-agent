interface MobileUserAgentOptions {
  /** Force a browser: 'chrome' | 'firefox' on Android, 'safari' | 'chrome' on iOS. */
  browser?: "chrome" | "firefox" | "safari";
  /** Android Chrome only: return the reduced UA stock Chrome sends ("Android 10; K"). */
  reduced?: boolean;
}

/**
 * Generate a random mobile User-Agent string.
 * @param category 'android', 'ios', or anything else (default) for random.
 */
declare function mobileUserAgent(
  category?: string,
  options?: MobileUserAgentOptions
): string;

export = mobileUserAgent;
