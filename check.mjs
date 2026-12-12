import { chromium } from "playwright-core";
import sharp from "sharp";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({ reducedMotion: "reduce" });
p.on("pageerror", (e) => console.log(e));
await p.goto(new URL("./dist/index.html", import.meta.url).href);
p.setDefaultTimeout(7500);
async function snap(w, h, name) {
  await p.setViewportSize({ width: w, height: h });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(140);
  await sharp(await p.screenshot())
    .resize(Math.min(w, 1000))
    .toFile(name + ".jpg");
  console.log(
    w,
    await p.evaluate(() => [
      document.body.scrollWidth,
      document.querySelector("dialog").scrollWidth,
    ]),
  );
}
await snap(1400, 960, "desktop");
await snap(390, 844, "mobile");
const click = (s) => p.getByText(s, { exact: true }).first().click();
const done = () => p.locator("dialog .paper").waitFor();
await click("Créer la suite");
await snap(375, 750, "chat");
await p.keyboard.press("Escape")
await p.locator(".poster").first().click()
await done()
await p.pdf({path:"test.pdf",format:"A4",printBackground:true})
await browser.close()
await import('./handoff.mjs')
await import('./requests.mjs')
