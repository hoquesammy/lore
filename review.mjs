import { chromium } from "playwright-core";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { createCanvas } from "@napi-rs/canvas";
import fs from "node:fs";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ reducedMotion: "reduce" });
p.on("pageerror", console.log);
p.setDefaultTimeout(4500);
await p.goto(new URL("./dist/index.html", import.meta.url).href);
const tap = (t) => p.getByText(t, { exact: true }).first().click();
const shot = async (name, w = 390, h = 840) => {
  await p.setViewportSize({ width: w, height: h });
  await p.waitForTimeout(120);
  await p.screenshot({ path: name + ".jpg" });
  console.log(
    name,
    await p
      .locator("dialog")
      .evaluate((e) => [
        e.scrollHeight - e.clientHeight,
        e.scrollWidth - e.clientWidth,
      ]),
  );
};
const pdf = async (format, path) => {
  await p.evaluate(() => document.fonts.ready);
  let doc = await getDocument({
    data: new Uint8Array(
      await p.pdf({
        format,
        displayHeaderFooter: true,
        printBackground: false,
        path: path + ".pdf",
      }),
    ),
  }).promise;
  let pg = await doc.getPage(1),
    viewport = pg.getViewport({ scale: 0.96 }),
    c = createCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
  await pg.render({ canvasContext: c.getContext("2d"), viewport }).promise;
  console.log(
    path,
    doc.numPages,
    (await pg.getTextContent()).items
      .map((x) => x.str)
      .join("")
      .slice(-100),
  );
  fs.writeFileSync(path + ".jpg", c.toBuffer("image/jpeg"));
};
await p.getByLabel("Profil et réglages", { exact: true }).click();
await p.getByLabel("Validation et livraison en 5 secondes").uncheck();
await p.keyboard.press("Escape");
await tap("Calendrier");
await shot("dec");
await tap("Prévoir une lecture à 19 h 30");
await shot("winter", 840, 920);
await p.keyboard.press("Escape");
await p.locator(".poster").first().click();
await pdf("A4", "leo3");
await pdf("Letter", "us");
await p.keyboard.press("Escape");
await tap("Créer la suite");
await shot("journey", 820, 900);
await shot("paths");
await tap("Voler avec le dragon");
await tap("Trop facile");
await tap("Glisser un message secret");
await p
  .locator(".secret input")
  .fill("La clé du mystère est sous le canapé du salon, dans la boîte bleue.");
await p.locator(".sendRequest").click();
await p.locator(".demoSwitch").click({ timeout: 9000 });
await p.locator(".editorial").first().click();
await tap("Valider et transmettre au parent");
await tap("Démo · Voir côté parent");
await p.locator("dialog .paper").waitFor({ timeout: 8000 });
await pdf("Letter", "dragon");
await shot("newletter");
await b.close();
