# Niro EU sign-in test

For a **Niro EV owner in Europe or the UK** with an iPhone. It helps find out whether a full version of [Niro Direct](../../README.md), one that can lock the car and start climate, could work with European Kia accounts. There is no such version yet.

**You sign in on Kia's own page.** This script never sees, asks for or saves your email, password or any sign-in code. It only tries to turn your sign-in into a token, to learn how far the process gets. **It sends no commands to the car** and doesn't read your car's data.

The results are only a few yes/no lines and any error codes. No password, code, token or account detail is included.

This is unofficial and not connected with Kia.

## How to run it
1. Install the free **Scriptable** app from the App Store.
2. Copy the code below. On GitHub, tap the copy button in its corner.
3. Open Scriptable, tap **+**, paste the code, and tap the play button.
4. Tap **Start**, then sign in on Kia's page. After you sign in, the page goes blank or shows an error. That is expected. Tap **Done** at the top right.
5. Tap **Copy**, and send the results back to the person who gave you this link, with your country and the year of your Niro.

If you are not in the UK, change the line `const COUNTRY = "gb";` near the top to your country code, such as `de` or `fr`.

You can delete the script afterward. Signing in here does not change anything on your account.

```js
// Niro EU sign-in test. For a Niro EV owner in Europe or the UK.
// You sign in on KIA'S OWN page. This script never sees, asks for or saves your email, password or any code.
// It only tries to turn that sign-in into a token, to learn whether an app like this could work. It sends no commands to the car.
const AUTH = "idpconnect-eu.kia.com", CCI = "cci-api-eu.kia.com";
const CLIENT_ID = "01b36c86-79e8-486c-8009-15f2ad88d670"; // the Kia OneApp client, the same one shown in the sign-in web address
const REDIRECT = "https://oneapp.kia.com/redirect";
const COUNTRY = "gb"; // gb for the UK; change to de, fr, etc. elsewhere
const wait = (s) => new Promise((r) => Timer.schedule(s * 1000, false, r));
const within = (p, s) => Promise.race([p, wait(s).then(() => { throw new Error("no answer in " + s + "s"); })]);
const qp = (u, k) => { const m = new RegExp("[?&]" + k + "=([^&]+)").exec(String(u)); return m ? decodeURIComponent(m[1]) : null; };
// Public identifiers only. No stamp, no app secret.
const device = UUID.string().toLowerCase();
const cciHeaders = (extra) => Object.assign({
  "client-id": "com.kia.oneapp.eu", "client-name": "kia", "client-version": "1.3.3",
  "client-os-code": "ios", "client-os-version": "27", "client-device-id": device,
  "client-device-model": "iPhone", "client-notification-provider-type": "IOS_APPSTORE",
  "locale": "EN", "timezone": "Europe/London", "Accept": "application/json",
  "Accept-Language": "en", "User-Agent": "okhttp/3.14.9"
}, extra || {});
async function post(url, headers) {
  const r = new Request(url); r.method = "POST"; r.timeoutInterval = 30; r.headers = headers;
  const text = await r.loadString(); let j = null; try { j = JSON.parse(text); } catch (e) {}
  return { code: r.response ? r.response.statusCode : 0, j: j };
}
const out = ["Niro EU sign-in test, iOS " + Device.systemVersion()];
const say = async (t, m, yes, no) => { const a = new Alert(); a.title = t; a.message = m; a.addAction(yes || "OK"); if (no) a.addCancelAction(no); return (await a.presentAlert()) === 0; };
async function main() {
  if (!(await say("Niro EU sign-in test", "You'll sign in on Kia's own page. This script never sees your email, password or any sign-in code.\n\nAfter you sign in, the page goes blank or shows an error. That's expected. Tap Done at the top right.", "Start", "Cancel"))) return;
  // 1. Sign in, in Kia's page.
  let code = null; const w = new WebView();
  w.shouldAllowRequest = (r) => { const c = qp(r.url, "code"); if (c && String(r.url).indexOf(REDIRECT) === 0) { code = c; return false; } return true; };
  const url = "https://" + AUTH + "/auth/api/v2/user/oauth2/authorize?response_type=code&client_id=" + CLIENT_ID + "&redirect_uri=" + encodeURIComponent(REDIRECT) + "&lang=en&state=ccsp&country=" + COUNTRY;
  try { await w.loadURL(url); } catch (e) {}
  await w.present(true);
  out.push("1. Signed in and got a code: " + (code ? "yes" : "no"));
  if (!code) { out.push("Stopped: no code came back. The sign-in may not have finished, or Kia changed the page."); return; }
  // 2. Code to a first token.
  try {
    const t = await within(post("https://" + CCI + "/domain/api/v1/auth/token?code=" + encodeURIComponent(code), cciHeaders()), 35);
    out.push("2. First token: " + (t.j && t.j.accessToken ? "yes" : "no (" + t.code + " " + JSON.stringify(t.j && (t.j.error || t.j.message) || "") + ")"));
    if (!(t.j && t.j.accessToken)) { out.push("Stopped: Kia refused the token. This is probably where an app has to prove it is Kia's own app."); return; }
    // 3. First token to a car token.
    const h = cciHeaders({ "Content-Type": "application/json" });
    if (t.j.nonCcsToken) h.Authentication = t.j.nonCcsToken;
    h.authorization = "Bearer " + String(t.j.accessToken).replace(/^Bearer\s+/i, "");
    if (t.j.exchangeableAccessToken) { h["exchangeable-token"] = t.j.exchangeableAccessToken; h["non-ccs-token"] = t.j.nonCcsToken || ""; }
    const x = await within(post("https://" + CCI + "/domain/api/v1/auth/token-exchange?serviceType=CCS", h), 35);
    const ok = x.j && (x.j.accessToken || x.j.ccsAccessToken);
    out.push("3. Car token: " + (ok ? "yes" : "no (" + x.code + " " + JSON.stringify(x.j && (x.j.error || x.j.message) || "") + ")"));
    out.push(ok ? "Good news: sign-in reached a car token with no special app signature. Reading the car is the next step." : "Stopped at the car token.");
  } catch (e) { out.push("Failed: " + String(e && e.message || e)); }
}
await main();
// Nothing here is a token, a code or an account detail: only yes/no and error codes.
const text = out.join("\n");
if (await say("Results", text + "\n\nPlease send this back with your country and the year of your Niro.", "Copy", "Close")) Pasteboard.copy(text);
Script.complete();
```

If pasting doesn't work, download `Niro EU sign-in test.scriptable` from this folder and open it in Scriptable.
