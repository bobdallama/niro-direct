# Niro EU data check

For a Niro EV owner in Europe or the UK with an iPhone. It shows what **your own car** sends through the official [Vehicle Data API](https://document.pleos.ai/en/api-reference/vehicle-data-api/intro) from Hyundai Motor Group, which owns Pleos and covers Kia. The results help decide whether a status-only version of [Niro Direct](../../README.md) is worth making.

**It only reads.** It can't lock, unlock or start anything, and it doesn't wake the car.

**About your key**
- You make it yourself, and it works like a password. Don't send it to anyone, including the person who gave you this link.
- You type it in once. The check sends it only to `api.pleos.ai`, and doesn't save, show or copy it.
- You can cancel it on the same page whenever you like.

This check is unofficial. The API has [its own terms](https://developers.pleos.ai/playground), and you accept them when you make a key, so read them first and only go on if you're comfortable with them.

## 1. Make a key
On a computer or your phone:
1. Sign up at [Pleos Playground](https://developers.pleos.ai/playground).
2. Open your workspace and choose **My Vehicle Data API**. It only shows for people in Europe.
3. Choose **Kia**, read and accept the terms, and tap **Get API Key**.
4. Sign in with your Kia Connect account. It has to be the car's main user.
5. Keep the page open. You need the **Client ID** and **Client Secret**.

[Their own instructions](https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/request-my-vehicle-api-key) have more detail.

## 2. Run the check
1. Install the free **Scriptable** app from the App Store.
2. Copy the code below. On GitHub, tap the copy button in its corner.
3. Open Scriptable, tap **+**, paste the code, and tap the play button.
4. Paste your Client ID and Client Secret when asked.
5. Read the results, tap **Copy**, and send them back. They include the battery, range, charging and doors, how old each reading is, and the mileage. Your car's VIN and location are left out.

## 3. When you're done
Delete the script. If you don't want to help further, cancel the key on the **My Vehicle Data API** page.

```js
// Niro EU data check: shows what your own car sends through Hyundai Motor Group's official Vehicle Data API (Pleos).
// You type in your own key. It is used once, sent only to api.pleos.ai, and never saved, shown or copied.
// It only reads. It can't lock, unlock or start anything, and it doesn't wake the car. Your car's VIN and location are left out.
const API = "https://api.pleos.ai/v1/";
const say = async (title, text, yes, no) => { const a = new Alert(); a.title = title; a.message = text; a.addAction(yes || "OK"); if (no) a.addCancelAction(no); return (await a.presentAlert()) === 0; };
async function call(path, token, body) {
  const r = new Request(API + path);
  r.timeoutInterval = 30;
  r.headers = { "Content-Type": "application/json", "Brand": "kia" };
  if (token) r.headers = Object.assign({}, r.headers, { "Authorization": "Bearer " + token });
  if (body) { r.method = "POST"; r.body = JSON.stringify(body); }
  const text = await r.loadString();
  let j = null;
  try { j = JSON.parse(text); } catch (e) {}
  if (j && j.data) return j.data;
  const e = j && j.error;
  throw new Error(e ? e.code + " " + e.message : "answer " + (r.response ? r.response.statusCode : "missing"));
}
const age = (t) => { const m = Math.round((Date.now() - Date.parse(t)) / 60000); return isNaN(m) ? "unknown" : m < 120 ? m + " min old" : Math.round(m / 60) + " h old"; };
// Every value as "name: value". The time stamp becomes an age.
function list(o, path, out) {
  Object.keys(o || {}).forEach((k) => {
    const v = o[k], at = path.concat(Array.isArray(o) ? (v && v.type) || k : k);
    if (k === "timestamp") out.unshift("(" + age(v) + ")");
    else if (v !== null && typeof v === "object") list(v, at, out);
    else if (!/^(vin|nickname|requestId)$/i.test(k) && !(Array.isArray(o) === false && k === "type")) out.push(at.join(".") + ": " + v);
  });
  return out;
}
async function main() {
  if (!(await say("Niro EU data check", "This shows what your car sends through the official Vehicle Data API: battery, range, charging, doors and so on.\n\nYou need your own Client ID and Client Secret. They are used once, sent only to api.pleos.ai, and not saved. Don't send them to anyone.", "Continue", "Cancel"))) return;
  const a = new Alert();
  a.title = "Your key"; a.message = "Paste them from the My Vehicle Data API page.";
  a.addSecureTextField("Client ID"); a.addSecureTextField("Client Secret"); a.addAction("Check"); a.addCancelAction("Cancel");
  if ((await a.presentAlert()) !== 0) return;
  const id = a.textFieldValue(0).trim(), secret = a.textFieldValue(1).trim();
  if (!id || !secret) { await say("Nothing to check", "Both boxes are needed."); return; }
  let token, cars;
  try { token = (await call("auth/personal-token", null, { clientId: id, clientSecret: secret })).accessToken; } catch (e) { await say("The key didn't work", String(e.message || e)); return; }
  try { cars = (await call("vehicles/consent", token)).vehicles || []; } catch (e) { await say("Could not get your cars", String(e.message || e)); return; }
  if (!cars.length) { await say("No cars found", "The key works, but it has no cars. A key only covers cars that were on the account when it was made."); return; }
  let car = cars[0];
  if (cars.length > 1) {
    const p = new Alert(); p.title = "Which car?"; cars.forEach((c) => p.addAction(String(c.sellname || c.name || "Car")));
    p.addCancelAction("Cancel");
    const i = await p.presentAlert(); if (i < 0) return; car = cars[i];
  }
  const out = ["Niro EU data check", "Car: " + (car.sellname || "?") + ", " + (car.name || "?") + ", type " + (car.type || "?")];
  for (const [name, path] of [["BATTERY", "batteries"], ["RANGE", "powertrains"], ["DRIVING", "driving"], ["STATUS", "status"]]) {
    out.push("", name);
    try { const x = list(await call("vehicles/" + encodeURIComponent(car.vin) + "/" + path, token), [], []); out.push(...(x.length ? x : ["nothing sent"])); } catch (e) { out.push("not available: " + String(e.message || e)); }
  }
  const hide = (s) => [car.vin, id, secret, token].filter(Boolean).reduce((t, x) => t.split(x).join("hidden"), s);
  const text = hide(out.join("\n"));
  if (await say("Results", text + "\n\nRead it over before you share it.", "Copy", "Close")) Pasteboard.copy(text);
}
await main();
Script.complete();
```

If pasting doesn't work, download `Niro EU data check.scriptable` from this folder and open it in Scriptable.
