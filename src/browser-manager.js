const puppeteer = require("puppeteer");

let browserInstance = null;

/**
 * Get or create a singleton Puppeteer browser instance
 * @returns {Promise<Browser>} Puppeteer browser instance
 */
async function getBrowser() {
  if (
    browserInstance &&
    browserInstance.isConnected &&
    browserInstance.isConnected()
  ) {
    console.log("[BROWSER] Reusing existing browser instance");
    return browserInstance;
  }

  console.log("[BROWSER] Launching new browser instance");
  browserInstance = await puppeteer.launch({
    headless: false,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
    ],
  });

  return browserInstance;
}

/**
 * Setup page to bypass security verification
 */
async function setupPageBypass(page) {
  // Spoof user agent to look like a real browser
  // Set viewport
  // await page.setViewport({ width: 1280, height: 800 });
}

/**
 * Close the singleton browser instance
 */
async function closeBrowser() {
  if (browserInstance) {
    try {
      await browserInstance.close();
      console.log("[BROWSER] Browser closed");
      browserInstance = null;
    } catch (err) {
      console.error("[BROWSER] Error closing browser:", err.message);
    }
  }
}

/**
 * Check if browser instance is connected
 */
function isBrowserConnected() {
  return (
    browserInstance &&
    browserInstance.isConnected &&
    browserInstance.isConnected()
  );
}

module.exports = {
  getBrowser,
  closeBrowser,
  isBrowserConnected,
  setupPageBypass,
};
