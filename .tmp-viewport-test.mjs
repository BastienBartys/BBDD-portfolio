import { chromium, devices } from "playwright";

const browser = await chromium.launch({ headless: true });
const results = [];

async function getViewport(page) {
  await page.waitForFunction(() => document.querySelector('meta[name="viewport"]'));
  await page.waitForTimeout(300);
  return page.evaluate(() => document.querySelector('meta[name="viewport"]')?.getAttribute("content"));
}

async function getMetrics(page) {
  return page.evaluate(() => ({
    screenWidth: window.screen.width,
    innerWidth: window.innerWidth,
    content: document.querySelector('meta[name="viewport"]')?.getAttribute("content"),
  }));
}

// Desktop default viewport
{
  const page = await browser.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  results.push({ case: "desktop-default", ...(await getMetrics(page)) });
  await page.close();
}

// iPhone emulation (physical screen width should be small)
{
  const context = await browser.newContext({ ...devices["iPhone 12"] });
  const page = await context.newPage();
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  results.push({ case: "iphone-12-emulated", ...(await getMetrics(page)) });
  await context.close();
}

// Narrow viewport but desktop context (resize scenario)
{
  const page = await browser.newPage({ viewport: { width: 360, height: 640 } });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  results.push({ case: "desktop-viewport-360", ...(await getMetrics(page)) });
  await page.setViewportSize({ width: 360, height: 640 });
  await page.waitForTimeout(200);
  results.push({ case: "desktop-viewport-360-after-resize", ...(await getMetrics(page)) });
  await page.close();
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
