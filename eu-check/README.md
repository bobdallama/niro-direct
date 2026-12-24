# Niro EU check

A one-minute test for people in Europe or the UK with an iPhone. It helps find out whether [Niro Direct](../README.md) could ever work with European Kia accounts. There is no European version yet, and there may never be one.

**You don't sign in, and you don't need a Kia account.** The check opens Kia Europe's sign-in pages in the background and notes whether they load. It never asks for, reads or saves an email, password or code, and it sends nothing to anyone but Kia. All of its code is below.

This is unofficial and not connected with Kia.

## How to run it
1. Install the free **Scriptable** app from the App Store.
2. Copy the code below. On GitHub, tap the copy button in its corner.
3. Open Scriptable, tap **+**, paste the code, and tap the play button.
4. Tap **Start**. It takes about 30 seconds. Then it offers one more try that is optional: it opens the page once while saying it is Kia's Android app, as older guides suggest.
5. Tap **Copy**, and send the results back to the person who gave you this link, with your country.

You can delete the script afterward.

```js
// Niro EU check 2: does Kia Europe still let an app like this start signing in to the car service?
// It opens Kia's sign-in pages and notes whether they load. It never asks for, reads or saves an email, password or code.
const BASE = "https://idpconnect-eu.kia.com/auth/api/v2/user/oauth2/authorize?response_type=code&";
const SITE = BASE + "ui_locales=en&scope=openid%20profile%20email%20phone&client_id=peukiaidm-online-sales&redirect_uri=https%3A%2F%2Fwww.kia.com%2Fapi%2Fbin%2Foneid%2Flogin&state=aHR0cHM6Ly93d3cua2lhLmNvbS91ay8";
const CAR = BASE + "lang=en&state=ccsp&client_id=fdc85c00-0a2f-4c64-bcb4-2cfb1500730a&redirect_uri=https%3A%2F%2Fprd.eu-ccapi.kia.com%3A8080%2Fapi%2Fv1%2Fuser%2Foauth2%2Fredirect";
const APP = "Mozilla/5.0 (Linux; Android 4.1.1; Galaxy Nexus Build/JRO03C) AppleWebKit/535.19 (KHTML, like Gecko) Chrome/18.0.1025.166 Mobile Safari/535.19_CCS_APP_AOS";
const wait = (s) => new Promise((r) => Timer.schedule(s * 1000, false, r));
const within = (p, s) => Promise.race([p, wait(s).then(() => { throw new Error("no answer"); })]);
const look = "JSON.stringify({u:location.host+location.pathname,p:document.querySelectorAll('input[type=password]').length,t:(document.body?document.body.innerText:'').replace(/\\s+/g,' ').slice(0,70)})";
async function check(name, url, agent) {
  try {
    const w = new WebView(), r = new Request(url);
    if (agent) r.headers = { "User-Agent": agent };
    await within(w.loadRequest(r), 30);
    await wait(3);
    const x = JSON.parse(await within(w.evaluateJavaScript(look, false), 10));
    return name + ": " + (x.p ? "SIGN-IN PAGE" : "REFUSED (" + x.u + ": " + x.t + ")");
  } catch (e) { return name + ": FAILED, " + String(e && e.message || e); }
}
const ask = async (title, text, yes, no) => { const a = new Alert(); a.title = title; a.message = text; a.addAction(yes); a.addCancelAction(no); return (await a.presentAlert()) === 0; };
if (await ask("Niro EU check", "This opens Kia Europe's sign-in pages in the background and notes whether they load. It takes about 30 seconds.\n\nYou won't sign in, and it never asks for your email, password or any code.", "Start", "Cancel")) {
  const out = ["Niro EU check 2, iOS " + Device.systemVersion()];
  out.push(await check("1. Kia website", SITE));
  out.push(await check("2. Car service", CAR));
  if (await ask("One more, if you like", "Older guides say the car service only answers if the browser says it is Kia's Android app. This tries that once. Skip it if you'd rather not.", "Try it", "Skip")) out.push(await check("3. Car service, as Kia's app", CAR, APP));
  else out.push("3. Skipped");
  const text = out.join("\n");
  if (await ask("Results", text + "\n\nPlease send this back with your country.", "Copy", "Close")) Pasteboard.copy(text);
}
Script.complete();
```

If pasting doesn't work, download `Niro EU check.scriptable` from this folder and open it in Scriptable.
