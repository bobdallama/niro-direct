// Paste this into a new Scriptable script and run it.
// Loads the reviewed prototype from a fixed commit; no file import is needed.
try {
  const r = new Request("https://raw.githubusercontent.com/bobdallama/niro-direct/e24e3e1243197a881babb371fa2076dd9d5408da/testers/ChargePoint%20Session%20Test.js");
  r.timeoutInterval = 30;
  r.onRedirect = () => null;
  const code = await r.loadString();
  if (r.response.statusCode !== 200 || !code.includes("const ChargePointReadOnly =") || !code.includes("async function cpMain()")) throw new Error("Could not load the ChargePoint tester. Try again with an internet connection.");
  const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  await new AsyncFunction(code)();
} catch (e) {
  const a = new Alert();
  a.title = "ChargePoint tester";
  a.message = String(e.message || e);
  a.addAction("OK");
  await a.presentAlert();
}
