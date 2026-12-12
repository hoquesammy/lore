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
await pa("Créer la suite");
await pa("Prévenir la reine");
await pa("Envoyer ma demande");
await p.locator(".handoff").waitFor();
assert.equal(await p.locator("dialog .paper").count(), 0);
console.log("submitted");
await a.locator(".editorial").waitFor();
await shot(a, "office");
await ad("Léo · Chapitre 4");
assert.equal(await a.getByText("Expédier et confirmer au parent").count(), 0);
await ad("Valider et transmettre");
await p.locator("dialog .paper").waitFor();
await pa("Très drôle");
await p
  .locator("textarea")
  .fill("Remplacer la première réplique par « Tom, vite ! »");
await pa("Demander une modification");
await ad("Retour au bureau");
await ad("Léo · Chapitre 4");
await shot(a, "edits");
assert(await a.getByText("Valider et transmettre au parent").isDisabled());
await a.locator("textarea").nth(2).fill("Tom, vite !");
await ad("Valider et transmettre");
await p.getByText("— Tom, vite !").first().waitFor();
await pa("Coup de cœur");
await pa("Donner mon accord");
await ad("Retour au bureau");
await ad("Léo · Chapitre 4");
assert(await a.getByText("Expédier et confirmer au parent").isDisabled());
await a.locator("input[type=checkbox]").check();
await ad("Expédier et confirmer");
await p.getByText(/Réf. LORE/).waitFor();
await shot(p, "receipt");
await p.reload();
await pa("Notifications");
await pa("Expédition confirmée");
await pa("Confirmer la réception");
await pa("Voir la lettre");
assert((await p.locator("dialog .paper").innerText()).includes("Tom, vite !"));
console.log(
  "verified revision, approval, shipment, notification, receipt, persistence",
);
await b.close();
