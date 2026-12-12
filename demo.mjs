import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
p.on("pageerror", console.log);
await p.goto(
  process.argv[2] || new URL("./dist/index.html", import.meta.url).href,
  { timeout: 60000 },
);
p.setDefaultTimeout(9500);
await p.getByText("Créer la suite", { exact: true }).first().click();
await p.getByText("Voler avec le dragon", { exact: true }).click();
await p.locator(".sendRequest").evaluate((el) => {
  window.start = Date.now();
  el.click();
});
await p.locator(".arrival").waitFor();
const elapsed = await p.evaluate(() => Date.now() - window.start);
console.log("validation time", elapsed);
assert(elapsed >= 5000 && elapsed < 6100);
await p.waitForTimeout(1000);
await p.screenshot({ path: "delivered.jpg" });
assert((await p.locator("dialog .paper").innerText()).includes("hoquet"));
await p.reload();
await p.getByLabel("Notifications", { exact: true }).click();
await p
  .locator("dialog")
  .getByText(/Cartes livrées/)
  .click();
await p.locator(".address").waitFor();
assert((await p.locator(".address").innerText()).includes("LORE-1-4"));
await p.keyboard.press("Escape");
await p.getByText("Ajouter un héros", { exact: true }).click();
await p.getByText("Envoyer la demande de création").click();
await p.keyboard.press("Escape");
await p.reload();
await p.locator(".readyMail").filter({ hasText: "Nina" }).waitFor();
await p.locator(".readyMail").filter({ hasText: "Nina" }).click();
await p.locator(".arrival").waitFor();
console.log("delivery, bell, reload, new hero validated");
await browser.close();
