import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({ channel: "chrome" });
const ctx = await b.newContext({
  viewport: { width: 390, height: 840 },
  reducedMotion: "reduce",
});
const p = await ctx.newPage(),
  a = await ctx.newPage();
const url =
  process.argv[2] || new URL("./dist/index.html", import.meta.url).href;
for (const x of [p, a]) {
  x.setDefaultTimeout(9000);
  x.setDefaultNavigationTimeout(45000);
  x.on("pageerror", console.log);
}
await Promise.all([p.goto(url), a.goto(url + "#admin")]);
await p.getByLabel("Profil et réglages", { exact: true }).click();
await p.getByLabel("Validation et livraison en 5 secondes").uncheck();
await p.keyboard.press("Escape");
const press = async (x, t) =>
  ((await x.locator("dialog[open]").count()) ? x.locator("dialog") : x)
    .getByRole("button", { name: t })
    .first()
    .click();
const pa = (t) => press(p, t),
  ad = (t) => press(a, t);
const shot = async (x, n) => {
  await x.waitForTimeout(100);
  await x.screenshot({ path: n + ".jpg" });
  assert(
    await x
      .locator("dialog")
      .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
  );
};
await pa("Ajouter un héros");
await pa("Envoyer la demande de création");
await a.locator(".editorial").waitFor();
await p.locator(".handoff").waitFor();
assert.equal(await p.locator("dialog .paper").count(), 0);
await ad("Nina · Chapitre 1");
await ad("Valider et transmettre");
await p.locator("dialog .paper").waitFor();
await ad("Retour au bureau");
await p.keyboard.press("Escape");
await pa("Illustrer");
await pa("Blason SVG");
assert.equal(await p.locator("dialog a[download]").count(), 0);
await ad("Valider la demande");
await p.locator("dialog a[download]").waitFor();
await p.keyboard.press("Escape");
await p.locator(".cardfoot button").first().click();
await p.locator("dialog input").fill("Livres et dragons");
await pa("Proposer la modification");
await ad("Valider la demande");
await p.getByText(/Demande validée/).waitFor();
await p.keyboard.press("Escape");
await p.locator(".cardfoot button").first().click();
assert.equal(await p.locator("dialog input").inputValue(), "Livres et dragons");
console.log("New hero, SVG approval, profile verified");
await b.close();
