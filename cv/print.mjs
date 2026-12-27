// Prints cv_en.html / cv_es.html from <htmlDir> to CV_John_Fonseca_Tumay_{EN,ES}.pdf in <outDir> with headless Chrome.
// Usage: node cv/print.mjs <htmlDir> <outDir>
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const [, , htmlDir, outDir] = process.argv;
const chromePath = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "cv-chrome-"));
const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=9399", `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 40 && !ws; i++) {
  try {
    const page = (await (await fetch("http://127.0.0.1:9399/json")).json()).find((t) => t.type === "page");
    if (page) ws = new WebSocket(page.webSocketDebuggerUrl);
  } catch {}
  await sleep(250);
}
if (ws.readyState !== WebSocket.OPEN) await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = {};
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending[m.id]) pending[m.id](m.result), delete pending[m.id];
};
const send = (method, params = {}) => new Promise((r) => ((pending[++id] = r), ws.send(JSON.stringify({ id, method, params }))));
await send("Page.enable");
for (const lang of ["en", "es"]) {
  await send("Page.navigate", { url: "file://" + path.resolve(htmlDir, `cv_${lang}.html`) });
  await sleep(1500);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(()=>1)", awaitPromise: true });
  const { data } = await send("Page.printToPDF", { preferCSSPageSize: true, printBackground: true });
  const file = path.join(outDir, `CV_John_Fonseca_Tumay_${lang.toUpperCase()}.pdf`);
  fs.writeFileSync(file, Buffer.from(data, "base64"));
  console.log(file);
}
chrome.kill();
process.exit(0);
