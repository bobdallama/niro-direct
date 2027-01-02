// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-gray; icon-glyph: car;
// Niro Direct: an app and widgets for a Kia Niro EV (US). Talks straight to Kia Connect, like the Kia Access app does.
// Your Kia email and password stay in the iOS Keychain on this iPhone.
// First launch offers existing Kia sign-in or the UK/Europe Pleos read-only test.
// Unofficial: this uses the same web service as Kia's own app. Kia can change it at any time.

const APP_VERSION = "2.0-beta.6"; // shown at the bottom of More. Changes are listed in the README. Betas look like "1.4-beta.1".
// Shown by What's new in More. Update it with every version, together with the README.
const WHATS_NEW = [
  "Developer diagnostics: API Explorer runs a read-only, no-wake inventory of owner-authorized Kia responses, counts unexplained fields and exports a recursively redacted diagnostic. No experimental vehicle commands are included.",
  "Performance: returning Kia accounts can open from owner/vehicle-validated saved data while status refreshes. Header/chart images and per-render settings/history reads are reused. Status updates are coalesced. The existing artwork, fonts, colors, charge-limit controls and layout stay the same.",
  "UK/Europe test: opt-in live-data widgets use a remembered owner key, cached status and source timestamps. Driving can import seven UTC days of Pleos trip summaries, stored separately by owner and vehicle. Controls still require separate approved API access.",
  "UK/Europe: the Pleos owner-key connection now opens Home, Charge, Climate and vehicle-status pages in the app. Reported readings have individual source timestamps. Limits and climate are read-only; unavailable values stay unknown. More has connection tools, units and update checking.",
  "Batteries and efficiency is now directly on the Charge screen, above Charging settings, while idle or charging. Tap it for the existing logs, graphs and export screen. Back returns to Charge.",
  "Initial setup now offers UK/Europe as a read-only test using a Pleos owner key. Existing sign-ins stay on their current connection. More, Kia account lets you switch connections without deleting either account's stored data.",
  "Charging graphs: larger filled dots and solid lines for Kia-reported readings; hollow dots and dotted lines for calculated energy. Graphs open on their own screen, with the legend in a How to read these graphs popup. Missing data stays unavailable.",
  "Charge screen: the existing car artwork and charge-limit controls stay prominent while idle. While charging, a compact header puts cost and session details first. Home GPS, prices and low-rate hours are nested under Charging settings; Batteries and efficiency opens directly from Charge.",
  "GPS-matched Home AC sessions use your saved home electricity rates automatically. Running cost estimates now show for home charging too; an entered session rate or receipt total takes priority.",
  "Driving: Get trips now opens its window before waiting for Kia's website. A slow page no longer keeps the window hidden. Opening errors show instructions for importing from Safari.",
  "Home charger GPS: save your home charging location under Charge. Unlabeled AC sessions near it default to Home when Kia sends a recent car location. The radius is adjustable and manual brand choices stay.",
  "Charging sessions: add or change a per-kWh or per-minute rate after charging, for home or commercial chargers. A final receipt shows the difference as Taxes and other fees, or a discount if lower.",
  "Label sessions as Home, one of ten common charging networks listed on PlugShare, or Other. Sort and filter the full history by brand. Brands are selected manually, not detected from PlugShare.",
  "Session graphs: battery percentage from saved readings, and reported charging power where available. New sessions save samples. Missing readings stay gaps; older sessions may have no graph.",
  "Fast charging: enter a price per kWh or minute and an optional session fee. The estimate updates with new Kia readings. You can save the final receipt total afterward.",
  "Tap a charging history row for the observed times, battery change, estimated energy, charging type and cost. All sessions opens the rest of your history. Earlier records stay.",
  "Find a charger, under Charge: opens Google Maps or PlugShare near your phone or the car's last reported location. No API key needed.",
  "More now opens with the Niro Direct logo in place of the car.",
  "Extra data (testing) now shows the equipment Kia lists for your car, such as seat ventilation and the heated wheel.",
  "EV3, EV6 and EV9: the app asks once which battery your car has.",
  "NEW, untested: Kia EV6, EV9 and EV3 (US). The app reads which one you have and uses its battery size. Each shows a white photo of the car. Please check everything against the car before relying on it.",
  "Simpler Lock Screen circles: set Parameter to lock icon or climate icon for just a symbol.",
  "Charge screen: before charging starts, see about how long a Level 1 outlet would take to reach your home charger limit.",
  "NEW: Lock Screen looks. Edit a Lock Screen widget and set Parameter to charge, climate, lock or calendar. Tapping it opens that screen; nothing is sent from the widget.",
  "Driving: tap 7 days, This month or Last month to see each day and trip.",
  "NEW: Driving, on Home. Get your trips from My Trips on owners.kia.com to see miles, efficiency, energy use and regeneration by week and month.",
  "Climate stuck on: a report more than 30 minutes old now reads May be off by now. If Stop isn't confirmed, the app asks the car and only says it's off when the car does.",
  "Battery use, under Charge, is now called Batteries and efficiency. Your history stays.",
  "Climate questions now say what will run. Start auto and presets list your defrost and seat settings. Start heat and Start cool send temperature only.",
  "The battery percent and bar turn teal while charging, otherwise green, amber or red, in the app and the widgets, and Start, Stop, Unlock and On are set to teal.",
  "A low 12V battery now gets its own warning on Home, with what it means.",
  "New here? You can look around with a made-up car before signing in.",
  "Extra data (testing), under More, Update car data: shows more of what Kia sends, such as the Kia Connect dates. Nothing on it wakes the car.",
  "NEW: MULTIPLE CARS. More than one Kia on your account? Turn it on under More, Car and display. It is off until you do, and nothing changes for one car. Very new and not yet tried on a real two-car account: check the car name before you tap Start or Unlock.",
  "Charging notification, under More, Charging: tells you when charging should be about done, going by the car's own estimate. Choose fast charging only, or all charging. Off until you turn it on.",
  "Car model, under More, Car and display: choose 2023 and later to see the redesigned Niro EV in the app and the widgets, in Kia's seven colors for it.",
  "Fixes: calendar climate only starts for events still ahead, the charging notification holds up near the end of a fast charge, the time left counts down between reports, and signing in to another account starts clean.",
];
// Shown under What's new in beta versions only. Update it with each beta.
const TEST_LIST = [
  "API Explorer: with the car off/asleep, run More → Update car data → API Explorer (read-only). Confirm it reports endpoints/fields and that the copied diagnostic contains no VIN, account identifiers, tokens or coordinates. Repeat later with READY only after the asleep scan is saved.",
  "Performance: after one successful status read, close and reopen on a slow connection. Confirm saved data appears with its source time, Refresh completes, actions wait for that first refresh, and account/car switches never reuse another car’s cached data. Compare fonts, colors, limits, navigation and graphs with beta 4.",
  "Setup: select UK/Europe, connect using a Pleos owner key, select a vehicle and refresh. Try Cancel and Change account region. Existing account data must stay intact, and UK/EU mode must never send legacy widget or Shortcut commands.",
  "Session graphs: check reported dots and solid lines, calculated energy's hollow dots and dotted lines, long blank gaps and the help popup. Energy needs a saved battery size; power is never reconstructed.",
  "Charge: compare idle and active layouts. Check AC/DC limit controls, unsaved limits, Back navigation, two recent sessions and the full history. Fonts, colors and car artwork should match earlier versions.",
  "Home charging: save your Home location and electricity price under Charging settings. Check a GPS-matched AC session uses the home rate, including low-rate hours, without replacing a manual rate or receipt.",
  "Driving: Get trips → Open Kia should show a window promptly. Try a slow connection, cancel and retry, then import My Trips and compare with Kia's list.",
  "Home GPS: save the location while parked at home, then check a new AC session defaults to Home. Try charging away from home, stale location data and changing the brand manually.",
  "Old charging sessions: add a rate, enter the final total, and check the Taxes and other fees difference. A smaller total should show a discount. Try home and commercial AC too.",
  "Charging brands: label Home, ChargePoint, Electrify America, IONNA and Other, then sort and filter All charging sessions by brand.",
  "Charging graphs: compare recorded battery points and any reported power with the car. Older sessions without readings should say data is unavailable.",
  "Fast charging: enter a per-kWh or per-minute price and a fee, then compare the estimate and final receipt with the charger.",
  "Charging history: open old and new sessions, edit a receipt, and check the monthly total. Stop and restart charging at the same odometer to check separate sessions.",
  "Find a charger: try Google Maps and PlugShare near the car and phone, including cancel and location-denied paths.",
  "More: check the logo appears. Extra data: check Equipment Kia lists still matches your car.",
  "Extra data, under More, Update car data: does Equipment Kia lists match what your car has?",
  "Extra data, under More, Update car data: check the model, year and trim at the top match your car.",
  "EV6, EV9 or EV3: check the battery size under More, Car and display, then battery, range, lock, doors and charging against the car.",
  "EV6, EV9 or EV3, parked outdoors: try Start heat, then Start auto with a seat on, and check what the car did and how long it ran.",
  "Niro: everything works as before.",
  "Lock Screen: add circles with Parameter lock icon and climate icon. Check the symbols are easy to read and match the car.",
  "Charge: before plugging into Level 1, note the app's estimate, then compare it with the car's own time.",
  "Lock Screen: add widgets with Parameter charge, climate, lock and calendar. Check they read correctly, and that tapping each opens its screen.",
  "Driving: tap Get trips, open My Trips, tap X, and compare the numbers with the website.",
  "Climate: after a drive, does it ever show May be off by now? Tap Stop and note what the app says.",
  "Charge, Batteries and efficiency: your earlier readings are still there.",
  "Start auto and each preset: the question lists the extras you have turned on.",
  "Home: are Start, Stop, Unlock and On teal or still blue? Check in light and dark mode.",
  "Signed out: choose Look around without a login, then sign in from there.",
  "Extra data: open it, compare the Kia Connect end date with the Kia app, and copy the results to the developer.",
  "One car: the app, widgets and Shortcuts still work as before.",
  "Charge: the time left counts down, and the notification arrives near the finish. A fast charger too, if you use one.",
  "Calendar climate: it starts for an event still ahead, not one already under way.",
  "Two or more cars: turn on Multiple cars, then switch and check the name, battery and history change with the car.",
  "Two or more cars: standing by car 2, lock it from the app and from \"lock @2\", and check car 2 is the one that locked.",
  "Two or more cars: set a widget's Parameter to @2 and check it shows car 2 and its buttons open car 2.",
  "Tell the developer your app version and what went wrong, without your login or VIN.",
];

// ---------- Settings you may edit ----------
const V12_RED = 50;     // 12V battery below this reads red
const V12_AMBER = 65;   // below this it reads amber
const QUIET = 0.14;     // how strongly the pills on Home show when they have nothing to report (0 = hidden, 1 = full)
const REFRESH_MIN = 15; // how often iOS is asked to refresh the widget
// -------------------------------------------

const kcGet = (k) => { try { return Keychain.contains(k) ? Keychain.get(k) : ""; } catch (e) { return ""; } };
let KEY_NAME = "niro_car_name";
let CAR_NAME = kcGet(KEY_NAME) || kcGet("kia_vname") || "My Niro";
let NAME = "Niro";
const KEY_THEME = "niro_theme";
// Multiple cars (off unless turned on). Car 1 keeps the original names; car 2 and on add "_2", "_3". One script run works on one car.
const KEY_CARS = "niro_cars"; // [{id, name}] in car number order. The id is Kia's permanent one for the car.
let SLOT = 1, SX = "";
const carList = () => { try { const a = JSON.parse(kcGet(KEY_CARS) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const multiCars = () => getSet().multiCar === true && carList().length > 1;
const carId = (v) => String(v.vehicleIdentifier || v.vin || "");
function useCar(n) {
  SLOT = n; SX = n > 1 ? "_" + n : "";
  KK.vin = "kia_vinkey" + SX; KK.vname = "kia_vname" + SX; KK.electric = "kia_electric" + SX;
  KEY_NAME = "niro_car_name" + SX; KEY_CARCOLOR = "niro_car_color" + SX; KEY_CLIMMODE = "niro_clim_mode" + SX;
  KIA_CACHE = "kia-direct-cache" + SX + ".json"; CHARGE_LOG = "niro_charges" + SX + ".json"; BATT_LOG = "niro_battery" + SX + ".json";
  NOTE_ID = "niro-charge-done" + SX; KEY_NOTE = "niro_charge_note" + SX; KEY_DRIVES = "niro_drives" + SX; KEY_DONE = "niro_last_event" + SX;
  CAR_NAME = kcGet(KEY_NAME) || kcGet(KK.vname) || (carList()[n - 1] || {}).name || "My Niro";
  NAME = multiCars() ? CAR_NAME : "Niro"; // the model name for one car, set below
  TRIP_LOG = "niro_trips" + SX + ".json";
  if (!multiCars()) NAME = carInfo().name;
  sideCache = null;
}
// ---------- Which Kia ----------
// From Kia's vehicle list and status, per car. Anything not recognized is treated as a Niro, as before.
// packs: kWh by trim, from Kia's US figures. ac is the fastest home charging, leaf the efficiency that earns a leaf.
const MODELS = {
  niro: { name: "Niro", ac: 7.2, leaf: 3.8, packs: [64] },
  ev3: { name: "EV3", ac: 11, leaf: 3.8, packs: [81.4, 58.3] },
  ev6: { name: "EV6", ac: 10.9, leaf: 3.4, packs: [84, 63, 77.4, 58] },
  ev9: { name: "EV9", ac: 10.9, leaf: 2.7, packs: [99.8, 76.1] }
};
const modelId = (name) => { const m = String(name || "").toUpperCase().match(/\bEV[ -]?([369])(?!\d)/); return m ? "ev" + m[1] : "niro"; };
const savedModel = () => { try { return JSON.parse(kcGet("niro_model" + SX) || "{}") || {}; } catch (e) { return {}; } };
// What each battery size is called, so an owner who doesn't know the number can pick by trim.
const PACK_LABELS = {
  ev3: { "58.3": "Light", "81.4": "other trims" },
  ev6: { "58": "2022 to 2024, Light", "63": "2025 on, Light", "77.4": "2022 to 2024, long range", "84": "2025 on, long range" },
  ev9: { "76.1": "Light", "99.8": "long range trims" }
};
const carInfo = () => MODELS[savedModel().id] || MODELS.niro;
const isNiro = () => carInfo() === MODELS.niro;
function saveModel(v) {
  if (!v || !v.modelName) return;
  const old = savedModel(), id = modelId(v.modelName), same = old.id === id;
  const year = Number(v.modelYear) || (same ? old.year : 0) || 0, trim = String(v.trimName || (same ? old.trim : "") || "");
  const next = JSON.stringify({ id: id, year: year, trim: trim });
  if (next !== kcGet("niro_model" + SX)) { kset("niro_model" + SX, next); sideCache = null; }
  // A battery size picked for another model no longer applies.
  if (old.id && !same) { const st = getSet(); if (st["pack" + SX] || st["packAsked" + SX]) { delete st["pack" + SX]; delete st["packAsked" + SX]; putSet(st); } }
  if (!multiCars()) NAME = MODELS[id].name;
}
// The battery size the trim points to. An unknown trim counts as the big battery, which most cars have.
function guessPack(m) {
  const t = String(m.trim || ""), small = /\blight\b/i.test(t) && !/long range|\blr\b/i.test(t), older = m.year > 0 && m.year < 2025;
  if (m.id === "ev3") return small ? 58.3 : 81.4;
  if (m.id === "ev9") return small ? 76.1 : 99.8;
  if (m.id === "ev6") return older ? (small ? 58 : 77.4) : small ? 63 : 84;
  return 64;
}
// A size picked under More wins over the guess. A Niro keeps the setting it has always used.
function packKwh() {
  const s = getSet(), m = savedModel();
  if (isNiro()) return s.packKwh;
  return Number(s["pack" + SX]) || guessPack(m);
}

// The home charger setting is shared, so with several cars it can't exceed what the car in use takes.
const homeKw = (s) => (multiCars() ? Math.min(s.chargerKw, carInfo().ac) : s.chargerKw);

// Trips imported from the My Trips page on owners.kia.com. Times and numbers only; that page lists no addresses.
let TRIP_LOG = "niro_trips.json";
// The car number for "2" or a car's name. No choice means car 1. 0 means there is no such car, so nothing may be done.
function pickSlot(sel) {
  const t = String(sel || "").trim().toLowerCase();
  if (!t || t === "1") return 1;
  if (!multiCars()) return 0;
  const names = carList().map((c, i) => String(kcGet("niro_car_name" + (i ? "_" + (i + 1) : "")) || c.name).toLowerCase());
  if (/^\d+$/.test(t)) return Number(t) <= names.length ? Number(t) : 0;
  const hits = names.map((x, i) => (x === t ? i + 1 : 0)).filter(Boolean);
  return hits.length === 1 ? hits[0] : 0;
}
function themePref() {
  try { const t = Keychain.contains(KEY_THEME) ? Keychain.get(KEY_THEME) : "auto"; return t === "light" || t === "dark" ? t : "auto"; } catch (e) { return "auto"; }
}

// ---------- UI performance helpers ----------
// Performance helpers change work scheduling, not the screen's drawing code.
const NiroUI=(()=>{
  let current=null;
  function frame(draw){
    if(current)return draw();
    current=new Map();try{return draw();}finally{current=null;}
  }
  function read(key,load){
    if(!current)return load();
    if(!current.has(key))current.set(key,load());
    return current.get(key);
  }
  function invalidate(key){if(current)current.delete(key);}
  function images(drawers,context=()=>'',limit=6){
    const cache=new Map();
    return {get(name,args){
      // Keep graph pixels from the first drawing within a minute when samples
      // are identical; a new sample or minute always changes the key.
      const keyArgs=name==='percentChart'?[args[0],Math.floor(args[1]/60000),Math.floor(args[2]/60000),args[3]]:args;
      const key=JSON.stringify([context(),name,keyArgs]);
      if(cache.has(key)){const image=cache.get(key);cache.delete(key);cache.set(key,image);return image;}
      const image=drawers[name](...args);cache.set(key,image);
      while(cache.size>limit)cache.delete(cache.keys().next().value);
      return image;
    },clear(){cache.clear();}};
  }
  function scheduler(draw,schedule){
    let queued=false,generation=0,closed=false;
    const cancel=()=>{queued=false;generation++;};
    return {request(){
      if(closed||queued)return;queued=true;const mine=++generation;
      schedule(()=>{if(closed||!queued||mine!==generation)return;queued=false;draw();});
    },cancel,close(){closed=true;cancel();}};
  }
  function cachedStatus(data,owner,vehicle){
    if(!owner||!vehicle||!data||data.empty||data.cacheScope?.owner!==owner||data.cacheScope?.vehicle!==vehicle||!Number.isFinite(Date.parse(data.updated)))return null;
    return Object.assign({},data,{offline:false,fromCache:true});
  }
  return {frame,read,invalidate,images,scheduler,cachedStatus};
})();
function appCachedStatus(){
  const data=NiroUI.cachedStatus(savedStatus(),String(kget(KK.user)).toLowerCase(),kget(KK.vin));
  if(data)data.auto=localAuto();return data;
}
function appImageCache(){
  return NiroUI.images({stageImage,solidBar,percentChart,sessionChart},()=>NiroUI.read('drawing-context',()=>[
    String(kget(KK.user)).toLowerCase(),kget(KK.vin),SLOT,carModelId(),carColorId(),packKwh(),NAME,IS_LIGHT,P
  ]));
}

// ---------- End UI performance helpers ----------

// ---------- Settings kept on this iPhone ----------
const KEY_SET = "niro_settings";
const DEFAULTS = {
  heatTemp: 72, coolTemp: 70, edge: 0, run: 10, mild: false, mildLo: 50, mildHi: 70, units: "F",
  hDef: true, hRear: true, hAcc: true, hDrv: true, hPas: false, cDrv: false, cPas: false,
  calOn: false, lead: 30, every: 15, skipped: "", calOff: [], chargerKw: 1.2, packKwh: 64,
  price: 0, lowOn: false, lowFrom: 1380, lowTo: 420, lowPrice: 0, chargeNote: "off", carModel: "2019" // dollars per kWh; low-rate hours in minutes after midnight
};
function getSet() {
  return NiroUI.read('settings:' + KEY_SET, () => {
  try { if (Keychain.contains(KEY_SET)) return planRates(Object.assign({}, DEFAULTS, JSON.parse(Keychain.get(KEY_SET))), new Date()); } catch (e) {}
  return Object.assign({}, DEFAULTS);
  });
}
// Fills in the hours and prices of a chosen electricity plan for the month of t, since many plans change by season.
function planRates(s, t) {
  const p = s.plan, r = p && p.v && p.v[Number(p.m[t.getMonth()])];
  return r ? Object.assign({}, s, { lowFrom: r[0] * 60, lowTo: r[1] * 60, lowPrice: r[2] / 100, price: r[3] / 100 }) : s;
}
function putSet(o) { try { Keychain.set(KEY_SET, JSON.stringify(o)); } catch (e) {} NiroUI.invalidate('settings:' + KEY_SET); NiroUI.invalidate('drawing-context'); }
// Temperatures are saved and sent to Kia in °F. These only change what is shown and typed.
const isC = () => getSet().units === "C";
const tempUnit = () => (isC() ? "°C" : "°F");
const toUnit = (f) => Math.round(isC() ? (f - 32) / 1.8 : f);
const fromUnit = (v) => Math.round(isC() ? v * 1.8 + 32 : v);
const tempText = (f) => toUnit(f) + tempUnit();
// A °F range as whole degrees in the chosen unit, never wider than the original.
const unitRange = (lo, hi) => (isC() ? [Math.ceil((lo - 32) / 1.8), Math.floor((hi - 32) / 1.8)] : [lo, hi]);
// Same shape the screens already use: numbers as text, switches as "on"/"off".
const AUTO = {
  heatTemp: "input_number.heatTemp", coolTemp: "input_number.coolTemp", edge: "input_number.edge", run: "input_number.run", lead: "input_number.lead",
  mild: "input_boolean.mild", mildLo: "input_number.mildLo", mildHi: "input_number.mildHi",
  hDef: "input_boolean.hDef", hRear: "input_boolean.hRear", hAcc: "input_boolean.hAcc", hDrv: "input_boolean.hDrv", hPas: "input_boolean.hPas",
  cDrv: "input_boolean.cDrv", cPas: "input_boolean.cPas", calOn: "input_boolean.calOn", skipped: "input_text.skipped"
};
const AUTO_RANGE = { heatTemp: [62, 82], coolTemp: [62, 82], edge: [-10, 10], run: [1, 30], lead: [10, 90], mildLo: [30, 85], mildHi: [30, 95] };
function localAuto() {
  const s = getSet(), o = {};
  Object.keys(AUTO).forEach((k) => { const v = s[k]; o[k] = typeof v === "boolean" ? (v ? "on" : "off") : String(v); });
  return o;
}
async function autoSet(k, v) {
  const id = AUTO[k]; if (!id) return;
  const s = getSet();
  if (id.indexOf("input_number.") === 0) {
    const n = parseFloat(v), r = AUTO_RANGE[k];
    if (!(n >= r[0] && n <= r[1])) return;
    s[k] = n;
  } else if (id.indexOf("input_boolean.") === 0) s[k] = v === "1" || v === true;
  else s[k] = String(v);
  putSet(s);
}
function autoView(a) {
  if (!a || a.heatTemp === undefined) return null;
  const o = {};
  Object.keys(AUTO).forEach((k) => { const id = AUTO[k]; o[k] = id.indexOf("input_number.") === 0 ? num(a[k]) : id.indexOf("input_text.") === 0 ? String(a[k] === undefined ? "" : a[k]) : a[k] === "on"; });
  return o;
}

// ---------- Formatting ----------
const num = (v) => { const n = parseFloat(v); return isNaN(n) ? null : n; };
function ago(iso, fallbackMs) {
  let t = iso ? Date.parse(iso) : NaN;
  if (isNaN(t)) t = fallbackMs;
  if (!t) return "unknown";
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return m + " min ago";
  const h = Math.floor(m / 60);
  if (h < 24) return h + " h " + (m % 60) + " m ago";
  return Math.floor(h / 24) + " d ago";
}
function hm(mins) {
  const m = num(mins);
  if (!m || m <= 0) return "";
  if (m >= 1440) return Math.floor(m / 1440) + "d " + Math.round((m % 1440) / 60) + "h";
  return Math.floor(m / 60) + "h " + (m % 60) + "m";
}
// The rate the car reports while charging, in kW, or null.
function chargeKw(d) { const kw = d.charging === "on" ? num(d.power) : null; return kw !== null && kw >= 0.5 ? kw : null; }
const kwText = (kw) => (kw >= 10 ? Math.round(kw) : Math.round(kw * 10) / 10) + " kW";
// The car's own estimate of the minutes left while charging, or null. It allows for charging slowing down.
function carMins(d) { const m = d.charging === "on" ? num(d.mins) : null; return m !== null && m > 0 ? m : null; }
// Charging faster than a home charger can. A 2022 Niro EV sends 0 as its rate, even at 41 kW, so the cable type decides, or the time left if there is none.
function fastNow(d) {
  if (d.charging !== "on") return false;
  const kw = chargeKw(d), m = carMins(d), soc = num(d.soc), lim = num(d.limit);
  if (Number(d.cable) === 1) return true; // the rate drops near the end of a fast charge
  if (kw !== null) return kw > FAST_KW;
  if (Number(d.cable) > 0) return false;
  return (m !== null && soc !== null && lim !== null && lim - soc >= 5 && (lim - soc) / 100 * packKwh() / (m / 60) > FAST_KW);
}
// The limit that applies now: the fast charger (DC) one on a fast charger, else the home (AC) one.
// Minutes to reach the home charger limit on a Level 1 outlet (about 1.2 kW into the battery, as in the app's other estimates).
// Null while charging, at the limit, or with no battery reading.
const L1_KW = 1.2;
function level1Mins(d) {
  const soc = num(d.soc), lim = num(d.limit) !== null ? num(d.limit) : 100;
  if (d.charging === "on" || soc === null || soc >= lim) return null;
  return Math.round((lim - soc) / 100 * packKwh() / L1_KW * 60);
}
function limitNow(d) { const dc = num(d.limitDc); return dc !== null && fastNow(d) ? dc : num(d.limit); }
// Charging level: 3 is known from the cable. 1 and 2 are told apart by the average power needed to reach the limit in the car's
// own time left (about 1.2 kW against 7). 0 when it can't be told, such as close to the limit, where rounding spoils the math.
function chargeLevel(d) {
  if (d.charging !== "on") return 0;
  if (fastNow(d)) return 3;
  const m = carMins(d), soc = num(d.soc), lim = limitNow(d);
  const kw = chargeKw(d) || (m !== null && soc !== null && lim !== null && lim - soc >= 5 ? (lim - soc) / 100 * packKwh() / (m / 60) : null);
  return kw === null ? 0 : kw > 2 ? 2 : 1;
}
const chargingText = (d) => "Charging" + (chargeLevel(d) ? " - Level " + chargeLevel(d) : "");
function calcMins(d) {
  if (d.plug !== "on") return 0;
  const soc = num(d.soc), lim = limitNow(d);
  if (soc === null || lim === null || soc >= lim) return 0;
  if (carMins(d) !== null) { const t = Date.parse(d.updated); return Math.max(0, carMins(d) - (t ? Math.max(0, Math.floor((Date.now() - t) / 60000)) : 0)); }
  const rate = chargeKw(d) || homeKw(getSet());
  return Math.max(5, Math.round(((lim - soc) / 100 * packKwh() / rate * 60) / 5) * 5);
}
// brief leaves out the level, for widgets.
function chargeText(d, brief) {
  if (d.charging === "on") {
    const t = timeLeft(d), kw = chargeKw(d);
    return (brief ? "Charging" : chargingText(d)) + (kw !== null && !brief ? " · " + kwText(kw) : "") + (t ? " · " + t : "");
  }
  if (d.plug === "on") return "Plugged in";
  return "Unplugged";
}
// Charging time left, like "35 min" or "1h 20m". Empty when not charging.
function timeLeft(d) { return d.charging === "on" ? hm(calcMins(d)).replace(/^0h (\d+)m$/, "$1 min") : ""; }
// What needs attention, most important first. Empty when all is well.
function problems(d) {
  const v = num(d.v12), o = d.open || [], out = [];
  if (d.tires === "on") out.push("Low tire");
  if (o.length) out.push(o.length === 1 ? o[0] + " open" : o.length + " open");
  if (v !== null && v < V12_AMBER) out.push("12V " + Math.round(v) + "%");
  return out;
}
const P = {
  bg1: "#0c0f12", bg2: "#181e26", text: "#eef2f6", dim: "#7e8997",
  green: "#5fd38d", amber: "#ffa046", red: "#ff5d5d", cyan: "#2bb8d6", yellow: "#ffd23f"
};
// Follow the iPhone's light or dark setting (widgets read it each time they draw).
let IS_LIGHT = false;
const THEME = config.runsInWidget ? themePref() : "auto";
if (THEME === "light") IS_LIGHT = true;
else if (THEME === "dark") IS_LIGHT = false;
else { try { IS_LIGHT = !Device.isUsingDarkAppearance(); } catch (e) { IS_LIGHT = false; } }
if (IS_LIGHT) {
  Object.assign(P, { bg1: "#f4f6f9", bg2: "#e2e7ee", text: "#14181d", dim: "#5f6a77",
    green: "#22a15a", amber: "#e07a10", red: "#d92d2d", cyan: "#1a8da8", yellow: "#c99a00" });
}
const FGH = IS_LIGHT ? "#14181d" : "#ffffff";
const col = (h, a) => (a === undefined ? new Color(h) : new Color(h, a));
// The color of the percent and its bar: teal while charging (when the reading d is given), else by level.
function socColor(soc, d) {
  if (soc === null) return col(P.dim);
  if (d && d.charging === "on") return col(P.cyan);
  if (soc <= 20) return col(P.red);
  if (soc <= 40) return col(P.amber);
  return col(P.green);
}
function v12Color(v) {
  if (v === null) return col(P.dim);
  if (v < V12_RED) return col(P.red);
  if (v < V12_AMBER) return col(P.amber);
  return col(P.text);
}
function doorsText(d) {
  if (!d.open || d.open.length === 0) return "All closed";
  return d.open.join(", ") + " open";
}
function tiresText(d) {
  return d.tires === "on" ? "Low pressure" : "OK";
}
// Climate that shows on in a report older than the longest run time has probably stopped since.
const CLIM_STALE_MIN = 30;
const climateOnNow = (d) => !!d.climate && ["off", "unknown", "unavailable"].indexOf(d.climate) === -1;
// True if this is a report from the car made after a command sent at time t (a minute allowed for clock differences).
const reportedSince = (d, t) => !d.offline && Date.parse(d.updated) > t - 60000;
const climateStale = (d) => climateOnNow(d) && Date.now() - Date.parse(d.updated) > CLIM_STALE_MIN * 60000;
function climateText(d) {
  if (d.climateSaid === false) return "Unknown";
  if (d.climate === "off" || !d.climate) return "Off";
  if (climateStale(d)) return "May be off by now";
  const t = num(d.ctemp);
  return "On" + (t !== null ? " · " + toUnit(t) + "°" : "");
}
function summary(d) {
  if (d.empty) return "No data: " + d.error;
  const soc = num(d.soc), rng = num(d.range), v = num(d.v12);
  return NAME + " " + (soc !== null ? soc + "%" : "?") + ", " + (rng !== null ? Math.round(rng) + " mi" : "? mi") +
    ". " + chargeText(d) + ". " + (d.lock === "locked" ? "Locked" : "Unlocked") + ". Doors: " + doorsText(d) +
    ". Tires: " + tiresText(d) + ". 12V: " + (v !== null ? v + "%" : "?") + ". Updated " + ago(d.updated, d.fetchedAt) + ".";
}

// ---------- Drawing ----------
// Segmented battery bar. A vertical tick marks the charge limit.
// Drawn at 2x; show it at dispW x dispH.
function barImage(pct, limit, color, dispW, dispH, segs, tickColor) {
  const W = dispW * 2, H = dispH * 2, n = segs || 20;
  const dc = new DrawContext();
  dc.size = new Size(W, H);
  dc.opaque = false;
  dc.respectScreenScale = true;
  const gap = Math.max(2, Math.round(H * 0.16));
  const segW = (W - gap * (n - 1)) / n;
  const y = H * 0.2, segH = H * 0.6;
  const p = Math.max(0, Math.min(1, pct || 0));
  const filled = p > 0 ? Math.max(1, Math.round(p * n)) : 0;
  for (let i = 0; i < n; i++) {
    const path = new Path();
    path.addRoundedRect(new Rect(i * (segW + gap), y, segW, segH), 3, 3);
    dc.addPath(path);
    dc.setFillColor(i < filled ? color : new Color(FGH, 0.14));
    dc.fillPath();
  }
  if (limit !== null && limit !== undefined && limit > 0 && limit < 100) {
    const x = Math.round(W * limit / 100);
    const t = new Path();
    t.move(new Point(x, 0));
    t.addLine(new Point(x, H));
    dc.addPath(t);
    dc.setLineWidth(Math.max(3, H * 0.11));
    dc.setStrokeColor(tickColor || Color.white());
    dc.strokePath();
  }
  return dc.getImage();
}

function background(w) {
  const g = new LinearGradient();
  g.colors = [col(P.bg1), col(P.bg2)];
  g.locations = [0, 1];
  w.backgroundGradient = g;
}

function symbol(name, size) {
  try {
    const sf = SFSymbol.named(name);
    if (!sf) return null;
    sf.applyFont(Font.systemFont(size));
    return sf.image;
  } catch (e) {
    return null;
  }
}

// The car in the chosen color (see sideImg).
function addCar(parent, width) {
  const img = sideImg();
  if (!img) return null;
  const im = parent.addImage(img);
  im.imageSize = new Size(width, Math.round(width / SIDE_ASPECT));
  return im;
}
const RAW_PARAM = String(args.widgetParameter || "").toLowerCase().trim();
const PARAM = RAW_PARAM.replace(/@[^@]*$/, "").trim(); // "classic @2" is the classic widget for car 2
const PARAM_CAR = (RAW_PARAM.match(/@([^@]*)$/) || [])[1];

function flagsText(d) {
  const v = num(d.v12);
  const parts = [d.lock === "locked" ? "Locked" : "Unlocked"];
  parts.push((d.open && d.open.length) ? d.open.length + " open" : "Closed");
  parts.push(d.tires === "on" ? "Tires low" : "Tires OK");
  parts.push("12V " + (v !== null ? Math.round(v) + "%" : "?"));
  return parts.join(" · ");
}
function flagsColor(d) {
  const v = num(d.v12);
  if (d.tires === "on" || (v !== null && v < V12_RED)) return col(P.red);
  if (d.lock !== "locked" || (d.open && d.open.length) || (v !== null && v < V12_AMBER)) return col(P.amber);
  return col(P.dim);
}

// Tapping a button in a widget opens this script with ?tab=..., which shows that screen. Nothing is sent until it is chosen there.
// Don't use ?action= for buttons: those run at once, for Shortcuts.
const TAB_APP = Script.name();
function tabUrl(tab) { return "scriptable:///run/" + encodeURIComponent(TAB_APP) + "?tab=" + tab + (multiCars() ? "&car=" + SLOT : ""); }
function actionUrl(action) {
  const base = URLScheme.forRunningScript();
  return base + (base.indexOf("?") === -1 ? "?" : "&") + "action=" + action;
}

function pill(parent, iconName, text, color, tab, pw) {
  const s = parent.addStack();
  s.layoutHorizontally();
  s.centerAlignContent();
  s.size = new Size(pw || 84, 24);
  s.cornerRadius = 12;
  s.backgroundColor = col(FGH, 0.09);
  s.borderColor = col(color, 0.55);
  s.borderWidth = 1;
  s.addSpacer();
  const img = symbol(iconName, 11);
  if (img) {
    const i = s.addImage(img);
    i.imageSize = new Size(11, 11);
    i.tintColor = col(color);
    s.addSpacer(4);
  }
  const t = s.addText(text);
  t.font = Font.semiboldSystemFont(11);
  t.textColor = col(P.text);
  t.lineLimit = 1;
  t.minimumScaleFactor = 0.7;
  s.addSpacer();
  s.url = tabUrl(tab);
  return s;
}

function chip(parent, caption, value, valueColor, cw, ch) {
  const s = parent.addStack();
  s.layoutVertically();
  s.size = new Size(cw || 62, ch || 34);
  s.cornerRadius = 9;
  s.backgroundColor = col(FGH, 0.07);
  s.setPadding(5, 7, 4, 5);
  const c = s.addText(caption);
  c.font = Font.mediumSystemFont(8);
  c.textColor = col(P.dim);
  const v = s.addText(value);
  v.font = Font.boldSystemFont(12);
  v.textColor = valueColor || col(P.text);
  v.lineLimit = 1;
  v.minimumScaleFactor = 0.6;
  return s;
}

function bigPercent(parent, soc, color, size) {
  const row = parent.addStack();
  row.layoutHorizontally();
  row.bottomAlignContent();
  const n = row.addText(soc !== null ? String(soc) : "--");
  n.font = Font.boldSystemFont(size);
  n.textColor = color;
  const u = row.addText("%");
  u.font = Font.boldSystemFont(size * 0.42);
  u.textColor = col(P.dim);
  return row;
}

function statusLine(d) {
  const lim = limitNow(d);
  let t = chargeText(d, true);
  if (lim !== null && (d.plug === "on" || d.charging === "on")) t += " to " + lim + "%";
  return t;
}
function statusColor(d) {
  return d.charging === "on" ? col(P.cyan) : col(P.dim);
}

// ---------- Widgets ----------
function emptyWidget(d, family) {
  const w = new ListWidget();
  if (family.indexOf("accessory") === 0) {
    const t = w.addText(NAME + ": open to set up");
    t.font = Font.systemFont(11);
    return w;
  }
  background(w);
  const t = w.addText(NAME);
  t.font = Font.boldSystemFont(16);
  t.textColor = col(P.text);
  w.addSpacer(4);
  const m = w.addText(d && d.error === "not configured" ? "Tap to open and sign in to Kia." : "No data yet. " + (d && d.error ? d.error : ""));
  m.font = Font.systemFont(12);
  m.textColor = col(P.dim);
  w.url = URLScheme.forRunningScript() + (multiCars() ? (URLScheme.forRunningScript().indexOf("?") === -1 ? "?" : "&") + "car=" + SLOT : "");
  return w;
}

function smallWidget(d) {
  const w = new ListWidget();
  background(w);
  w.setPadding(12, 13, 10, 13);
  const soc = num(d.soc), v = num(d.v12), lim = limitNow(d), rng = num(d.range);
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const nm = top.addText(NAME.toUpperCase());
  nm.font = Font.boldSystemFont(11);
  nm.textColor = col(P.dim);
  top.addSpacer();
  const li = symbol(d.lock === "locked" ? "lock.fill" : "lock.open.fill", 12);
  if (li) {
    const im = top.addImage(li);
    im.imageSize = new Size(12, 12);
    im.tintColor = d.lock === "locked" ? col(P.dim) : col(P.amber);
  }
  w.addSpacer(2);
  bigPercent(w, soc, socColor(soc, d), 42);
  const rg = w.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(14);
  rg.textColor = col(P.text);
  w.addSpacer(5);
  const bi = w.addImage(barImage(soc !== null ? soc / 100 : 0, lim, socColor(soc, d), 118, 14));
  bi.imageSize = new Size(118, 14);
  w.addSpacer(3);
  const st = w.addText(statusLine(d));
  st.font = Font.semiboldSystemFont(10);
  st.textColor = statusColor(d);
  st.lineLimit = 1;
  st.minimumScaleFactor = 0.7;
  const foot = w.addText("12V " + (v !== null ? Math.round(v) + "%" : "?") + " · " + (d.offline ? "offline" : ago(d.updated, d.fetchedAt)));
  foot.font = Font.systemFont(9);
  foot.textColor = (v !== null && v < V12_AMBER) ? v12Color(v) : col(P.dim);
  foot.lineLimit = 1;
  foot.minimumScaleFactor = 0.7;
  return w;
}

function mediumWidget(d) {
  const w = new ListWidget();
  background(w);
  w.setPadding(10, 14, 10, 14);
  const soc = num(d.soc), v = num(d.v12), lim = limitNow(d), rng = num(d.range);

  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const nm = top.addText(NAME.toUpperCase());
  nm.font = Font.boldSystemFont(11);
  nm.textColor = col(P.dim);
  top.addSpacer();
  const up = top.addText((d.offline ? "Offline · saved data · " : "") + ago(d.updated, d.fetchedAt));
  up.font = Font.systemFont(9);
  up.textColor = d.offline ? col(P.amber) : col(P.dim);
  w.addSpacer(3);

  const body = w.addStack();
  body.layoutHorizontally();
  const left = body.addStack();
  left.layoutVertically();
  const bp = bigPercent(left, soc, socColor(soc, d), 36);
  bp.addSpacer(6);
  const rg = bp.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(13);
  rg.textColor = col(P.text);
  const st = left.addText(statusLine(d));
  st.font = Font.semiboldSystemFont(10);
  st.textColor = statusColor(d);
  st.lineLimit = 1;
  st.minimumScaleFactor = 0.7;
  left.addSpacer(4);
  const bi = left.addImage(barImage(soc !== null ? soc / 100 : 0, lim, socColor(soc, d), 116, 14));
  bi.imageSize = new Size(116, 14);
  body.addSpacer();

  const right = body.addStack();
  right.layoutVertically();
  const r1 = right.addStack();
  r1.layoutHorizontally();
  chip(r1, "LOCK", d.lock === "locked" ? "Locked" : "Unlocked", d.lock === "locked" ? col(P.text) : col(P.amber));
  r1.addSpacer(5);
  chip(r1, "DOORS", (d.open && d.open.length) ? d.open.length + " open" : "Closed", (d.open && d.open.length) ? col(P.amber) : col(P.text));
  right.addSpacer(5);
  const r2 = right.addStack();
  r2.layoutHorizontally();
  chip(r2, "TIRES", d.tires === "on" ? "Low" : "OK", d.tires === "on" ? col(P.red) : col(P.text));
  r2.addSpacer(5);
  chip(r2, "12V", v !== null ? Math.round(v) + "%" : "?", v12Color(v));

  w.addSpacer(6);
  const acts = w.addStack();
  acts.layoutHorizontally();
  pill(acts, "bolt.fill", d.charging === "on" ? "Stop" : "Charge", P.cyan, "charge");
  acts.addSpacer();
  pill(acts, "thermometer.sun.fill", d.climate === "off" ? "Climate" : "Stop", P.amber, "pre");
  acts.addSpacer();
  pill(acts, d.lock === "locked" ? "lock.open.fill" : "lock.fill", d.lock === "locked" ? "Unlock" : "Lock", P.green, "lock");
  return w;
}

// Small widget with the car picture on top.
function smallCarWidget(d) {
  const w = new ListWidget();
  background(w);
  w.setPadding(8, 12, 8, 12);
  const soc = num(d.soc), lim = limitNow(d), rng = num(d.range);
  const row = w.addStack();
  row.layoutHorizontally();
  row.addSpacer();
  addCar(row, 112);
  row.addSpacer();
  w.addSpacer(2);
  const big = bigPercent(w, soc, socColor(soc, d), 30);
  big.addSpacer(6);
  const rg = big.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(13);
  rg.textColor = col(P.text);
  w.addSpacer(3);
  const bi = w.addImage(barImage(soc !== null ? soc / 100 : 0, lim, socColor(soc, d), 120, 12));
  bi.imageSize = new Size(120, 12);
  w.addSpacer(3);
  const st = w.addText(statusLine(d) + " · " + (d.lock === "locked" ? "Locked" : "Unlocked"));
  st.font = Font.semiboldSystemFont(10);
  st.textColor = d.lock === "locked" ? statusColor(d) : col(P.amber);
  st.lineLimit = 1;
  st.minimumScaleFactor = 0.7;
  return w;
}

// Medium widget with the car on the right, no status tiles. Buttons stay on the bottom row.
function mediumCarWidget(d) {
  const w = new ListWidget();
  background(w);
  w.setPadding(9, 14, 9, 14);
  const soc = num(d.soc), lim = limitNow(d), rng = num(d.range);
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const nm = top.addText(NAME.toUpperCase());
  nm.font = Font.boldSystemFont(11);
  nm.textColor = col(P.dim);
  top.addSpacer();
  const fl = top.addText(d.offline ? "Offline · saved data" : flagsText(d));
  fl.font = Font.mediumSystemFont(9);
  fl.textColor = d.offline ? col(P.amber) : flagsColor(d);
  fl.lineLimit = 1;
  fl.minimumScaleFactor = 0.7;
  w.addSpacer(2);
  const body = w.addStack();
  body.layoutHorizontally();
  body.centerAlignContent();
  const left = body.addStack();
  left.layoutVertically();
  const bp = bigPercent(left, soc, socColor(soc, d), 36);
  bp.addSpacer(6);
  const rg = bp.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(13);
  rg.textColor = col(P.text);
  const st = left.addText(statusLine(d) + " · " + ago(d.updated, d.fetchedAt));
  st.font = Font.semiboldSystemFont(10);
  st.textColor = statusColor(d);
  st.lineLimit = 1;
  st.minimumScaleFactor = 0.7;
  left.addSpacer(4);
  const bi = left.addImage(barImage(soc !== null ? soc / 100 : 0, lim, socColor(soc, d), 130, 14));
  bi.imageSize = new Size(130, 14);
  body.addSpacer();
  addCar(body, 142);
  w.addSpacer(6);
  const acts = w.addStack();
  acts.layoutHorizontally();
  pill(acts, "bolt.fill", d.charging === "on" ? "Stop" : "Charge", P.cyan, "charge");
  acts.addSpacer();
  pill(acts, "thermometer.sun.fill", d.climate === "off" ? "Climate" : "Stop", P.amber, "pre");
  acts.addSpacer();
  pill(acts, d.lock === "locked" ? "lock.open.fill" : "lock.fill", d.lock === "locked" ? "Unlock" : "Lock", P.green, "lock");
  return w;
}

// Large widget: car, charge, all status tiles, buttons.
function largeWidget(d) {
  const w = new ListWidget();
  background(w);
  w.setPadding(12, 14, 12, 14);
  const soc = num(d.soc), v = num(d.v12), lim = limitNow(d), rng = num(d.range);
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const nm = top.addText(NAME.toUpperCase());
  nm.font = Font.boldSystemFont(11);
  nm.textColor = col(P.dim);
  top.addSpacer();
  const up = top.addText((d.offline ? "Offline · saved data · " : "") + ago(d.updated, d.fetchedAt));
  up.font = Font.systemFont(9);
  up.textColor = d.offline ? col(P.amber) : col(P.dim);
  w.addSpacer(6);

  const hero = w.addStack();
  hero.layoutHorizontally();
  hero.centerAlignContent();
  addCar(hero, 180);
  hero.addSpacer();
  const rt = hero.addStack();
  rt.layoutVertically();
  bigPercent(rt, soc, socColor(soc, d), 44);
  const rg = rt.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(15);
  rg.textColor = col(P.text);
  const st = rt.addText(statusLine(d));
  st.font = Font.semiboldSystemFont(10);
  st.textColor = statusColor(d);
  st.lineLimit = 2;
  w.addSpacer(8);
  const bi = w.addImage(barImage(soc !== null ? soc / 100 : 0, lim, socColor(soc, d), 301, 16));
  bi.imageSize = new Size(301, 16);
  w.addSpacer(8);

  const cw = 96, chh = 38;
  const r1 = w.addStack();
  r1.layoutHorizontally();
  chip(r1, "LOCK", d.lock === "locked" ? "Locked" : "Unlocked", d.lock === "locked" ? col(P.text) : col(P.amber), cw, chh);
  r1.addSpacer();
  chip(r1, "DOORS", (d.open && d.open.length) ? d.open.join(", ") : "All closed", (d.open && d.open.length) ? col(P.amber) : col(P.text), cw, chh);
  r1.addSpacer();
  chip(r1, "TIRES", d.tires === "on" ? "Low pressure" : "OK", d.tires === "on" ? col(P.red) : col(P.text), cw, chh);
  w.addSpacer(6);
  const r2 = w.addStack();
  r2.layoutHorizontally();
  chip(r2, "12V BATTERY", v !== null ? Math.round(v) + "%" : "?", v12Color(v), cw, chh);
  r2.addSpacer();
  chip(r2, "CLIMATE", climateText(d), col(P.text), cw, chh);
  r2.addSpacer();
  chip(r2, "CABLE", d.charging === "on" ? "Charging" : d.plug === "on" ? "Plugged in" : "Unplugged", d.charging === "on" ? col(P.cyan) : col(P.text), cw, chh);
  w.addSpacer(8);

  const acts = w.addStack();
  acts.layoutHorizontally();
  pill(acts, "bolt.fill", d.charging === "on" ? "Stop" : "Charge", P.cyan, "charge", 92);
  acts.addSpacer();
  pill(acts, "thermometer.sun.fill", d.climate === "off" ? "Climate" : "Stop", P.amber, "pre", 92);
  acts.addSpacer();
  pill(acts, d.lock === "locked" ? "lock.open.fill" : "lock.fill", d.lock === "locked" ? "Unlock" : "Lock", P.green, "lock", 92);
  w.addSpacer(6);
  const od = num(d.odo);
  const ft = w.addText("Odometer " + (od !== null ? Math.round(od).toLocaleString() + " mi" : "?") + " · Fault codes " + d.dtc);
  ft.font = Font.systemFont(9);
  ft.textColor = col(P.dim);
  return w;
}

// The size and ring of Apple's own battery circles, so it matches the ones next to it. No background disc, as those have none.
function circularWidget(d) {
  const w = new ListWidget(), D = 58 * RING_BOX / 200; // the ring itself is 58 points wide
  w.setPadding(0, 0, 0, 0);
  const v = w.addStack();
  v.layoutVertically();
  v.addSpacer();
  const h = v.addStack();
  h.layoutHorizontally();
  h.addSpacer();
  const img = h.addImage(circularImage(num(d.soc), limitNow(d), d.charging === "on"));
  img.imageSize = new Size(D, D);
  img.centerAlignImage();
  h.addSpacer();
  v.addSpacer();
  return w;
}

// Lock Screen circle: battery ring around the car's silhouette. While charging, a bolt sits in a gap at the top of the ring.
// Everything is placed on a 200 x 200 grid. The picture is a little larger, because the bolt sticks out at the top.
const RING_BOX = 228;
// The bolt, and the two ends of the ring next to it, from the inner edge to the outer edge.
const RING_BOLT = [81.5,13.9,109.5,-13.0,101.9,6.0,118.5,6.0,89.5,35.0,97.6,13.9];
const RING_RIGHT = [138.5,29.9,131.9,26.6,125.7,24.2,119.2,22.3,112.1,20.9,123.5,9.4,124.2,7.8,124.5,6.0,124.2,4.3,123.5,2.8,129.7,4.5,136.0,6.7,142.2,9.3,148.2,12.4];
const RING_LEFT = [61.5,29.9,68.1,26.6,74.3,24.2,81.4,22.2,88.5,20.8,88.9,19.9,80.9,19.9,78.7,19.2,77.3,18.1,76.5,17.2,76.0,16.2,75.5,14.4,75.8,12.1,77.0,10.0,86.4,0.9,77.6,2.5,68.7,5.0,60.1,8.3,51.8,12.4];
function circularImage(soc, lim, chg) {
  const lw = 20, r = 90, off = (RING_BOX - 200) / 2, dc = new DrawContext(); // the ring is a tenth of the width, like Apple's
  dc.size = new Size(RING_BOX, RING_BOX);
  dc.opaque = false;
  dc.respectScreenScale = true;
  const at = (p, rad) => { const a = -Math.PI / 2 + 2 * Math.PI * p; return [100 + rad * Math.cos(a), 100 + rad * Math.sin(a)]; };
  const arc = (a, b, rad) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 180)), out = []; for (let i = 0; i <= n; i++) out.push(at(a + (b - a) * i / n, rad)); return out; };
  // The end cap: a half circle around the middle of the ring at p. dir is 1 at the end and -1 at the start.
  const cap = (p, dir) => { const m = at(p, r), a0 = -Math.PI / 2 + 2 * Math.PI * p, out = []; for (let i = 1; i < 16; i++) { const a = a0 + Math.PI * i / 16 + (dir > 0 ? 0 : Math.PI); out.push([m[0] + lw / 2 * Math.cos(a), m[1] + lw / 2 * Math.sin(a)]); } return out; };
  const pairs = (f) => f.reduce((o, v, i) => { if (i % 2) o[o.length - 1].push(v); else o.push([v]); return o; }, []);
  const fill = (pts, color) => { const path = new Path(); pts.concat([pts[0]]).forEach((q, i) => { const pt = new Point(q[0] + off, q[1] + off); if (i) path.addLine(pt); else path.move(pt); }); dc.addPath(path); dc.setFillColor(color); dc.fillPath(); };
  const E = 0.08, outer = r + lw / 2, inner = r - lw / 2;
  // From the start to p. With the bolt, the ring starts and ends at the gap around it.
  const part = (p, color) => {
    const start = chg ? pairs(RING_RIGHT) : cap(0, -1), whole = chg && p > 1 - E;
    if (chg) p = Math.max(p, E + 0.01);
    if (!chg && p >= 1) { fill(arc(0, 1, outer).concat(arc(1, 0, inner)), color); return; }
    fill(start.concat(arc(chg ? E : 0, whole ? 1 - E : p, outer), whole ? pairs(RING_LEFT).reverse() : cap(p, 1), arc(whole ? 1 - E : p, chg ? E : 0, inner)), color);
  };
  const p = Math.max(0, Math.min(1, soc !== null ? soc / 100 : 0));
  part(1, new Color("#ffffff", 0.3));
  if (p > 0.005) part(p, Color.white());
  if (lim !== null && lim < 100 && lim / 100 > p + 0.02 && !(chg && lim / 100 > 1 - E)) { // the charge limit, until the battery reaches it
    const h = 0.0053;
    fill(arc(lim / 100 - h, lim / 100 + h, outer).concat(arc(lim / 100 + h, lim / 100 - h, inner)), Color.white());
  }
  // Placed by its visual weight, not its edges: the front of the car is lower than the back.
  logoCar(dc, off + 36.6, off + 64.7, 130);
  if (chg) fill(pairs(RING_BOLT), Color.white());
  return dc.getImage();
}
// The silhouette of the car in the logo: outlines in 1/50 units on a 60.86 x 30.56 grid. The windows and wheels run the other way, so they are cut out.
const LOGO_BODY = [[22,1185,22,1148,23,1143,27,1114,23,1101,19,1081,15,1059,12,1037,9,1014,6,990,4,966,3,942,1,917,0,892,0,867,0,842,1,817,2,792,3,766,5,741,7,716,9,692,12,667,16,644,20,620,24,597,28,575,34,551,40,533,44,522,48,514,55,498,60,489,69,475,79,461,93,443,127,404,141,387,275,213,281,206,288,199,296,191,303,184,316,173,332,160,340,155,355,145,373,136,397,123,423,111,449,100,484,86,518,74,536,68,571,57,605,48,623,43,657,35,692,28,726,23,760,18,795,13,829,10,881,7,920,5,996,3,1035,2,1113,0,1191,0,1268,1,1307,1,1383,3,1457,6,1493,8,1564,12,1633,17,1698,23,1759,30,1804,37,1831,42,1857,48,1882,54,1895,57,1919,64,1941,71,1953,75,1974,84,1985,88,2005,98,2016,104,2034,114,2099,155,2154,191,2224,237,2292,283,2372,339,2433,382,2452,396,2459,400,2465,403,2472,405,2487,409,2497,410,2530,415,2564,419,2597,425,2628,431,2645,435,2675,442,2706,451,2735,460,2750,465,2777,475,2792,482,2818,494,2832,501,2856,514,2871,525,2881,533,2888,539,2896,548,2906,560,2912,569,2917,579,2922,589,2926,597,2933,617,2939,636,2952,680,2957,697,2963,711,2970,725,2973,731,2981,742,2988,753,2996,765,3003,779,3009,792,3015,806,3020,819,3024,833,3028,847,3031,862,3034,877,3036,892,3038,908,3040,924,3042,960,3043,978,3043,1017,3042,1059,3040,1130,3040,1136,3038,1144,3035,1157,3032,1164,3029,1172,3023,1181,3016,1192,3008,1200,2998,1208,2991,1212,2984,1216,2975,1221,2968,1224,2960,1226,2945,1230,2928,1233,2921,1263,2919,1267,2909,1294,2907,1299,2894,1324,2892,1328,2877,1352,2874,1355,2856,1377,2852,1380,2832,1399,2829,1402,2807,1418,2802,1420,2779,1433,2774,1435,2750,1445,2744,1446,2719,1452,2714,1453,2688,1455,2682,1456,2657,1454,2651,1454,2626,1449,2620,1448,2596,1439,2591,1437,2567,1426,2562,1423,2540,1409,2536,1406,2515,1388,2512,1385,2493,1364,2490,1360,2474,1338,2471,1334,2457,1309,2455,1305,2444,1278,2443,1274,2435,1247,1623,1262,1622,1270,1612,1310,1600,1345,1584,1381,1581,1385,1563,1414,1560,1418,1540,1444,1536,1448,1513,1471,1509,1474,1481,1494,1452,1510,1446,1512,1416,1522,1384,1527,1377,1528,1345,1527,1314,1522,1307,1520,1277,1509,1248,1493,1243,1490,1218,1471,1214,1467,1191,1444,1188,1440,1167,1414,1165,1410,1147,1380,1145,1376,1128,1339,1116,1301,1108,1264,1102,1222,1102,1218,483,1189,480,1224,480,1229,473,1265,471,1269,461,1303,459,1308,444,1339,442,1344,424,1372,421,1376,400,1401,396,1406,370,1428,342,1446,336,1449,306,1461,275,1467,267,1468,236,1468,201,1461,170,1449,164,1446,139,1431,134,1427,108,1404,85,1378,82,1373,64,1345,62,1340,47,1309,45,1304,34,1270,33,1266,26,1230,25,1226,22,1189],[275,428,274,432,273,435,273,437,274,440,275,442,277,444,279,446,281,448,284,448,286,449,1097,469,1100,469,1102,468,1106,466,1108,464,1109,462,1110,460,1111,457,1111,453,1110,451,1056,313,1041,280,1030,259,1019,239,1013,230,1001,212,995,203,988,195,982,188,975,181,968,174,960,168,953,162,945,157,937,153,929,148,920,145,911,142,902,139,892,138,881,137,860,136,838,135,814,136,790,137,763,139,736,142,693,148,663,154,633,160,603,167,587,170,556,179,541,183,526,189,511,195,497,201,483,208,469,216,456,224,443,232,431,241,419,251,407,261,395,272,384,283,372,295,361,308,350,321,339,335,328,349,318,364,296,395],[1123,134,1121,134,1118,135,1116,137,1114,139,1113,141,1112,143,1111,146,1111,148,1111,151,1113,155,1130,181,1147,209,1158,228,1175,258,1185,278,1201,308,1220,349,1239,391,1246,401,1252,410,1258,417,1264,424,1269,427,1276,432,1281,435,1288,438,1297,441,1307,443,1317,444,1327,445,1339,446,2267,435,2271,435,2274,433,2276,431,2278,429,2280,426,2280,422,2279,418,2278,414,2275,411,2232,380,2203,358,2141,315,2077,272,2045,251,2012,230,1979,209,1945,189,1895,159,1892,158,1865,153,1838,149,1811,145,1755,138,1727,135,1667,130,1637,128,1574,125,1509,123,1476,123,1408,123,1374,123,1304,125,1269,126,1197,130],[362,1172,361,1157,360,1146,358,1135,356,1124,353,1113,349,1103,344,1090,339,1081,334,1072,329,1064,321,1054,314,1048,306,1040,298,1035,291,1031,284,1027,273,1024,265,1022,258,1022,250,1022,242,1023,234,1025,224,1028,216,1032,209,1037,200,1044,193,1050,187,1057,179,1067,174,1075,169,1084,163,1097,160,1103,157,1113,154,1124,152,1131,149,1149,148,1168,148,1187,149,1202,152,1221,154,1228,157,1238,160,1248,163,1255,167,1265,170,1271,177,1282,181,1287,187,1295,195,1304,200,1308,207,1313,212,1317,219,1321,226,1324,231,1326,242,1329,247,1329,255,1330,263,1329,268,1329,278,1326,284,1324,291,1321,298,1317,303,1313,310,1308,314,1304,319,1300,325,1292,331,1285,334,1279,339,1271,343,1265,348,1252,353,1238,356,1228,358,1221,361,1202,362,1183],[1496,1187,1495,1168,1492,1150,1490,1137,1486,1124,1482,1112,1478,1099,1470,1084,1464,1073,1458,1063,1448,1051,1441,1042,1433,1035,1427,1030,1421,1026,1412,1021,1406,1018,1400,1015,1391,1012,1382,1010,1375,1009,1369,1008,1359,1009,1350,1010,1343,1011,1337,1013,1328,1016,1318,1021,1310,1026,1304,1030,1298,1035,1290,1042,1283,1051,1273,1063,1267,1073,1259,1088,1253,1099,1247,1116,1244,1128,1241,1137,1239,1150,1237,1159,1235,1178,1235,1196,1235,1205,1236,1219,1237,1228,1239,1241,1240,1250,1244,1263,1247,1276,1250,1284,1255,1296,1259,1304,1262,1311,1269,1322,1278,1335,1283,1341,1290,1349,1298,1357,1304,1361,1310,1365,1318,1371,1324,1374,1331,1377,1337,1379,1343,1381,1350,1382,1359,1383,1369,1383,1375,1383,1382,1382,1388,1381,1394,1379,1403,1375,1412,1371,1418,1367,1424,1363,1433,1357,1443,1347,1448,1341,1456,1332,1464,1318,1468,1311,1474,1300,1478,1292,1482,1280,1487,1263,1490,1250,1492,1241,1494,1228,1495,1219,1496,1200]];
function logoCar(dc, x, y, w) {
  const k = w / 60.86 / 50, path = new Path();
  LOGO_BODY.forEach((q) => { for (let i = 0; i <= q.length; i += 2) { const pt = new Point(x + q[i % q.length] * k, y + q[i % q.length + 1] * k); if (i) path.addLine(pt); else path.move(pt); } });
  dc.addPath(path);
  dc.setFillColor(Color.white());
  dc.fillPath();
}

function rectangularWidget(d) {
  const w = new ListWidget(), W = 136;
  w.addAccessoryWidgetBackground = true;
  w.setPadding(4, 8, 4, 8);
  const soc = num(d.soc), rng = num(d.range), left = timeLeft(d);
  const line = (parent, text, font) => { const t = parent.addText(text); t.font = font; t.lineLimit = 1; t.minimumScaleFactor = 0.7; return t; };
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  top.size = new Size(W, 20);
  line(top, (soc !== null ? soc : "--") + "%", Font.boldSystemFont(17));
  top.addSpacer();
  line(top, (rng !== null ? Math.round(rng) : "--") + " mi", Font.semiboldSystemFont(14));
  const bi = w.addImage(barImage(soc !== null ? soc / 100 : 0, limitNow(d), Color.white(), W, 9, 16));
  bi.imageSize = new Size(W, 9);
  w.addSpacer(1);
  line(w, (d.lock === "locked" ? "Locked" : "Unlocked") + " · " + (d.charging === "on" ? "Charging" + (left ? " " + left : "") : chargeText(d)), Font.mediumSystemFont(11));
  const bad = problems(d);
  if (bad.length) line(w, bad.join(" · "), Font.semiboldSystemFont(11));
  return w;
}

function inlineWidget(d) {
  const w = new ListWidget();
  const soc = num(d.soc), rng = num(d.range);
  const left = timeLeft(d);
  w.addText(NAME + " " + (soc !== null ? soc + "%" : "--") + " · " + (left ? left + " left" : rng !== null ? Math.round(rng) + " mi" : "-- mi"));
  return w;
}

// ---------- Widgets in the same look as the app: side-view car, pills on it, battery bar, buttons ----------
let KEY_CARCOLOR = "niro_car_color";
const CAR_COLORS = [["white", "Snow White Pearl", "#f1f2f7"], ["black", "Aurora Black Pearl", "#2a2d33"], ["graphite", "Graphite Gray", "#6a6f77"], ["steel", "Steel Gray", "#9aa1aa"], ["blue", "Gravity Blue", "#3f7ac4"], ["red", "Runway Red", "#d33a46"]];
// The 2023 and later colors. The keys are the same where the paint is close, so a saved choice carries over.
const CAR_COLORS_2023 = [["white", "Snow White Pearl", "#f1f2f7"], ["black", "Aurora Black Pearl", "#2a2d33"], ["graphite", "Interstellar Gray", "#6a6f77"], ["steel", "Steel Gray", "#9aa1aa"], ["blue", "Mineral Blue", "#3f7ac4"], ["red", "Runway Red", "#d33a46"], ["green", "Cityscape Green", "#6a7b6e"]];
// EV3, EV6 and EV9 come in white only here.
const carColors = (model) => (model === "2023" ? CAR_COLORS_2023 : model === "2019" ? CAR_COLORS : [["white", "White", "#f1f2f7"]]);
// Pictures that are downloaded. A model without one gets the plain drawing.
const DOWNLOADED = ["2023", "ev3", "ev6", "ev9"];
// The saved color, or white if this model doesn't come in it. The saved choice itself stays, for switching back.
function carColorId(model) {
  const v = kcGet(KEY_CARCOLOR);
  return carColors(model || carModelId()).some((c) => c[0] === v) ? v : "white";
}
function carColorName() { const id = carColorId(); return carColors(carModelId()).find((c) => c[0] === id)[1]; }
// The 2019 to 2022 pictures are in this script. The 2023 ones are downloaded once, when chosen, and kept in a file on this iPhone.
const CAR_MODELS = [["2019", "2019 to 2022"], ["2023", "2023 and later"]];
const carModelId = () => (!isNiro() ? savedModel().id : getSet()["carModel" + SX] === "2023" ? "2023" : "2019");
const carModelName = () => (isNiro() ? CAR_MODELS.find((m) => m[0] === carModelId())[1] : carInfo().name);
// A simple SUV seen from the side, facing right. Not any particular car.
function plainCar(hex) {
  const W = 760, H = 371, dc = new DrawContext();
  dc.size = new Size(W, H);
  dc.opaque = false;
  dc.respectScreenScale = false;
  const shape = (pts, color) => { const p = new Path(); p.move(new Point(pts[0][0], pts[0][1])); pts.slice(1).forEach((q) => p.addLine(new Point(q[0], q[1]))); p.addLine(new Point(pts[0][0], pts[0][1])); dc.addPath(p); dc.setFillColor(new Color(color)); dc.fillPath(); };
  shape([[40, 285], [34, 215], [55, 160], [110, 92], [165, 74], [430, 70], [500, 92], [580, 165], [690, 188], [728, 215], [732, 285], [700, 300], [70, 300]], hex);
  shape([[135, 162], [175, 100], [300, 96], [300, 162]], "#1d232c");
  shape([[318, 162], [318, 96], [430, 96], [478, 112], [540, 165]], "#1d232c");
  const wheel = (x) => [[78, "#14161a"], [46, "#9aa1aa"], [16, "#3a3f47"]].forEach(([r, c]) => { dc.setFillColor(new Color(c)); dc.fillEllipse(new Rect(x - r, 285 - r, 2 * r, 2 * r)); });
  wheel(185);
  wheel(590);
  return dc.getImage();
}
function carFile(color, model) { const fm = FileManager.local(); return fm.joinPath(fm.documentsDirectory(), "niro_car_" + (model || carModelId()) + "_" + color + ".png"); }
function savedCar(color, model) { try { const fm = FileManager.local(), f = carFile(color, model); return fm.fileExists(f) ? fm.readImage(f) : null; } catch (e) { return null; } }
async function getCar(color, model) {
  const id = model || carModelId();
  if (savedCar(color, id)) return;
  const r = new Request(CAR_PICTURES + id + "/" + color + ".png"); r.timeoutInterval = 60;
  const data = await r.load(), img = r.response && r.response.statusCode === 200 ? Image.fromData(data) : null;
  if (!img || Math.abs(img.size.width / img.size.height - SIDE_ASPECT) > 0.05) throw new Error("The car picture could not be downloaded. Nothing was changed. Try again later.");
  FileManager.local().write(carFile(color, id), data);
}
let sideCache = null, sideCacheId = "";
// Widgets never download. If the 2023 picture is missing, the built-in one is shown.
function sideImg() {
  const id = carModelId() + carColorId();
  if (!sideCache || sideCacheId !== id) {
    try { const m = carModelId(); sideCache = (DOWNLOADED.indexOf(m) !== -1 && savedCar(carColorId(), m)) || (m === "2019" || m === "2023" ? Image.fromData(Data.fromBase64String(CAR_B64S[carColorId("2019")])) : plainCar("#f1f2f7")); sideCacheId = id; } catch (e) { sideCache = null; }
  }
  return sideCache;
}
const SIDE_ASPECT = 760 / 371;

// Draws the car card as one picture: battery %, side-view car, plug and cable, status pills with leader lines.
// o: fs = pill font size, ph = pill height, soc = battery % font size, side = car on the left and pills in a column on the right,
// carOnly = just the car, bare = no pills.
function stageImage(d, W, H, o) {
  o = o || {};
  const k = 2, dc = new DrawContext();
  dc.size = new Size(W * k, H * k);
  dc.opaque = false;
  dc.respectScreenScale = true;
  const soc = num(d.soc), rng = num(d.range), v = num(d.v12);
  const plug = d.plug === "on", chg = d.charging === "on", locked = d.lock === "locked";
  const fs = o.fs || 10, ph = o.ph || 20, ss = o.soc || 34;
  const R = (x, y, w, h) => new Rect(x * k, y * k, w * k, h * k);
  const Pt = (x, y) => new Point(x * k, y * k);
  let cw, ch, cx, cy;
  if (o.side) {
    cw = Math.min(W * 0.6, (H - 3) * SIDE_ASPECT); ch = cw / SIDE_ASPECT; cx = W - cw - 2; cy = H - ch - 1;
  } else {
    const topPad = o.bare ? ss * 0.55 : ph + 6, botPad = o.bare ? 3 : ph + 6, availH = H - topPad - botPad;
    cw = Math.min(W * (o.bare ? (W >= 200 ? 0.84 : 0.92) : 0.94), availH * SIDE_ASPECT); ch = cw / SIDE_ASPECT;
    if (o.bare) { cx = W - cw - 2; cy = H - ch - (W >= 200 ? 12 : 1); }
    else if (W >= 300) { cw = Math.min(cw, 232); ch = cw / SIDE_ASPECT; cx = o.pills === false ? (W - cw) / 2 : W - cw - 6; cy = H - 12 - ch; }
    else { cx = (W - cw) / 2; cy = topPad + (availH - ch) / 2; }
  }
  if (chg && !o.summaryOnly) {
    for (let i = 0; i < 4; i++) {
      dc.setFillColor(col(P.cyan, 0.11));
      dc.fillEllipse(R(cx + cw * (0.02 + i * 0.035), cy + ch * (0.86 + i * 0.012), cw * (0.98 - i * 0.07), ch * (0.22 - i * 0.035)));
    }
  }
  if (IS_LIGHT) { dc.setFillColor(new Color("#000000", 0.10)); dc.fillEllipse(R(cx + cw * 0.06, cy + ch * 0.86, cw * 0.88, ch * 0.14)); }
  const img = o.summaryOnly ? null : sideImg();
  if (img) dc.drawImageInRect(img, R(cx, cy, cw, ch));
  if (o.carOnly) return dc.getImage();
  let fixW = 0;
  const sc = Math.min(1, ph / 20);
  const tw = (t) => Math.max(fixW, t.length * fs * 0.68 + 16);
  const drawPill = (x, y, text, color, fade) => {
    text = String(text).toUpperCase();
    const f = fade || 1, w = tw(text), p = new Path();
    p.addRoundedRect(R(x, y, w, ph), ph / 2 * k, ph / 2 * k);
    dc.addPath(p); dc.setFillColor(col(color, 0.18 * f)); dc.fillPath();
    dc.addPath(p); dc.setStrokeColor(col(color, 0.85 * f)); dc.setLineWidth(1.2 * Math.max(sc, 0.7) * k); dc.strokePath();
    dc.setFont(Font.boldSystemFont(fs * k)); dc.setTextColor(col(color, f)); dc.setTextAlignedCenter();
    dc.drawTextInRect(text, R(x, y + (ph - fs * 1.2) / 2 + fs * 0.11, w, ph));
    return w;
  };
  const dash = (x1, y1, x2, y2, color, fade) => {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / (6 * sc)));
    for (let i = 0; i < n; i += 2) {
      const a = i / n, b = Math.min(1, (i + 1) / n), l = new Path();
      l.move(Pt(x1 + (x2 - x1) * a, y1 + (y2 - y1) * a)); l.addLine(Pt(x1 + (x2 - x1) * b, y1 + (y2 - y1) * b));
      dc.addPath(l); dc.setStrokeColor(col(color, 0.7 * (fade || 1))); dc.setLineWidth(1.3 * sc * k); dc.strokePath();
    }
  };
  const dot = (x, y, color, fade) => {
    dc.setFillColor(new Color(IS_LIGHT ? "#f5f7fa" : "#12161c", 0.85)); dc.fillEllipse(R(x - 4 * sc, y - 4 * sc, 8 * sc, 8 * sc));
    dc.setStrokeColor(col(color, fade || 1)); dc.setLineWidth(2 * sc * k); dc.strokeEllipse(R(x - 4 * sc, y - 4 * sc, 8 * sc, 8 * sc));
  };
  // Battery %
  const swap = !!o.title && !o.bare && !o.side;
  const sTxt0 = soc !== null ? String(soc) : "--";
  const sx = swap ? W - 2 - (sTxt0.length * ss * 0.6 + 28) : 2, sy = o.side ? 2 : (o.bare ? 0 : -5);
  dc.setTextAlignedLeft && dc.setTextAlignedLeft();
  dc.setFont(Font.boldSystemFont(ss * k)); dc.setTextColor(socColor(soc, d));
  const sTxt = soc !== null ? String(soc) : "--";
  dc.drawTextInRect(sTxt, R(sx, sy, ss * 2.2, ss * 1.2));
  dc.setFont(Font.boldSystemFont(ss * 0.42 * k)); dc.setTextColor(col(P.dim));
  dc.drawTextInRect("%", R(sx + sTxt.length * ss * 0.6 + (o.bare ? 4 : 7), sy + ss * 0.5, ss, ss));
  dc.setFont(Font.mediumSystemFont((o.rs || fs + 1) * k)); dc.setTextColor(col(P.dim));
  const short = o.side || W < 200;
  const rt = (rng !== null ? Math.round(rng) + (short || (o.bare && chg && d.eta) ? " mi" : " mi range") : "") + (chg && d.eta && (o.side || o.bare) ? (rng !== null ? " · " : "") + d.eta + " left" : "");
  if (o.side && !o.bare) dc.drawTextInRect(rt, R(sx + sTxt.length * ss * 0.6 + ss * 0.5 + 12, sy + ss * 0.42, 60, fs * 2));
  else if (swap) { /* range is drawn under the name */ }
  else if (W >= 200) dc.drawTextInRect(rt, R(sx + 1, sy + ss * 1.08, W * 0.5, fs * 2));
  if (o.odo && o.bare && W >= 200 && num(d.odo) !== null) {
    dc.setFont(Font.mediumSystemFont(fs * k)); dc.setTextColor(col(P.dim, 0.85));
    dc.drawTextInRect(Math.round(num(d.odo)).toLocaleString() + " mi total", R(sx + 1, sy + ss * 1.08 + fs + 5, W * 0.5, fs * 2));
  }
  if (o.bare) {
    if (o.v12) {
      const t12 = "12V " + (v !== null ? Math.round(v) + "%" : "?");
      const c12 = v === null ? P.dim : v < V12_RED ? P.red : v < V12_AMBER ? P.amber : P.dim;
      drawPill(W - tw(t12) - 2, 2, t12, c12);
    }
    return dc.getImage();
  }
  if (o.title && !o.bare && !o.side) {
    // Car name and status line sit inside the image, level with the battery number.
    dc.setTextAlignedLeft && dc.setTextAlignedLeft();
    dc.setFont(Font.boldSystemFont(24 * k)); dc.setTextColor(col(P.text));
    dc.drawTextInRect(o.title, R(2, 2, W * 0.6, 30));
    dc.setFont(Font.mediumSystemFont((o.rs || fs + 1) * k)); dc.setTextColor(col(P.dim));
    dc.drawTextInRect(rt, R(2, 32, sx - 6, 18));
    if (o.leaf) {
      // After the range: a small leaf with its vein, then the efficiency.
      const lx = 14 + rt.length * (o.rs || fs + 1) * 0.54;
      const lp = new Path(), pt = (x, y) => new Point((lx + x) * k, (34 + y) * k);
      lp.move(pt(0, 12)); lp.addQuadCurve(pt(13, 0), pt(-1, 0)); lp.addQuadCurve(pt(0, 12), pt(14, 13)); lp.closeSubpath();
      dc.addPath(lp); dc.setFillColor(col(P.green)); dc.fillPath();
      const vn = new Path(); vn.move(pt(-1, 14)); vn.addLine(pt(8, 5));
      dc.addPath(vn); dc.setLineWidth(1.2 * k); dc.setStrokeColor(col(P.green)); dc.strokePath();
      dc.setTextColor(col(P.green)); dc.drawTextInRect(o.leaf, R(lx + 17, 32, 90, 18));
    }
    dc.setTextAlignedCenter && dc.setTextAlignedCenter();
  }
  // Pills
  const lockC = locked ? P.green : P.red;
  const lt = locked ? "Locked" : "Unlocked";
  const st = chg ? chargingText(d) : plug ? "Plugged in" : "Unplugged";
  const stC = plug ? P.cyan : P.dim;
  const doorX = cx + cw * 0.28, doorY = cy + ch * 0.56;
  if (o.side) {
    const colX = W * 0.64, y1 = sy + ss * 1.1 + 2;
    const w1 = drawPill(colX, y1, lt, lockC);
    dash(colX, y1 + ph / 2, doorX, doorY, lockC); dot(doorX, doorY, lockC);
    drawPill(colX, y1 + ph + 4, chg ? "Charging " + String(d.eta || "").replace(/ /g, "") : st, stC);
  } else {
    const t12 = "12V " + (v !== null ? Math.round(v) + "%" : "?");
    fixW = tw("Trunk closed");
    const op = d.open || [];
    const doors = op.filter((x) => !/hood|trunk/i.test(x));
    const tr = d.tire || {}, tireBad = d.tires === "on";
    const P_ = (fx, fy) => [cx + cw * fx, cy + ch * fy];
    const c12 = v === null ? P.dim : v < V12_RED ? P.red : v < V12_AMBER ? P.amber : P.dim;
    const m23 = carModelId() === "2023", other = !isNiro();
    const tp = tr.fl ? (m23 ? [0.42, 0.79] : [0.45, 0.765]) : tr.fr ? [0.90, 0.88] : tr.rr ? [0.30, 0.90] : [tireBad ? 0.10 : 0.45, tireBad ? (m23 ? 0.67 : 0.77) : 0.765];
    const dn = doors[0] || "", dp = doors.length && !/left/i.test(dn) ? [0.52, 0.20] : [0.21, 0.47];
    const hb = op.indexOf("Hood") !== -1, trb = op.indexOf("Trunk") !== -1;
    // Where the lines point for the other models: on their photos. "Left" is the far side.
    const far = /left/i.test(dn) && doors.length, id = carModelId();
    const spots = {
      ev3: { hood: [0.80, 0.37], v12: [0.73, 0.35], trunk: [0.09, 0.27], lock: [0.24, 0.40], door: far ? [0.73, 0.22] : [0.30, 0.45], tire: tr.fr ? [0.45, 0.75] : tr.rr ? [0.11, 0.58] : tr.fl ? [0.80, 0.83] : [0.45, 0.75], plug: [0.40, 0.45] },
      ev9: { hood: [0.79, 0.34], v12: [0.71, 0.32], trunk: [0.09, 0.30], lock: [0.24, 0.42], door: far ? [0.76, 0.22] : [0.30, 0.47], tire: tr.fr ? [0.43, 0.78] : tr.rr ? [0.09, 0.66] : tr.fl ? [0.83, 0.83] : [0.43, 0.78], plug: [0.07, 0.48] },
      ev6: { hood: [0.79, 0.46], v12: [0.72, 0.45], trunk: [0.10, 0.31], lock: [0.26, 0.38], door: far ? [0.73, 0.28] : [0.32, 0.45], tire: tr.fr ? [0.47, 0.80] : tr.rr ? [0.09, 0.62] : tr.fl ? [0.86, 0.76] : [0.47, 0.80], plug: [0.08, 0.40] }
    };
    const at = other && spots[id];
    // One left-aligned column under the battery %. Each dashed line runs straight out of its pill, then turns 45 degrees to its target.
    // The order was chosen so that no two lines cross.
    const col_ = [
      { t: hb ? "Hood open" : "Hood closed", c: hb ? P.red : P.dim, bad: hb, f: other ? at.hood : [0.72, 0.26] },
      { t: t12, c: c12, bad: c12 !== P.dim, f: other ? at.v12 : [0.62, 0.30] },
      { t: trb ? "Trunk open" : "Trunk closed", c: trb ? P.red : P.dim, bad: trb, f: other ? at.trunk : [0.03, 0.30] },
      { t: doors.length ? (doors.length === 1 ? "Door open" : doors.length + " doors open") : "Doors closed", c: doors.length ? P.red : P.dim, bad: doors.length > 0, f: other ? at.door : dp },
      { t: lt, c: lockC, bad: true, f: other ? at.lock : [0.30, 0.40] },
      { t: tireBad ? "Low tire" : "Tires OK", c: tireBad ? P.red : P.dim, bad: tireBad, f: other ? at.tire : tp },
      { t: st, c: plug ? P.cyan : P.dim, bad: plug, f: other ? at.plug : m23 ? [0.81, 0.51] : [0.92, 0.51] }
    ];
    if (chg && timeLeft(d)) col_.push({ t: timeLeft(d) + " left", c: P.cyan, bad: true, f: null }); // on its own line, to stay clear of the car
    if (swap && o.pills) col_.forEach((it, i) => {
      const y0 = (swap ? 58 : 78) + i * (ph + 4), ym = y0 + ph / 2, w = tw(it.t), x0 = 2 + w;
      const shown = it.bad, fd = shown ? 1 : QUIET; // nothing to report: barely there
      if (shown && it.f) { // the time left has no spot on the car to point to
        const [tx, ty] = P_(it.f[0], it.f[1]), ex = Math.max(x0 + 2, tx - Math.abs(ty - ym));
        dash(x0, ym, ex, ym, it.c, fd);
        if (Math.abs(ty - ym) > 0.5) dash(ex, ym, tx, ty, it.c, fd);
        dot(tx, ty, it.c, fd);
      }
      drawPill(2, y0, it.t, it.c, fd);
    });
  }
  return dc.getImage();
}

// Solid battery bar like the app: grey track, fill in the color of the percent, limit tick and label.
function solidBar(d, W, sym, note) {
  const soc = num(d.soc), lim = limitNow(d);
  const k = 2, bh = 6, hasL = !!(lim && lim < 100), yo = sym && hasL ? 12 : 0, H = yo + bh + (note ? 18 : hasL ? 13 : 2); // a note needs room for letters that hang down
  const dc = new DrawContext();
  dc.size = new Size(W * k, H * k);
  dc.opaque = false;
  dc.respectScreenScale = true;
  const R = (x, y, w, h) => new Rect(x * k, y * k, w * k, h * k);
  const t = new Path();
  t.addRoundedRect(R(0, yo, W, bh), bh / 2 * k, bh / 2 * k);
  dc.addPath(t); dc.setFillColor(new Color(FGH, 0.14)); dc.fillPath();
  const fw = Math.max(0, Math.min(100, soc === null ? 0 : soc)) / 100 * W;
  if (fw > 0) {
    const f = new Path();
    f.addRoundedRect(R(0, yo, Math.max(fw, bh), bh), bh / 2 * k, bh / 2 * k);
    dc.addPath(f);
    dc.setFillColor(socColor(soc, d)); // the same color as the percent number
    dc.fillPath();
  }
  if (lim && lim < 100) {
    const x = W * lim / 100, l = new Path();
    l.move(new Point(x * k, (yo - 1) * k)); l.addLine(new Point(x * k, (yo + bh + 2) * k));
    dc.addPath(l); dc.setLineWidth(2 * k); dc.setStrokeColor(col(FGH)); dc.strokePath();
    const txt = "Limit " + lim + "%", lx = Math.max(2, Math.min(W - 56, x - 28));
    dc.setFont(Font.boldSystemFont(9 * k)); dc.setTextColor(col(FGH)); dc.setTextAlignedCenter();
    dc.drawTextInRect(txt, R(lx, yo + bh + 4, 56, 12));
  }
  if (note) {
    const rx = lim && lim < 100 ? Math.max(2, Math.min(W - 56, W * lim / 100 - 28)) - 6 : W;
    dc.setFont(Font.systemFont(9 * k)); dc.setTextColor(col(P.dim)); dc.setTextAlignedLeft && dc.setTextAlignedLeft();
    dc.drawTextInRect(note, R(0, yo + bh + 4, rx, 12));
  }
  return { img: dc.getImage(), h: H };
}
function addSolidBar(w, d, W, sym) {
  const b = solidBar(d, W, sym);
  centered(w, b.img, W, b.h);
}
// Problems (or the odometer when there are none), last-updated time and a refresh button. The button opens the script, which re-reads Kia's saved data (it does not wake the car).
function updateRow(w, d, W) {
  const o = w.addStack();
  o.layoutHorizontally();
  o.addSpacer();
  const r = o.addStack();
  r.layoutHorizontally();
  r.centerAlignContent();
  r.size = new Size(W, 16);
  const bad = problems(d);
  if (bad.length || num(d.odo) !== null) {
    const od = r.addText(bad.length ? bad.join(" · ") : Math.round(num(d.odo)).toLocaleString() + " mi total");
    od.font = bad.length ? Font.semiboldSystemFont(10) : Font.systemFont(10);
    od.textColor = bad.length ? flagsColor(d) : col(P.dim);
    od.lineLimit = 1;
    od.minimumScaleFactor = 0.7;
  }
  r.addSpacer();
  const t = r.addText((d.offline ? "Offline · " : "Updated ") + ago(d.updated, d.fetchedAt));
  t.font = Font.systemFont(10);
  t.textColor = d.offline ? col(P.amber) : col(P.dim);
  r.addSpacer(7);
  const b = r.addStack();
  b.layoutHorizontally();
  b.centerAlignContent();
  b.size = new Size(24, 16);
  b.cornerRadius = 8;
  b.borderColor = col(P.cyan, 0.85);
  b.borderWidth = 1.2;
  b.addSpacer();
  const img = symbol("arrow.clockwise", 10);
  if (img) { const im = b.addImage(img); im.imageSize = new Size(10, 10); im.tintColor = col(P.cyan); }
  b.addSpacer();
  b.url = actionUrl("refresh") + (multiCars() ? "&car=" + SLOT : "");
  o.addSpacer();
}
function stageHeader(w, d, family) {
  const top = w.addStack();
  top.layoutHorizontally();
  top.centerAlignContent();
  const nm = top.addText(NAME.toUpperCase());
  nm.font = Font.boldSystemFont(10);
  nm.textColor = col(P.dim);
}
function centered(w, img, iw, ih) {
  const r = w.addStack();
  r.layoutHorizontally();
  r.addSpacer();
  const im = r.addImage(img);
  im.imageSize = new Size(iw, ih);
  r.addSpacer();
}
// Status icons: bolt = charging, flame or snowflake = climate, padlock = lock. Tapping one opens the app to confirm that action.
function statusIcon(parent, name, color, action, h, pw, filled) {
  const s = parent.addStack();
  s.layoutHorizontally();
  s.centerAlignContent();
  s.size = new Size(pw, h);
  s.cornerRadius = h / 2;
  s.backgroundColor = filled ? col(color) : col(color, 0.0);
  s.borderColor = col(color, filled ? 1 : 0.8);
  s.borderWidth = 1.5;
  s.addSpacer();
  const sz = Math.round(h * 0.52);
  const img = symbol(name, sz);
  if (img) {
    const im = s.addImage(img);
    im.imageSize = new Size(sz, sz);
    im.tintColor = filled ? col(P.bg1) : col(color);
  }
  s.addSpacer();
  s.url = tabUrl(action);
  return s;
}
function iconRow(w, d, h, W) {
  const chg = d.charging === "on", plug = d.plug === "on";
  const climOn = !!d.climate && ["off", "unknown", "unavailable"].indexOf(d.climate) === -1;
  const cool = climLook(d).kind === "cool"; // from the last start, because Kia doesn't say whether it is heating or cooling
  const locked = d.lock === "locked", anyOpen = !!(d.open && d.open.length);
  const bad = !locked || anyOpen;
  const gap = h <= 28 ? 4 : 8, pw = Math.floor((W - 3 * gap) / 4);
  const cal = d.cal || { on: false, n: 0 };
  const o = w.addStack();
  o.layoutHorizontally();
  o.addSpacer();
  const r = o.addStack();
  r.layoutHorizontally();
  r.centerAlignContent();
  r.size = new Size(W, h);
  // Outlined normally; filled when active (charging, climate running). The lock is always filled, green when locked and red otherwise, like the app.
  statusIcon(r, "bolt.fill", chg || plug ? P.cyan : P.dim, "charge", h, pw, chg);
  r.addSpacer(gap);
  statusIcon(r, cool ? "snowflake" : "flame.fill", climOn ? climLook(d).color : P.dim, "pre", h, pw, climOn && !climateStale(d));
  r.addSpacer(gap);
  statusIcon(r, locked ? "lock.fill" : "lock.open.fill", bad ? P.red : P.green, "lock", h, pw, true);
  r.addSpacer(gap);
  statusIcon(r, "calendar", cal.on ? P.yellow : P.dim, "sched", h, pw, cal.on && cal.n > 0);
  o.addSpacer();
}
function smallStageWidget(d) {
  const w = new ListWidget(), soc = num(d.soc), rng = num(d.range);
  background(w);
  w.setPadding(8, 8, 8, 8);
  const o = w.addStack();
  o.layoutHorizontally();
  o.addSpacer();
  const top = o.addStack();
  top.layoutHorizontally();
  top.bottomAlignContent();
  top.size = new Size(122, 32);
  bigPercent(top, soc, socColor(soc, d), 28);
  top.addSpacer();
  const rg = top.addText(rng !== null ? Math.round(rng) + " mi" : "-- mi");
  rg.font = Font.semiboldSystemFont(14);
  rg.textColor = col(P.text);
  rg.lineLimit = 1;
  rg.minimumScaleFactor = 0.7;
  o.addSpacer();
  centered(w, stageImage(d, 122, 58, { soc: 1, bare: true, carOnly: true }), 122, 58);
  w.addSpacer(6);
  iconRow(w, d, 28, 126);
  return w;
}
function mediumStageWidget(d) {
  d.eta = timeLeft(d);
  const w = new ListWidget();
  background(w);
  w.setPadding(10, 14, 10, 14);
  centered(w, stageImage(d, 292, 60, { fs: 11, soc: 40, side: true, bare: true }), 292, 60);
  updateRow(w, d, 292);
  w.addSpacer(2);
  addSolidBar(w, d, 292, true);
  w.addSpacer(4);
  iconRow(w, d, 24, 292);
  return w;
}
function largeStageWidget(d) {
  d.eta = timeLeft(d);
  const w = new ListWidget();
  background(w);
  w.setPadding(10, 14, 12, 14);
  stageHeader(w, d);
  w.addSpacer(4);
  centered(w, stageImage(d, 300, 206, { fs: 12, ph: 22, soc: 52, bare: true, v12: true }), 300, 206);
  updateRow(w, d, 300);
  w.addSpacer(6);
  const soc = num(d.soc), lim = limitNow(d);
  addSolidBar(w, d, 300);
  w.addSpacer(10);
  iconRow(w, d, 40, 300);
  return w;
}

// ---------- Lock Screen looks, chosen with the widget's Parameter: charge, climate, lock or calendar ----------
// Each shows one thing and opens its screen when tapped. Nothing is sent from the widget.
const LOCK_LOOKS = { charge: "charge", climate: "pre", lock: "lock", calendar: "sched" };
function lockLook(d, look) {
  const at = (t) => (isNaN(t) ? "" : clock(new Date(t)).replace(/ ([AP])M$/, (m, x) => x.toLowerCase())); // "9:05a"
  const seen = Date.parse(d.updated), when = isNaN(seen) ? "" : clock(new Date(seen));
  // A time of day alone would look current for a report from an earlier day.
  const old = !isNaN(seen) && new Date(seen).toDateString() !== new Date().toDateString();
  const asOf = isNaN(seen) ? "time ?" : old ? (new Date(seen).getMonth() + 1) + "/" + new Date(seen).getDate() : at(seen);
  const asOfLong = isNaN(seen) ? "Report time unknown" : "As of " + (old ? asOf : when);
  // Only a recent report is worded as what is happening now.
  const live = !d.offline && Date.now() - seen < CLIM_STALE_MIN * 60000;
  const soc = num(d.soc), lim = limitNow(d);
  if (look === "charge") {
    const on = d.charging === "on", left = live ? timeLeft(d) : "", pct = soc !== null ? soc + "%" : "--";
    const state = on ? (live ? "Charging" : "Was charging") : d.plug === "on" ? (live ? "Plugged in" : "Was plugged in") : live ? "Unplugged" : "Was unplugged";
    return { icon: on && live ? "bolt.fill" : d.plug === "on" ? "powerplug.fill" : "bolt", word: pct, small: on && left ? left : asOf,
      title: state + (on && left ? " · " + left + " left" : ""),
      sub: pct + (lim !== null ? " · limit " + lim + "%" : "") + " · " + asOfLong.replace(/^As/, "as").replace(/^Report/, "report"),
      line: pct + " " + state.toLowerCase() + (on && left ? ", " + left : " · " + asOf) };
  }
  if (look === "climate") {
    const said = d.climateSaid !== false && !!d.climate && d.climate !== "unknown" && d.climate !== "unavailable";
    const on = said && climateOnNow(d), stale = on && (climateStale(d) || isNaN(seen)), t = num(d.ctemp);
    const word = !said ? "?" : stale ? "OLD" : on ? (t !== null ? toUnit(t) + "°" : "ON") : "OFF";
    const title = !said ? "Climate unknown" : stale ? "May be off by now" : on ? "Climate on" + (t !== null ? " · " + toUnit(t) + "°" : "") : "Climate off";
    return { icon: on && climLook(d).kind === "cool" ? "snowflake" : "flame" + (on && !stale ? ".fill" : ""), word: word, small: asOf,
      title: title, sub: asOfLong,
      line: (!said ? "climate unknown" : stale ? "climate may be off" : on ? "climate on" : "climate off") + " · " + asOf };
  }
  if (look === "lock") {
    const open = d.open || [], locked = d.lock === "locked", bad = !locked || open.length > 0;
    const title = (locked ? "Locked" : "Unlocked") + (open.length ? " · " + (open.length === 1 ? open[0] + " open" : open.length + " open") : "");
    return { icon: bad ? "lock.open.fill" : "lock.fill", word: !locked ? "UNLKD" : open.length ? open.length + " OPEN" : "LOCKED", small: asOf,
      title: title, sub: asOfLong,
      line: (locked ? (open.length ? "locked, door open" : "locked") : "unlocked") + " · " + asOf };
  }
  // Calendar. No event names or places: anyone can read a Lock Screen.
  const cal = d.cal || {};
  if (!cal.on) return { icon: "calendar", word: "OFF", small: "", title: "Calendar climate off", sub: "Turn it on in Schedules", line: "calendar climate off" };
  if (cal.err) return { icon: "calendar", word: "?", small: "", title: "Calendar not read", sub: "Open the app to check access", line: "calendar not read" };
  if (!cal.next) return { icon: "calendar", word: "NONE", small: "", title: "No event to warm for", sub: "Next 24 hours", line: "no climate events" };
  const start = cal.next.start ? at(cal.next.start) : "", ev = clock(new Date(cal.next.when));
  return { icon: "calendar", word: start || at(cal.next.when), small: start ? "start" : "event",
    title: start ? "Climate from " + clock(new Date(cal.next.start)) : "Event at " + ev, sub: start ? "Event at " + ev : "Calendar climate on",
    line: start ? "climate from " + clock(new Date(cal.next.start)) : "event " + ev };
}
// "lock icon" and "climate icon": the circle with only a symbol. It has no room for the report's age, so a report
// more than a day old, or with no time, shows a question mark rather than a state.
const ICON_MAX_AGE_MIN = 24 * 60;
function plainIcon(d, look) {
  const seen = Date.parse(d.updated);
  if (isNaN(seen) || Date.now() - seen > ICON_MAX_AGE_MIN * 60000) return "questionmark";
  if (look === "lock") return d.lock === "locked" && !(d.open || []).length ? "lock.fill" : "lock.open.fill";
  if (d.climateSaid === false || !d.climate || d.climate === "unknown" || d.climate === "unavailable") return "questionmark";
  if (!climateOnNow(d)) return "flame"; // outline: off
  if (climateStale(d)) return "questionmark";
  return climLook(d).kind === "cool" ? "snowflake" : "flame.fill";
}
function lockLookWidget(d, family, look, iconOnly) {
  const w = new ListWidget(), v = lockLook(d, look);
  if (family === "accessoryInline") { w.addText(NAME + " " + v.line); return w; }
  w.addAccessoryWidgetBackground = true;
  if (iconOnly && family === "accessoryCircular") {
    w.setPadding(0, 0, 0, 0);
    const name = plainIcon(d, look), img = symbol(name, 30);
    // Climate off is also dimmed, because an outline and a filled flame look alike at this size.
    if (img) {
      const v = w.addStack();
      v.layoutVertically();
      v.addSpacer();
      const h = v.addStack();
      h.addSpacer();
      const im = h.addImage(img);
      im.imageSize = new Size(30, 30);
      im.tintColor = Color.white();
      if (name === "flame") im.imageOpacity = 0.45;
      h.addSpacer();
      v.addSpacer();
      return w;
    }
  }
  const centered = (parent) => { const r = parent.addStack(); r.addSpacer(); return r; };
  const text = (parent, str, font) => { const t = parent.addText(str); t.font = font; t.lineLimit = 1; t.minimumScaleFactor = 0.6; return t; };
  const icon = (parent, size) => { const img = symbol(v.icon, size); if (!img) return; const im = parent.addImage(img); im.imageSize = new Size(size, size); im.tintColor = Color.white(); };
  if (family === "accessoryCircular") {
    w.setPadding(2, 2, 2, 2);
    const a = centered(w); icon(a, 17); a.addSpacer();
    const b = centered(w); text(b, v.word, Font.boldSystemFont(13)); b.addSpacer();
    if (v.small) { const c = centered(w); text(c, v.small, Font.mediumSystemFont(9)); c.addSpacer(); }
    return w;
  }
  w.setPadding(4, 8, 4, 8);
  const top = w.addStack();
  top.centerAlignContent();
  icon(top, 16);
  top.addSpacer(6);
  text(top, v.title, Font.boldSystemFont(14));
  top.addSpacer();
  w.addSpacer(3);
  text(w, v.sub, Font.mediumSystemFont(11));
  return w;
}

function buildWidget(d, family, style) {
  let w;
  const want = style !== undefined ? style : PARAM;
  const bare = String(want || "").match(/^(lock|climate) ?icon$/);
  const name = bare ? bare[1] : want;
  const look = family.indexOf("accessory") === 0 && LOCK_LOOKS.hasOwnProperty(name) ? name : "";
  const car = (style !== undefined ? style : PARAM) === "car";
  const classic = (style !== undefined ? style : PARAM) === "classic";
  if (d.empty) w = emptyWidget(d, family);
  else if (look) w = lockLookWidget(d, family, look, !!bare);
  else if (family === "accessoryCircular") w = circularWidget(d);
  else if (family === "accessoryRectangular") w = rectangularWidget(d);
  else if (family === "accessoryInline") w = inlineWidget(d);
  else if (family === "small") w = classic ? smallWidget(d) : car ? smallCarWidget(d) : smallStageWidget(d);
  else if (family === "large" || family === "extraLarge") w = classic ? largeWidget(d) : largeStageWidget(d);
  else w = classic ? mediumWidget(d) : car ? mediumCarWidget(d) : mediumStageWidget(d);
  w.url = look && !d.empty ? tabUrl(LOCK_LOOKS[look]) : URLScheme.forRunningScript() + (multiCars() ? (URLScheme.forRunningScript().indexOf("?") === -1 ? "?" : "&") + "car=" + SLOT : "");
  w.refreshAfterDate = new Date(Date.now() + REFRESH_MIN * 60000);
  return w;
}

const COMMANDS = {
  chargeStart: { label: "Start charging", warn: "This wakes the car and uses a little 12V battery." },
  chargeStop: { label: "Stop charging", warn: "This wakes the car and uses a little 12V battery." },
  climateOff: { label: "Stop climate", warn: "This wakes the car. If the stop isn't confirmed, the app also asks the car for fresh data, which uses a little 12V battery." },
  lock: { label: "Lock the car", warn: "This wakes the car." },
  unlock: { label: "Unlock the car", warn: "This wakes the car and leaves it unlocked.", destructive: true }
};

// ---------- Car picture (transparent PNG, embedded) ----------
// The logo at the top of More (images/niro-direct-logo.png without its tagline, smaller).
const LOGO_B64 = "iVBORw0KGgoAAAANSUhEUgAAAtAAAADMCAYAAABa3JRVAACuWklEQVR42ux9d5gkVfn1ufdWdZ48O3l3ZnNgyVkEBEkSVAygSFRR9GfOqEhSMWEGFEEEFPhUDIAgOUqGJS2wO7sTdift5NCp0r3fH7equ2emu7onz0IdnnlqmaqprtRV554673lJQ8MyzCEEPHjw4MGDBw8ePHiYf5C5WrHiEWYPHjx48ODBgwcPb0GIuSLUyhxtoAcPHjx48ODBgwcPi5FQz5hIK7O0IR48ePDgwYMHDx48vC2ItDLDD/bgwYMHDx48ePDg4W1FpKlHnj148ODBgwcPHjx4RHruCLRHnj148ODBgwcPHjy8rUm0Mhcr9eDBgwcPHjx48OBhNyXReS0ddAor8+DBgwcPHjx48ODh7UKkp02gPfLswYMHDx48ePDgwSPRUyDQHjx48ODBgwcPHjx4KJBAe+qzBw8ePHjw4MGDh7crxFQJtEeePXjw4MGDBw8ePHgkukAC7ZFnDx48ePDgwYMHDx5ycGPPA+3BgwcPHjx48ODBwxRA8zFsDx48ePDgwYMHDx7e5hBuBNqDBw8ePHjw4MGDBw8uoLmYtQcPHjx48ODBgwcPHiZzZU+B9uDBgwcPHjx48OBhCqATGbUHDx48ePDgwYMHDx6yQmQSaA8ePHjw4MGDBw8ePBQAj0B78ODBgwcPHjx48OARaA8ePHjw4MGDBw8e5gYKdhf/MyHyBwQgAIS92cKzb8/xgZfHO/O4CwCCe4fGgwcPHjx48PB2hFAWNXGjNmkWAjBNCEMDLAvgHGAKQClAKQghEJLl2SRvFqdzsc75nGIGf8u5TZg5YJry34wBigqi+uS/HTLtDWQ8ePDgwYMHD28TLD4CTYgkxqYJEU9AWBaIooKWVUCp2QBW0wBW0wBaXQcaLgb8QZBAEERVbRLnMejZYdCASCYgknEILQk+2AeruwPWrg5YPR3guzogRqMAISCBIKCo8u+4p0x78ODBgwcPHjwCPT+gFACB0BKAroGWlEFZvzfUjQdCWbEWSuMq0PIqqXwqiq2OSuVTcGEL1QLEUawJSf3/xGm++ZlTyemnvo6Fnp9aDsi/TI51pQY0hEi1mQvAMsFjY7C62mE2vw7j5WdgvL4JfKAXoAQkGLaX9VRpDx48ePDgwcNbE6ShYdnCshyboIlEHDANKMvXwHfYcfAfdixYw3IQfwCwLAhDgzAMECEgYPtwHZKHCfppBil0SFymnpz5+4l/n0mYcy6bb36Ozyp0G8fNL2C9zr+nug8QYrwB3u0znW0FAMZAfX4IVQVMC7ynA/qrz0J/9jEYLz8FER0DCUXkQMeyvG+ZBw8ePHjw4MEj0LMGxiC0JKDrUNZsROCED8F/2LEgpRWAlpTzHEJHaZrkjbMnZCHQ2XYU7tWS+ebPxroK3cb53Iep/M04wu/8EAKoPtBAEMIyYW57Hcn//h3aE/dBjI2ARIrk33rWDg8ePHjw4MGDR6BnAEoBLiBiI2D1yxE6/Xz4Dj8eJBiBSMQAw5DLZCjMmKjYztd0IT97NqYTiW/GlAgxWQmfzjTDrkECIUBVYbU1I3779dAe/o/8rGDIU6M9ePDgwYMHDx6BnhaYApGIgygMgRNOQ/BDHwetqIKIjUmCNZE4e9itIAQH4QIkEIRQVRjPPIr4LVfB3LoZJFIMQHjeaA8ePHjw4MGDR6ALJ88MYnQEbNkKRD77Xaj7vgMiHpXeZsbSJAyTrQXZjBtuuROzOd9t2fnahunOx0JtK+cQEKDhIohEHLGbf4PknX8BUf2AqnqWDg8ePHjw4MGDR6DdP0UWCvKxUQSOOAHhT30LpKwSIjoKMApC6IJ2c5mSD3ixnshp7EPKwjGXsEyAKaChCLRH70Hs2ivAx0Y8S4cHDx48ePDgwSPQruQZgIiNIvjh8xE6+4uyIYquy7iztwG59QDAskBLymBuex1jP/oqrK4d0tJhmd6x8eDBgwcPHjzsVqBzTp6FgEjGEfr41xA67yvpIkE38pzhkZ0Wec7nsZ1ND+5cfdZ87sN87Atj4MMDYE2rUHTZ76Cs2gARHZEdJT148ODBgwcPHjwCjbTyrCUQvuA7CH74k+Cjw+PmpQjZxOlEwjbVab6/n8r65/Oz5mK9C3Xcsv0dUyCiUbCKahRdfBWUtXvZJJp530QPHjx48ODBw24DVlxccsncUHMKERtD6NwvI/j+c8BHBkCY7DZYKMSUlvawewzZKISug4TD8B1wOIxNT4EP7JINc7x0Dg8ePHjw4MHD7kBn5oaWM4ixEQQ+cB4CH/w4+MggCGUQgqSIcdapTaDEBBI9af6E5aY8v8DPF1NctqD587wPBS071/sy4fdgTEYZli1B5FtXgpZXAVoy3SzHgwcPHjx48OBhEWP2FWjGIMZG4TvoCIQ/f7Fs0Q2kkjhcVUaXltPj5udaT6Hzp/D50152pts4n/sw1/uSdZ0U0JKgVbVgS1dAe/y/IMTLAPfgwYMHDx48vN0INKEQmgZWU4/IN38GqH6ZsuApix6ygVIgGQdbsQ6EURjPPgoSCHpWDg8ePHjw4MHD4qYws7o2IUAoQeiCb4NWVEPoGa/lsxSYiRy/nzS/kGK+uZoWuKxYiG2baRFkjvnzui+UQYwOw//+c+B7x7EQ0TGAekWFHjx48ODBg4e3A4FmDCI2Ct+xp0Ld7zBwO6JMuJA4kodcTWr0sdgI6BT2ZTEOAESO+fO6L4RACAFhWQie8VmQomLAND0rhwcPHjx48ODhLU6gCYHQNdDapQicei5EPAZQBiLEuEYo05mSLJnQ8zkVC/jZszF1m0cWwzYKkbZyNK1G4L1nQiRj0iPtwYMHDx48ePDw1iXQFEgm4D/5DNCqetlpMJOAZtgCpjMVM/z7mUyxgJ89K8cuz7zFsq2gDDwehf+E08CWrYLQkp4K7cGDBw8ePHh4ixJoQiD0JGjDCvgOPwEiluFhXUjv8jx7oBftdHc6zqYBUlwK/3GnAnrSU6E9ePDgwYMHD29VAk0BXYP/mPeDllZCmIbkRcjkn9PMGZ7qcnMwfzFsw0zmuy7D+eLaF0Ih4jGo7zwBrGG5LEL1VGgPHjx48ODBw1uKQBMCGDpoVR3Udx4PkYwDlEy2EGCCVSDf/+ea5ltuDuZPeVsX2Xy3400W274AEKYOWr4E6pEnyuYqngrtwYMHDx48eHhrEWgKoSWg7HUw6JJq2/tM8lsIdrd0i93dwrE77QOhEFoS6gFHgERKAMuC19DdgwcPHjx48PDWIdBCAEyBetCRABfTJzoujTNEgctNd/0zWu9cr2uO90HM1XGZyXptTz1bugLKmo0Qmnyr4cGDBw8ePHjwsPsTaEIhdA2soQnKur0hkonxrZunUoQ328tN9e/c5s/2Z82kyG468+fquMzlermAUH1QDjgc4NzzQXvw4MGDBw8e3ioEmgCGBrZqI0hRKWAZ2YmRl8Lh2U+mOiUE0HUoa/cGCRfZNg4PHjx48ODBg4fdnUDbUFZvtLOabf6TZZlszT2y/b7Q+dNpJjLV+Qu1rQuxD4tyXwwNpKYetKYBMHTPxuHBgwcPHjx4WDRQpv2XlgkSKQFdvQega6mWzLNOom1byHwT0IUk/AuxD4tuX7gFEioCW7Ee1vY3QPxBAJ4S7cGDBw8ePHhYeExPgSYEsEzQ8krQimqZ/Wz7VKeiE5JZmk/maP2zsS4yS/PnYx8W1b7YLb5Z02rvW+rBgwcPHjx4eGsQaGGaIOXVQCA4zqM6ldwGUch8u9mH29+Lmax/Nrd1Btu4GPZhce0LAUwTpKoeUNS5Szfx4MGDBw8ePHiYIqZn4SBEvmJfUg34/BBaAgR0bkhOZrKHh1nFDIIH52f7uAVaUQUSCALcy4P24MGDBw8ePCwOTE+BtvksrajOHVE2WyTKI89zhkVNngHpsw8XpRuqeHF2Hjx48ODBg4fdlkA7BCwUASBARJroTpxm+91UpmSGfz+j6YR/YyG3ZZrT3XGbU9vOOaD6QHw+7y2EBw8ePHjw4GHRQJnRX/sDucllRirHTEnsgpK4LOkibxkSnblvi2lK5MEWdqdLKCoE5yDOjEUOQgjIFNRy7uLzX6zbXcg2U1rY+FwIkfdNU6HrmmsUsq2L/bpMn2My6aWOs3/Z7iEePHjw4GGWCDTxB2w+I7I9aWbribXQT8y37tlfrPsmUixNFhCqvrRhe5GfDkIIDMOAYRgFk1G/3z8lwj1X222aJnRdL2hbfD6fK6kVQiAejxdESH0+HxRFcSVrhaxrPo4RpRSKooIxCkophBDg3FqUXyVKaepccs5hmmbqh3MOzvm4Y06p3CfGGBhjUFUVjLGM/eQeofbgwYOH2SDQoEw2uwNAnA5yE6cOUbPVTpJtmRzzc/1/rvUUOr/Qz0eGCj0r61qIfcg4/lP9rNnal6muN81GZJQdCMXuojybpomqqipUVFTCssyCyGhbWxusBey2SAhgWRZKSkpQU1MDznnO7ZaniKCzswPxeByMsXGkihACzjn8fj9Wr14NzkVO67oQAowx9PT0YHh4OCeJZoxh3bp1YIwt4FhTQNd1xONxDA4OYmxsDKZpQlEUhEJhqKoCy7IWnGASQsAYA+ccyWQSyWQSQggEg0GUl5ejvLwcNTW1qKpagmAwhHA4BEVhME0LsVgcg4MD6O3tRW9vLwYGBjA6OgrDMKAoCoLBIFRVBYAFvV49ePDgYfcn0EL2uyMCEESSaIdMj5umlkWqKUq2ZSfOzxQjSZaWz7n+Pt/8Qj8/87NFxrqnu66F2AfnGLrtw1zvy1TXmxKbM1tc7gaglCIWi+HHP/4xzjjjo4jH41CU3F8xSTR9+O53v4drrrkG5eXlME1z3rebMYbh4RFccMEFuPDCbyGZTGYlq0IIUEoRjydw0kknY/v2bZNIL6UUY2NjOOqoo3DDDddD0/ScSrUQAoqi4Nxzz8M999yDkpKSccTMOZ777bcf/vWvfzpXxYKo9UIIGIaJeDyBgYEBtLW14JVXXsUzzzyDTZs2YWBgAEVFRVBVdUHIpaM2J5NJxONx+P1+rFixEnvttRf22mtP7L///mhoWIqyshKEw2FQl86ehmFiZGQUAwODaGlpwfPPP4tNm17Gq6++gt7eXlBKEYlEoCiLY9DgwYMHD7sfgU7phBM8wjmmhSwzceoQqrnujFfINmOBtuHtvA+7U+4G5xzBYBArV660X/ErIIS5qoWUKrjggs/gH//4B2Kx2CRFd37IoSRga9eug6IwEMKybrcQHD6fH62tbeju7obP55u0rY4Kv2bNaiiKAk0zc6xLqs/JZBLbt2/PuS7DMLBq1SqEQkHEYkkwpizIuSUECAZ9CIcjqK2twsaN63HyySfBsjjeeONN3HrrbfjrX/8fent7UVZWNm92B4c4R6PR1LE69thjcNxxx2OfffZBeXlpalnLAkzTRDKpp86B3Mb0wMT5KSkpRWVlOdauXYX3vOc4cC7flDzyyCO477778L///S81aPD5fB6R9uDBw9sO06zMEelJFiVy3NRlHsnztxNV06lOyQznS3/KPH7WXKx3Dj5zrs7H5OMusDtYNzKJY1lZGRoa6mGa+ZVSR81talqKj3zkoxgbG1sQm4JlWQiFQli+vCltq8lKtAUoBdrbdyAaHctK9h1VedWqNa6ESi5H0d3dhf7+/qz2DccetHLlCpvsLdz5FULAsiwYhoF4XEMslkQ0moSum9i4cQN+8IPLcO+99+KMM87A6OgoLMua03NJCIGiKEgkEhgZGcF+++2HX/7yl7jnnnvwox9dgaOPfhcikSLEYkn7R4Oua+Ccj/M6K4oCRZFTx+/sXMvOfsZiSWiajqamJnz84+fitttuwZ133onPfvaziEQiGBgYSA2IPHjw4MEj0AXR6AIIrsu8fH+bGSM3HdImZjh/KgR0Vj5rLtY7jb+dyaBl1o6BPUDbXUQtQgh0XUddXR2qqqphmlZByRGMMZgmx8c//nHU1tYWXMQ3m9ttWSYqKirQ0NBgx227f/62bdugaVrW/eOcIxAIYOXKFa6pHpJwEbS0bM/pf+acQ1EUrF273l7Xwp5f5ydNPhkIIYjHNUSjCTQ1NeGaa67C1VdfBVVVc1phZgrGGCzLwsDAAFauXImrr74K//73v3HeeeegrKwc0WgCsVgyReLlDwUhtOBrK3M/GWO2PUQS6nhcwz777IUf/eiH+O9//4vzzz8fnHOMjIyklvXgwYMHj0DnusFmkEunkBAZvuG8to0sy2adn2u5QufP8PNnc10LsQ9uy2IutnU292U3eiXsqHaNjU0IBHzg3Cr476S6txRnnnnmvKvQzufX1zegoqIyT3qI/P2WLW9kVZ8dy0VlZSXq6+sKUuHb2tqzfqYk9hYikQhWrFie+t2ivIlSCkVRkExqiEaT+MhHTsett96CkpKSWSXRjuo8OjqCQCCASy65BHff/R989KMfAUAQiyVThY1zQWQdQi3fnMhBQ2NjI6688qe46667cPzxx2N4eASWZXpqtAcPHjwCnQsi1+8mZIgKWwUdlyuaSZbc5tuNVEi25SaSrlzzJ653ivML3tbpzJ+HfXDbhklNamZjW2dxX6Qzc/excFiWhfXr10+Z/FNKYZoWzjvvPNTX10PTtHkji5L4W2hqaoTPx8C5cNlOAsPgaG1ts6PNJq9rvAqfP4XkzTffzLqMQ8arq6tQXV0Nw+CLXtmURJphbCyOQw89BDfddCOCweCUIg3d1g0AAwMDOPLId+Huu/+Dr3zlSwiFIohGk6n0jfk6RuMHDQnsu+/euOWWv+DnP78SgUAAY2NjrgW0Hjx48PC2JdCTqPPEp6koIBs63/8TMt7GMd31zPT/F+Iz52EfRK427Ivk/2Uqx+7xRRJCQFVVrFq1alokVtMMNDTU4eyzz8bYWHTeFDwZO2dhw4YNLkPj9P4NDPRj586d8Pv9EIJnIeMmVq5cCVVlrmkUjDEYhoXW1tac/mfTNNHQsAylpSWzQkLnC6qqYmwsjoMPPghXXnklEonkjLZd2nwMJBIJfPe738X/+3+3Ye3aNYhGE7bNZeHUXodIx2JJJJM6Pv7xc/Gf/9yN/fffHwMDAx6J9uDBg0egF4iVeGfobQ7hQuoWE9KFeI2prOSpEhHDsHDuueegsXEZNC05L4SRcw6fz4eVK1fnHSAwRtDV1ZkiRtlIL+ci7yDCKTQcGRlFe3s7VFXNaQdZvXo1GKOLplvjVEh0LJbEBz7wfpx99lkYGhqaFplUFAXxeBw+XwDXX/8HfOMbX4NlCcTjGhRFmdE1ktl1cKYdFh1rRzSawLp1a3D77X/HGWecgYGBgXENXTx48ODBI9CY0NbWKVibQZJFzgK+OUqFELOYwjEnnz3TaY7fzctnT2dbs6Vw7AaDKEl+DSxZUoX6+npY1tSziqX9wUBtbQ3OOutMRKNzr0I76nNRUQRNTQ7xz53ZTAjQ2tqWc9scMr5mzdqCyPjOne0YHBzMSqCdNJCVKwvzP0/stDfbP5ZlTZnEU0qh6yYuuugirF+/HvF4fEotyRljiMViqKqqwm233Yr3vve9iEYTqXVP9V5tWVZqX5zoQkluaerfQohx+ztVUu2o0X5/EL/73dX4yle+ipGRkSm3t/fgwYOHxY4ZvF8jkx6u40hvJlnE9JuIpD5phs1EMv/f8VWDkHFTYe+EkB8opwIFp2E4n0XgHA/ZWY/a6878DKQ+K8PpO8XPmWqCiMD44s98nzErDVEK3ZcJ27U72Tcc8tvQUI/y8groujktsuCo0GeffTb+8pdb0NfXl5Vczu52m6itrUNtbQ1Mk+dNumhubs5qzXA6EIbDoQwyTvKQ8VZEo9FJDVQyyfi6desn3W+yIRj0z3lKhxBAIqEDEAURWOe6qKgow6c+9Sl8+ctfRigUKoiIM8YQj8dRXV2Fv/3tb1i3bi3GxhJQVWUK2ytSXSX9fh8YSx8gTTNgmnrq2Eo7DkEwGABjvozlLJimkUrlKJT4OwOPSy65CKFQEN///vdRXl7udTD04MGDR6BTLCez6GtCe+cUQRVCEsUJ8zJbN+eaP7FVdOZyyLMeZ0qQzpS1AOicwxKAxQW4ve0ORWGEgBKA2sTXZtigkL8jyN2W2jkcXAAWOISA/JwUsZZkmdrbRO1oLkoABkChNP17m+7yzDi/HMcq1zFNDQwKbOUtCjieM5mf7XNyzrcvsN2liNCyTLuBilR1p6MeZ6rQ5557Li655BJUVFTMWXdCp+hv6dKlKC0tgabl9hk7v3/zzTezWhGkj1vDsmXLUFPjkHF3Rrt16/acZNyyLJSWlmLZsmXgHDk758lujioeffRx/P3vf7MJ6mxdMwKMKSgpKUZVVRUOPfQQbNiwAYQAsZgGxgqLKdR1E+9///vx+9//Hu3t7QgEAq4kmlIKTdNQXFyMG2+8EevWrUU0Wjh5dtRmn8+HYFCS4Y6OLrz++ut45ZVX0NLSgo6ODkSjY/KuZB9vSgnKyyuwYsVKbNy4ARs37olVq1ahuDgCAIjHtdT2FTIYFEIgFkviG9/4GsbGxvDLX/4SlZWVC9Jt04MHDx4WF4FGhqpIJiQ6TFCRc1kXCv3/fL8XGc06HFLKAehcQLM4TCHACEGRSlEX9KHCr6LCz1Ad8KHCr6DUp6BIZQgzCr9CoRIClRL7ASOgEgqVErBcqhoAk3OYAjA4h8EFDC6Q5Bwxk0OzODQukDQ5BjQTvUkdg7oFzeJIWByjholRgyNpWkhyDpMDCgEUSuBnFIpNtnkGrRQF2EFyHX9R4PHFFJcXUzyPOec7l9VuwJ8d9dVRS2eiGDsq9Mc+9jHceOON6O3tnVMV2rIsrFixApTKfcjVwpsxhkRCQ3t7e07/s2EYWLp0KcrLywoi41u3bslKxpx11dTUYMmSShhGbsIlt5ni7rvvxlVX/QYlJWWzStAy859LS0twyCGH4ktf+hIOPfRgxONaXmuCo/JXVJTh1FNPxRVXXOGqQjtkljGGP/7xeuy3376IRhMF+6cty4KiKAgGfRgZGcW//nUv7r77Hjz77LPo7e2FrkvVWVXVrMfesizcd999IISgqKgIjY3L8K53HYVTTz0VBxywHwA5eKA0vyXDUa0TCQ2XX34phoaGcPPNNy9Yy3oPHjx4WEQEOk0eZ+vt6XTX5Si3HAIJSyBpmlAZRW1AxZqSCPYoDWFjaQiri4KoCaoo8y2e6nDN4hgzLIyYFoY0E90JAztiGppHE9g6mkB7TMOwbsIUAn5KEWQUjJCUsj0fx32652Wu1ruYkNk8JJMgTpewaZqB6uolOO+88/C9731vTlVoIURGAofLjUJh6OjoQldXF3y+7EV/lmVh1arVBZJxHe3tba4FhE1NyxEOh5FIaDlVT9lUhKOjYwcqK6tQXFw86wWHzvY55PLhhx/GpZdegs985oIUiXYfFBEIARx22DsKUp9HRkbwq1/9EkcccXjB5FnaNQTC4QBGR6P4wx9uxp//fHMqJjAYDCIcDqOoqMi1YDBzXyzLQnPzNrz66mv405/+hHe/+2h88pOfxBFHHA7T5NA0Pe+bFvlGCdA0Ez/5yY/Q3LwVzz33PIqLiz07hwcPHt7eBDozT5hksQXAZV4hU+R4xe9MGSWAAHQBxAwDAcqwssiPd1YV48iaYuxZGkZVQM1J3jLtG/kIeprqiazryvr/Iv3vlP3Z+bF/4WcUfkZRCRWITFCEhEB7TMObIwk81TeGZ/vG0DyWRNw0UexTpNIupCpNMPvHf8GmIBC7QSvvzIYfjY3udoNx3xkX0sWYVKHPPPNM3Hzzzejs7ITf7591YiiJfxArVqzMu72MEezY0YGRkRH4fL6sRX9CCKxevbIAMq6gp6cHnZ2dOQm0aZpYvXqV/fUXLtvFMDY2hu3bW1LFnHPZgKe0tBSmaeJb37oQiUQCX/nKlxGPa662Brk/HGvXrkdDQwM6OzuzEmlFUTA4OIizzjob5557DmKxZEHk2WnPHQ77cPfd/8UPfvADvPLKKwiFQigtLU0t4/xMBQ7xtiwLd9xxJ+699z58+MMfxoUXfgv19XWIRpN5Y/Sc8xkMhvDLX/4Kp5xyChKJRNZmPB48ePDwtiHQgOxEmM3CkSLAyG8dyGnJyCC6mcTUUZzjpgXdEmgI+/HhxnKcWF+OAysjCGX4EwWQ8hJPpMDZaAxzITfc3llCClROSSFHME3kHTIMSC82IwQrIgGsiARwYn0ZdC7w4kAUt7X1466OQcQMjmIfAxfOtuWyQ0yeR2ZwXuZ8ao88BBY3h3Z8xMuWNaK6uhamaSFfuI3P54OuGzmL3hwVurKyHOeeey6+/e1vIxgMziqBdoh/SUkJli1bCsvKXRjnfO727S2Ix+MIBoOTFHEhBAKBAFavLiSBA2hp2Ybh4eGcZFxRlALi8ABVZdi1q9cuuFTmnJCZpglKKUpKSnDZZZdjw4Y9cMIJxyEWy91xMN0UphLr1q1Da2srgsHguGUopYjFYtiwYQMuv/xS6LpZkNfYsiwEAgFoWgIXXngxfv/7a6EoCiorK8E5n7HKm0m6S0tLIYTAjTfehMcffwI/+cmPcfzxxyIWS+aNqpNFkUmsX78Wl112OT772c+gtLR08vbNRSXoYiPphe5jIdu9WJJN5uNGvbumuCzo9Udm0R4g3jrnZJbOkTKL3565uXiypDQwQpCwOAzOsUdpCGeuqMJJ9WWozFCarQkpHmyKJ5oL6aOeCJqxHoE0aTUFkDAtWNIOLq0kpvREE/s6C9lKs0oJVLtY0Vmn8/BhJDvrNrncHx8lOGRJEQ5ZUoRzV1bhp5s78GD3CIIKRYBRmFMooNottJ9FvpFp728DSkoirmqks+yWLVuwfv16V0LMmIxAO+OMj+Kmm27Cjh078r7+n852y66BVTBNK69nubl5i6vCWFJSjIaGeluFdyfjra2tSCQSCAQCWRM4AoEA1q7NR8ZlakhbWytGR0cRiYRhWXOfF+3YU1RVxQ9/eAUOP/xwKIq7T92Zt2TJkqznUJ4PE9/5zrdRVlbqSsjTZN5CJBJAd3cPPvnJ8/Hoo4+isrIyFUU323DO05IlFdi1qwdnnPExXHLJxfj85/8vVWDoRqIVhSEe13D66R/Gv/71TzzwwP0oLp6QwDKb2+3ceAkBCE3/WwAQfIGIjQAMo7C3npQB+QZRi8FLTiCPL6Vyijk6vpa5mzy0JpIGOvdEM3Wd20X8qWuc26qcmJv9sKy3Rr+OaZ6jGRFoIcScX9CZqydCgFCKIc3A+tIQvrKhHifUl8FnM1EuBLgtemcjzP1JA7uSBoZ0E11xHQOaAc0SiJryBl7qU7ChNIQjq4vBCBlHoh31+k/be7FpIIoxw8KAZkDn8jMNwZG0pA/Rkc1lMWD6dX2QEfioLAhUqPxhhKBIYSj1M5SoCpYEVCwL+1EVVFHhU1HiY6gMqClFPdOusU95GH85fC1ubenDla93YWc8iVK7Up9nqP+ug5NFPoIkYvdoorJmzepxRCn7d5RC15O4/PLL8etf/xJVVdUwDDNnK2sZgVaOT3ziE/jGN75ecARaoQRaKucNCIeDiMeToDS3gioEsHXr1pwFhLquY+XKlXbbbbOAAsLmrKMjh9hXVlaitrauoEztbdu228VxkXk95+FwGK+++ioefvhhnHzyiQUlc5SWltnHj2QMlhhGRkZwyimn4MQTT0Q8ruUlz9I2FEBLSys+9rEz8cYbb6CqqgqGYcz5vhuGCb/fD5/Ph+985zsYHBzExRdfZJNokveWQgjBhRdeiKeeemo8eRYCpLh09u5JlgmYJoRlQugaYBgAt+T6fX4QRQUYA/g8kWkhAEUBKVuSXxQkBIiNQSQT8uGeQ/2b1eM13X2yLMA0wBMxwDTkeVT9gM8nCTW3ZuVzSKgYUBTsXiyaAFocQtdn/zxRKtfPLcDQIQxDXvOMAUyR50D1gTBFHrfpfr5T75+IyfVnrIeEi+Tn7a5w3BOJuLx2p3iMlFn9Ik2MMnNuBDli1KY8BTCqmzhnVTW+vWcDSu1CQMv2zAIEiv38MoVAWzSJN0YS2DQQxUuDMXTGNQxoJnQuoHMO05aLKdJZzCqlOLAygh/v34R1JSFwIWPnnE1ojybx+609qPKrsCDG+ZnphN0lEx4mUUPYBBi2PSHt8nUsGJatsPsYhY8QRFSGcr+ChqAPn1xbgyOrSwDIAkIuZELIR1cswZE1JfjZ5k78ta0PjBCEGIXpdm4yN2y2zs9sTu2re3e5Va5bl78VNmMEo6OjeOSRh3H77bfj85//HDSN5yRLiiIj0E4//XT88Y9/RHt7u91Ce3aOCuc81fQk1yrTXQPHsHNnh2sCR2NjE4qKwnlVeM4FmpubsxL2tDJei4qKchhGfivDli1bF3DwZOLJJ5/CySefWNB5KSkpTt0WM8lwcXERvvGNbxR83oJBP3bs2InTTjsdLS0tKC8vnxfynLkNhBCUl5fjJz/5KQhh+N73vo14PAlCmOsgMpHQsO++e+PMM8/E1VdfjbKyMvnGMDYG/wkfhv8D50JERwE6swczsUwI04AwTSARBe/rgdXbDb5zG6zWZlj93UBsDMQXAPx+Z8fmTOESsSjUg45A+Ivfh0jGc6vLgoP4g4heeSHMTU+BhCKAsDKlaUBLgK7agMhXr4DgHAtWii04iGVBmAb46Ah4VzvM5tdgbX0NVlcbYBpy+ymbPpEWHPAFEPrqFWA1DRCGlla6FzU54yA+P2I//zbMN14CCYZmfn0RIq8bzuU1ZBhAMARaWQOlYTlY4yrQJTWglbUgxWVywKaogKJOj0ALATAFGBtG9IdfgoiOAFSVZDNchPB3fiUHcaa5+9k5ZDcpgJuI/fCr4D07ANU3pcH0zIsIHaMqQd5GHlOdZjbkYEJgzLDwnb2X4nPr6lLEmaUyleWfvToUwz0dg3i4ZwRtMQ3DugWTc/gpgUKlfSJACUJMAVHHq8vOVj/bN4YPPfwm/nz4WuxTEQZH+s3ftzY24Jm+UWweTqCEMVgZf52ygdHsPIrZxun0dSYXJBk3P4Lx1pAxw8SwbuLN4Tge7R3BhxqX4Esb6rAs7E8Rb0CgLuTDzw9cjhPqy3DZy+3YOpJAuV+Ry+Q5vjM9T3Myxe4hNMjmIWEsX96UcU6zL0cpQWtrGyzLwp/+9CecfvrpKCsrd7FPSBW6rKwE55//SXzta19DKBSatdfzhBCsW7cu73KqytDT04Wenm74fL5JKrgT45dPhXfIeDQax44dO1wTOFauXAW/X3W1MlDKoOsGWltb7HXN//lnjKGtrTUtCOWBEyOXHiTJwsEzzjgDGzduyFuQKISAqioYHh7BWWedjZaW7SgpKZ1X8py5LZxzVFVV4qc//TFKS4vxhS98Lq/9RPrvOc477zzcdtttMAwDlDEIxQfjuUcROPVc0MoaCG7NiBgSxw5HqXxAbLAtEZYJPibJnvHCE9CffgS8q1UqusHw3BBpIpVC1rACpKhE3rizHiP7oa7rEL3dIIoy+YFOCYRpgNU1gdYss0nNwqmAxLZwsAYG7HkA/Md9ADw6Aqt5M/Qn7oXx1IMQsTGQSBFg8and2AkBDBNkSTmUptVSURULOGCYirRJGZCIgQ8NyH/P5AblWJAMDSKZAAmEoKzaA8q+h0Hd60DQmqWgxaWA4rNtG1wOWCZ2H57OICAQgjXUl77OCCBMA0pVLZT6JgjXirJFPsBR/eC9nRBjQ9P6DimzcZ2kWi5PpTjCbdlxTUAAhQKDmomvbWzA59bVwbJVYRnlJolpV1zHT17rwF07BzFimAhQmedcrFIQ0LQtyKa6lsi9O2U+BUO6gc89uw13vnsPaYuwhVE/o/jaHg048/EtsBiBxcXkXRHu+yrEuOGH3TQl+7sFRggUAgSZLBT88/ZdeKBrGF/cUIuPr65JHQNH2T6urhT7V4RxxSs7cUtrH1RKEWRymbynqMDzMu23E1OZ71hVFrGFI93wowRLlzbYhXi5u+8B0m4AAC0trbjlltvwpS99Hppm5EwyYIxB0xwV+ga0tLTMihfaSQ5panJvlS2VRqCtrR3RaBThcHjSZwshCxBXr16V/4ajMOzatQs9PbugqmrW/eBcpAoI3cm4isHBfrS3t9vFiHxBroF4PGY3jsnPoMfGopOi4kKhEM4559wCOZsApcBXvvJVbNq0CZWVlQtCnjPPg2VxlJWV4bLLLsP69etw7LHH5Bn4UCSTOtasWYWTTjoRN9/8Z5SVlUH4/bA6WqG/8AT87zoJiCYKG5W4PZrSN5P0lBAQnx/Kmj2hbNgP/veeCfOVZ6HdezvMzS8AlKbVwtm6/wg5wqL1TVKtE9xWNibfCwlTYPX3gA8PSPVv4vPBfpCx+kapBJoGQPnCXQMTjzEAoqhQ9zkU6n7vgHnCh5D82/UwnntUvvIHKfy4EgJhmlCq60F8fggtsZuozwLEz2D1dUMM9YGo6vSuJdu/L7QEYOig1fXwH3QUlEPfDWXFWjngMw0IXZeKNI+lmr+lOe0MiC23AH8Q5s4WCC2ZPn+WCVrVIG060bEZfU8XUP0CfH5YXTvAoyPyTdQUzxGd+VfHTktwOstljngm/Ds1zbFstvkqBYY0EyfVl+MbGxtS5JnY6isjwF07B/HeBzfjlpZeEAhU+BWEFAJiZ6OaXNj+aHv9yP35REh7R7GqYMtwHL98vTMVpSUj4wSOri3Fe+rLMaKZUGjh+5Lr+GSdn7GNQsh9EEKg3KdgzDBw4Qtt+Mgjb+C14RiY3TiGQFpAKvwqfnbgClz3jtWoC/owqJl2J8V03FjWzyYz2xcxC+c7PVoe769fjGNbx/tbX78UlZVVrg0/0p383oAQAqFQCDfccAN6enbB71ddc3kNw0BxcRE++clPIJFIFNxSOR/xLy8vR0NDvWvXwEzir2lazuYboVAIK1asyqvWUwps27YVY2OjWSPahBDw+31YvXq1K7GXSixBZ2cXBgcHC240MhcEkjGloK6EANDZ2ZmKaqSUIhqN4rDDDsOBB+4PTdNdz61lWQgG/bjhhhtx++1/R0VFxYKS58xjQAgBYwxf//rX0d29K2tW+MRrUAjgzDPPSnn7iU0WzOcfy/DBzcaPXeBGmVR9nVfgiTjE6DCI6oPvnccj8t3fIPKNn4Gt2gNidBh2NewsPawtwB8ArWmQ6821rQCgqOB93RDxaA7lUqrXtK4xg2Qt9E/GMba3WcSjENFRKCs3IPKtKxE458vSi25ZhR9XQgDLAqtbBvj8i2h/8/zY59Ha1Tk90k+IPI6GDjE2ArZsJUKfuhBFP7gewU9+DeraPeU1PDYs/bvckp/B7ONPM4o6Z7Qfcsq7d6TrBxzy2NBkr383OSeTfgBQBt6zU1phpjEwm/bdgWQM8QXEuK53Yjy9nvS7XMtOnM8IQcywsKIogB8dsNx2R0jybNmE9jdvdOET/9uKvqSBcr98iJpcKszT/nzIroIlPgV/3t6LzcNxu0lLGl/box4RlaXSMTCDz5rK35lCQCEE5T4Fj+0awfsffB0/fnUn4ia3E0KI3U5c4MSGctzx7g342IoqjOgmdItDcWIFZ3BeZmtfCp2/WDXotPd3KYJBX5oE5FDdOBfYvn07KKUIBAJoaWnBn//8F6gqy5PIIVXoD3/4NOy1116IxWIzItEO8W9oWJryGecr+tuy5c1Ue+aJ803TRHl5Oerra2GawmXb5N+2trblJOPS3xvEqlWrbQ7lTuxbW7cjGo0uWKYw5xx1dXXyDb1rgxTpZ+/p6QZjSop0WpaF9773fWCMuv69bFnuw/btbfjJT36CoqKiRdWIhHOOUCiElpZW/OxnP4WqsrwFtZpmYN9998Fee+2FeDwun8P+AIw3NsHq2SnVrbk6p46X1C4iFNERwNShHnwUii6+CsGzviCJSDIx8yIpQgDTBC0qA6usgTBdCsqEJMdWV3sOX6kklCQcAauuAyxj8XpPbUItEnGIRBzBD30c4S/9AGBM+tILISwCALOV+90p7cE5j51tU/cHU5Yix7S6HsELLkTk0t/Df9JHQCIlEKMjkjQ7y85lyodtPbI62gDq2ImkzYjVN+7eCRz22yiro3XaHd1m8BROXyfjLppCLqwC5jskmRGCXx20EtVBFdxu0+38/jevd+KSTW0oURn8lIwjs4V+jquyRIAx3cS1W7pTf0MJARcC60tDOHVZBUZ1046em/6+TnW+Q6SLFfmQ+tlrHfjgQ6/j+f4xuS32axtLCCwJqPjFQSvw+3esRrltTXF84/OxrdOen2kNWtRvgXjKR5yv4cfQ0BA6Ojrg8/lgmiYikTBuuummvIqdE3FWXBzBpz51PjRNm3G3Q0n8l8HnU/N2xjMMC9u3b8+q8qbJeIPddtvIe9PYunVrTjKu6zpqampQXV3lqow7aG7eNusNZqZ6LA888MC89xKfT0F3dxfa2trg9/sASD90XV0d3vWud8E0ed5BkaJQ/PznP0dPT8+sFpPOFkzTRGlpKf7851vwzDPPpQaVboq63+/D8ccfD13XJQdQVIihPpivbwLxB+auqC+b2keIJNJCIHDaJ1F0+bWgTWukGj0jEk0gLAu0fIksuLKs3ISHABBcEi+IyQ91ItVsUlwGUlEFYZhY9N5TWw0VQwPwHXECwl+8XNoWBc+/6YIDigpW2yiP2+7is7UHTbxrR+HklhA5uIiNAYwheObnUfSDPyJw4ukgjMnr0EnZmC/LBGUQ8Rh4b5dtJ4IcwAUjoNX1cgC3u/YSphRCS8Lq6ZDHdBr302mfhUm8ObMRRqZNION34wrFslgIMpenBBjVTFy6byMOWlKUIs3O9Pa2fvzg5R2o8Kspe4aYSMRy2CUmbkc2uwlsAl+kMtzXOYi2aFKmcWTs//lralDikyp0rn2Bm3XDbX4B+2DZzVAq/ApeGYritIffwM83d8DiIh2/J+R+vG9ZBf59zB44sb4Cg5qeWkZk+axZ3xeX440s10mmhUNMutoWFxhjqSQLNwKlqgxdXV3o7e1NeX8DgQDa2tpw0003FaBCU2iaiVNP/QD23HPmKrQQIm8BoeMzHhgYtFt4Zy8gNE0TK1euSM13U+ENw8K2bbnJuGmaWLq0AaWlxTBNs4Bs6uYZDSZmShiLi4tx0EEHuarlMjeaYOvWZvT390NVVds7Hcehhx6KZcvq7cY6uf5eIBDw4bXXXsedd96BkpKSRdsGWyrLSfzhD9fmfbA6No5jjz0WJSWlMJ03IQKwtr6aUojm+QsNQEAMD4E1rULRxVdBPexYiLEZFOoRAlgGaF0jiD/oPiigFELT5CtzJYtvlhAIQwerrgcJRia9Vl/UUBSIoX6oh74bgbO+IC0qLokt8riZoMVlIJXVEItZbZ90HgmErkkCzQqI3qMU4AJibATKvocicunvETjtU4CqQoyOyIEEY/O7/0KAKAr48AD4wC7bx+0M4EpBK6vtNwm7IYG23xAgNga+qzN7se5cEuhUaoXIQ3Ey5ud6TZ85XwBQCcFg0sDHVlbh7FXVMG3SzO2Cwef7x/D157YjZCuwmapztq6F2T4j1/xxUwEohKAvaeCO9gH5MMuItVtTEsLJSyswZpjjcqfdPqPg+VPYB5MLhBUKCuCKl3fgo4+8ge2jidQ2UVuNXhr244bD1+An+6+ASqW6rmbExrmdlxnti8vxdrNoLOba3vEtvBvz2g0IAVpbZSGeQ3ydv7/xxpvQ0dFVkApdVBTGBRd82pVwFfYsUwok/gRdXR3o7e3NGWEnhMCqVasLWJeK4eFRdHTszEnGDcPA6tVrbMsLz7kuShlisThaWlqgqr55V2NlZ704DjvsnVi9ejUSCT3vgOaJJ56ArqeX45zj0EPf4fr2Qs6TCS5//evfMDQ0lPU8LBZwzlFUVIT7738AW7ZsRSCQW4WWbxzk4GvlypXyzQqkCm22bJEEa0EyZokke/EYoPoQ+eqP4T/xIxBjw9Mj0bbfkdUty53p7DxwqAIxNgzet0vm92Yh0LAs0NqlIL7g/Cj0s0qiVYiRQQTecxrUQ4/JE1coCwhJ+RLQ0vLdJypNCICpEKMD4IO9MkbO7fvKFAgtCUAg+Mmvo+jbv4SybBXE6KA8v4wtzFPQzi3n/Y4fX/qdhWGAVdWBBIt2rwHcBHZBmAprsA9idCitrs8XgU4rijbVmagAi3TG8cTfZZs68xVCMKKb2Kc8jMv2a0p5oR2Lyohu4mvPtkDjAopd1Jfrs90+p+D5QiDAKO7c2Y+kxVPb4tC7c1dVI0gphOOQTsV9ZCuag3vh4CQFOPc2kgn/b9kNXCr8Ch7fNYL3PrgZN23blfLLO+q5EMB5a2pw+9F74MDKYvRrumz2AoBB2lYY7KLEuTieeean/t++rohYvFnQpmmisrISdXV1BRXibd++bRyBkgVzfnR07JyCCm3g1FNPxb777jstFdpReYuLi9HU1FiQz7ilpc0uXmQ5ibFT9OeuZhN0dnagv78/q2eZ2B05V6xYmXc/VJWhv3/AVsbVeSeUjof5ggs+DcaIawIIYwoSCQ2PP/54ynrBOUckEsE+++w9TlF3G3jcd9+9s9pMZ66OC2MKhoaGcM8994BS4kqgTdNEKBTEXnttlN8NAhDVB75rJ3hvJwilkjhZ1tR/uDWzJA3KZCMWLYHQJ78O3zGnShI9VVJvE2Pa0JSHcAgQRQUf6AUfHZLNL7JZ2wgBrV8OoBALhJjesSv4+E6nE52M4Qud80XQymrAyOEJJwBME6x2qbTz5EvZmct9ndKPfJPC+3ul7cJN3WQKxNgIaFUDIt/9DQKnnAWhJWThIZti8xMhxkfYzcJ+AAS8s90+R3bjFssCra4HURVZfDcb11HB+8hn5xyZJkAJeE8HEI9N28IxJznQYhp50MImzwnTQmVAxW8OWY0ilaW6ATrK7883d+D14Rgq/SoMW5kWmaPzcVOb5pIs+moW0pZtagmBICPYPBzHk72jOLq2FDxDEd+rPILjG8rx19Ze1AX9sAAIAhBB7GmGXE+cmchrWk8fuvH7JDL2bVxCDZErNTlQ4mOIGxa+8sw2PLVrBJfvvxwVdptzQqR/emNZGH8/egN++VoHbmnZhUHdhGFxGLYthBEi246T9ACGZzu3szwVGU1UIBaveUN2FdSxdOlSu4mF6WpdAIA33nhjknroqNA333wzzjzzTNTW1ubMhZaEw0I4HMSnP30+LrjgMwiHw9Mg/gZqa2tRW1sDw7DyEujm5maYpmmTofFPONM07Rzs5QWR8ebmLYjFYlltCNIT68fatWvyqJyyKc2OHTswPDwCv39+FWhVVdHX14ePf/zjOPLIwxGP6zkj22RRpA+PPfYUNm/ejGAwCCEEDEOeg6amJhiG++DL52N48smXsH17C0Kh4KIm0I5irqoqHnroIXzuc5/L21URAPbZZ1/ceONN8jwy23c50Adlw35AbGyKyq+Q91kIWYxlGpIAOOkXUxl02oqx0BIIfeY7EPEojKcfBIkU257cAuRnboEEw6BVdbb/2U3xY/KhnkwA4chkhVlwENUHVrvUbq6S5yHi89vkU8zFiZYMQNcAXUuncRRyTLUkaF0j/Md9AIm//FY2/Zh4PAkBBJdpI4pqx265nHOmgERCi+A1jAVSVALe1wOhJ0HU4vGNcDLJ8+gQ1AOPROizF4GWlEOMDNpdA6dwDpzrmjEQ1ZdBvDMJyDT3I1IiPcLji93A1uwpz5lTPzDD60gkYgXVScmmR7NwPXMLpKhUZkBb5rTf5s5S9pNIKTIT+SKASb+btKxNjk3OQQlw7WFrsK40lOF7liTuwa4h/HJzBwKUYkAzJnBlkk5TyaCehBAQpNsBE5H+fWb+MBlPV1Mb7LQFF0LgzvZ+HF1bignUFt/Zexm2j8qOh8zeCGF3RxQZejWZKCQg3ZZbZPyGZpBmkmq0Yk/t/XO6HJKMNaf2nRMwCpT5Fdy8XZLjW961PqVCKzb591GCb+y1FOeuqUbLaBKDuom2sQRaxpLYEU2iZSyJnoSeUt6DjMLPKDjsjoqpxoEi9So/2zWQ8/cu82ET+cVcRGiaJpqamqAo1LWjoJM40NbWOolAp1XoDtxwww24+OKLoOtG3nW9973vx3XXXY+XX345azazO/E30NjYiOLiElcriEP8t27dksO+Aei6gWXLlqGmpjovEXTU7GzeZscSI5Xx5fYzIbdSJxX97UgkEgiFgrPWXKYQ8jw4OIgDDzwQl112KXTdBHF5SDnX9v/7f7chmUymCLSMP6xHaWkpLMty9T8DwPPPv4BkMolIJLwbEGh5TW/duhUdHZ1YtmxpXsvR8uUr0o11bJXVeOVZWG3NEPEpEmimgPh8IJFi0Ko6+VNRDRIIyszcZCLdhayw1zayAQg1Efr0hYjubAHf1SEf5PnOBYHdCGQJaEW1JPM5EzgkubQ627Ir1bZ9A/Z+CcPF0mB3MzRe3wTjxSek3WPWctJtshqKgJZVgq3ZCFZdLyPXksnCFHrKIBIxqEeeCO2+2yHGRicrtfZgitY35R94qD7w/l3QH7pj4S0FggP+IKzXns+tPlMGMToE39HvRfgz35FjvnjUblVeGAEEiBwc+fyAZUKMjcDsbAfv7wHv7wG0hGwhPt37hRCAqsB85dlxbwCIPwDz1WcRH+wFZtqi3D5W/uM+YBcN5xgUOtfz5hdgvPikrCWYyfVsDy6N5x8H8fmnfYxmoZGKGE9AM/8/RVrtxigZDVLG/d5ePmZa+PUhq3FoVXEqrs1+4QOAIG5xvG9pBQKMImlxGFwW0jlTkwuYELAsAVNA/h4CJuewOGAIOTVt9dlRVJ2uf6laQEgLQbpnkoBhcfytrQ9f2tiAxkggTR4BNEYC+PcxG/Hv9n5sjyZg2g01GCGgtn2CAmBU+pQZkeRA2iWIbApDJSmmBFCcvyHpdTB7+fTvMv8//fvM3zFCwYhs/kInJG9QkvZaVwV8qAr4Jp3aXQkdrdEkXuwfwzN9Y3ixfwzdCR2MAMV2cxk+4VlR0Pl2mz/u67O4EziEENiwYUPeZVRVRU9PFzo7u+yGH2KS8lpUVIRbb70V5557Lurr63Mq2mkVOoALLrgA55//qSmPnk3TwvLly8EYsQvccpP1eFxDa2trVgLtqPDLli1DWVkZNM3IW/S3deuWnPYNXdexcuUqVFZWuCr6DrZu3ZoavM81CCFQFAUDAwPYuHEjbrzxTwiHi8ZZcnKpz5s3v4G7774nFT2nKApM00RtbS1UleUZMMl6ixdeeH5Re5+zXfP9/f144403sHz5spzXmVNIWFtbg+LiYmiaJpdTfTCevB+8f5d7akUugucocIoCWlQKWrcMyvp9oO5/OJRVG1Iq97jc3nyqqa6DFpci+KlvIfrDL4IU8tAlBMIywZbUgIQj7oSDyq57Vle7rXxnYeOWCVpWCVpSIV+x5yGVxlMPIPnX66RayGez8NQZgBDQskoo+xyCwHs/Bta4RqZI5BucEAIYOljNUvjeeTyS/7oJRC0Zr9RySZqUmgb3BA5blbda3kDi5l+DhMJOi94FJdHEF8huPaEUIjoK/ykfQ+i8r0Bomjw3hQw87LxnEi5OxcsZrz0H8/VN4Du2gQ/2STWXZ1hKZ+SfFnLgmdniWvVBf/zemXvSCYHQElBWrEfgxNPsbc6xPi6vZ/2xe6Dd8WeQotIC3wDlUbQD9gBkmvdVZaYbkPnGzPGrptTFjOI0MqE1d6aHlxGCYc3AJ9bV4fQVVePIs7yvyH+fsrQCpyytyDl4txwiLRxCLS0YlhCwePr3lp2TzAXAIWBYAgbn0LmAbnGYAtC5gMEtGFwSdN3isARQpLJxbNHZ14jK8LFV1did4CjxDpEW4+7lBNVBH6qDPhyypBifXQ/siGl4uGsI93QM4oldw9AtgRKfAkHSrcdzneeCp5lq/SK2cMhX676CiucUhaCjoxODg4NZ21c7il1XVxeuu+46XH75pa6KNmMMyaSBk08+GQceeAA2bdo0JRWaEGD9+vUF7d/OnTvQ3d2TdbsdkrhixcqU1zXbNju+2ERCkvFcLbxN00Rj4zJEIiHXltbO247t27cXZA+YKXFmjMGyLPT29uLwww/Hddddi7q6esTj7i2rnWYpv/3tbzE4OITy8jJYlpXa9+XLl+cXUxlDIqGhu7sLisJ2CwKdeT537tzhOhiWhaMcS5ZUorS0FF1dXfKYEpJu/zwNbpd+MAEiEYP55sswX3seybtugbphP/hP/ijUvQ8FTF2qdIVcR3bEmLrPoQic8GEk/3ljOpbO7ctmmmB1TSC+gLtCS2XHOd69M2cBoTAN0JqlIMGQJEq5iKpNUHlvF0h5pexYN5udOjOF4ngU+kN3wHjmYQROvwCBUz4KEYsWoPBLRV3Z51DgrlvHr5QQwDBAyqtAyqvyZGfLwQfvagcJF9mt0hcwpcZ5gHEx+ZgzBWJkEP73nY3QJ74OERtND9DyKbUCIOEiCC0J49lHoD18J8zNL0pfPiG2fUMFCUXGE1Ey0/3gk94MkFA4rSBOd/2EATEKtnoDSLjYvSU9pRB6Ery/B6S0YubXc659m08CXWgzDbd5BEDSstBUFMTX91yaKhrMxdc5xITzRVLWBYUSKCDwzxP5zPy3QJpEzicBLnRJSvIT6WznV6SILcGysB/nrK7BOatr8HjPMP6wpRsPdg6BUcDPGEwhpnxt5L12xOJj0elCvBIsW7bU1W6Qti60Ih6Po6ysLGsEmaNC33bbbTjvvI+jsXEpNM3ISSItS6rQn/3sZ/Dxj3+iYBXaacixcuWqvASaMWDnzp0YGhpCIODPmcCxZs3qvJ/r8yno6upDV1dXTgJtWVbK/8y5yPpMkQMSBSMjo9i5cycCgQAIobMe1uDsm67rGBkZRTgcxle+8hV861vfhN8fyEueTdNCJBLAQw89gn/84x8oLR3v+RYCKC8vL2DwpWBwsB9DQ8O7jQLtHD/OObq6uvPerYTg8PsDiESKUjGIqf2cjbg+xkCUkN0UgsN46WkYLz8N3ztPQPDsL4CWVdrZuwU8DimDiEfhP/kM6E89CDE0ALi1aRYACJUJHNlynTMvCEWF6N8FMdRnv8oX2b7Acl1uyQ5CWix4bAx8V7e8N1jm3NnhGJOKoKkjcd1PAEoROPmjMvqPucfUCUMDq2+S5yCz4M4eLLAlNaBFJRCG7p6dzQWsrh3p4jm+CGMebc+z793vQ+jcL6fJc757t2WB+P2AokJ/7jFo/7wR1pZXpD0sEASJlGSQbDE/ySyz8RkMssFQzdL8Qq1dbMn7eub+ep43BTpFEMYZYsdPnQOQbZ4QYJQiblo4bUUVKvxqyveca1DN3G7EBbB9kWUYwiE/M2FydMWTWF4UzH3/zNaExP4OM7KbBooXSKydAQwFweE1pTi8phR37xzAt59vQV/SQIhRWHnOd8HTzLO1yA5ruhFJI6qrq3MW/WWiubnZVSF2FN9du3bhj3+8Ht///mWuZMlRoU888SQccsgheO655xCJRFzzgR3iX1pahmXLltoddakr8d++fTs0LYlQKJi16C8QCORN4HDIcFtbG4aHh7PaWJxouhUrVrg+U5xM7Y6OLjQ3b4VpWtA0bVbfLDgpGYwxVFVV4X3vex8uuOAC7L33ntA0E5qmu5Jnzjl8PgXDwyP47ncvmkwK7Ws7GAwVdK0lk8lZaeE+ryKc7f2ORqMFDVQURUEwGJgbf/eEbH2p0AH6I3fBbH4N4S9eDmXtntKHm28kRghg6qBLauE/+Qwkrv+Z9FAKy4UYK2kfL3J3ICSKCrO/B3xsFCRrF0Zpm5Bd+Vw8wbDze7v7wYf73VMgZuv4WiZAFZBIERI3/RJK42ooG/bNr5KbJmhpGWh9E8yBZ+2sYVsetEw5WFB96SLFXIMaLQErV3b2oiDPDCI6AvWgIxH6zHch9GR+8mynapCiElg9O5H4y29h/O8BqTaHwrImyknc2B0hBEAZWF1TXqmWMAZrsB9ieGBRneMZWjgmyOG5EhaQe57JOYpVBSc2lKeUzjlRZEm2ZWRXQYUQGFzg7EdfR1XAh6sPW5NK/fCQfQDjNK45cWkFGiMBnPHw6xjSDKiUFJRukneaVY5efAS6uLgIiYSb3YBCCGDLljegqmoeoUEW0d16660455xzsGLF8oJU6E9/+tN4+umnC1bOa2vrUFVVVVDhXS7in1n0t2zZMnCOvC28t21rRiKRQCAQyErGQ6FgKpvafUAikEjIDGa/3z+rpItShpKSYpSWluCAAw7AwQcfjMbGZQCAWCwJSqkrkXUEBZ9PwZe//F1s3vwaysvLJx1rQghCoVBeEkopoGma3amP7DYKtLOP8Xg87/l0BkWBQGB+9s8mHKS4DLyvC9HLP4fQl38I3/7vtGPq8jwWCYVIxOB75/HQ/nObrRirOTKbTZBICWhlTR7PqCQTvGuHTAzxZ/Flcg4EgmB5PcEAqCITBhIxkGBoflRJp9lHMoHEbdcgcvFVBVgTBKD4QUrKJheQESITOCjN/RBwsopHhiAGemVDjMX2wKAUIpEAa1iO0P9dnI7bczs2gtte5xLoj/wHiZt/LZuZRIpnTwFeaHAu02lqGwDX4loBqCp4z04ILSHtG4tk/2epiFBMTlSwp05c3LiUBntKCJAwLawvDWNFUWB8LNt8nD+bJCdMjk89sQV37+jHve/Zx2PKhdwT7Ivd4AJ7lIVx2f7L8anH34CPKuA5roWc01zXDoRrvu7Cfvc5VqxYkUohyUUMFIUiGo1jx46OvK/gneKrvr4+XH/99fjRj36YV4VOJAycdNJ78M53vhNPPvlkqlAtF6HRdR1NTY0IhYKuxF82MhHYunVrTsuFYRhYtWoVlixZAsPIT8a3bduedX+cdVVUVKChYSksS7gmg2iaib333gf/+tc/5vw8WxYQj2up451/eQuRSBC/+tVv8ec//xllZWU5Byq6rueVBGRYBLMzuM3dikTL659lDCxyE23OhWvnybk5uSaIPwQYGmI/vxD0wl9I1TQedU/9sP25tHwJ1IOPgvavG0GK/VnsJnbRX2kFSNkSCMt09/ESAt7ZNv7t7Ti11gAtKQOtrIEw8hAORZFpHvPdatmSkX3mlldhvv4i1L0OSTfhcFEhabjY3u+M3zNHuXdpVy4EiOqD6OuBiA4DbBEq0JYFoqoIfeYi0OJS6Q93u5dw2b6cUIL4DT+HdsfNID6/9HZbu6nanOM7RMoqQSuqZEdDtwEhoXJwaS6ubpQzfCeY4YsQ6Wp4MbFBRoaymLkMBaBbHKuLQwgqLNWaej7J85hh4tzHXsc/2nbhXbVlOLiqxK5J8NTnQqBSqeKfsqwCB1WVIGpa8qLKl/Ocra37xGtHzPOIaorkoLAEDgU9Pd3o7u7KWYiXTYX+61//ii1bml07uTnLq6qKCy64IGU/mA3izxjD2FgUO3bsgKKoOcl4Y2MTiorCrlFsTtJCc3NzzhbehiFj3crKSgpK4OCcI5HQ5+QnHtcQiyURiyVTKRv57BNCiBR5/vOfb8Gll16KkpIS13MXi+WzN8ivhd/vy9q5cXdAOJxfZQcAwzAQj8fn36bCLUD1g+gaYr+6CLyvW2bN5iNhVBbp+Q47FiRUlD0pJFX01wAaDLq/aqcUwtCkDSFbt0I7zYNW1EjPK3ch47bybXW1L8z9kxJA12Bs3pS/QYXMXQUJF2VQCjs7OxQBq6otSLm3enbKAs3F9tymFCIZR/Csz0PZuL/ttWd5rkcfYJmIXvltJP9xgzw2iu+tQ54zvxtV9aDhAq5nzmF1tMqB7SIaH83K3UoU8HuRYwFut8Se1wGhTZ4HNQNnPLQZD3cNIawwnNJYAZ9NCD1M7fxTQnBiQzl0iyPzhVs2FwbJM3/c/y/CU8E5RygUyvDrurfw3rlzB0ZHRwsqAsuMALv22mvBGHV9/igKQyKh47jjjsVhhx2GsbExV6WUEFog8Wfo6urCrl298PnUrOSNc45Vq1a5Kozpor8x7NjRDkVRcrTwNrFixQr4/T5XH/fEv5uLH0opGGNgjBWkiDoDl3A4gL/85RZ89atfRTgczKsWO/aGfNdaOByx85+t+VVoZ/R8lPteWlqW94vsWIsSiURqsDXvJDoQAu/rQez6n0IUQuIJhdCSYI2rwJavlq2YJxFoAFZG0R93a+FNIeIxWLs6pQ0hmx3ENEFrl8lYMYu7kxPdAO9qt8mamP8HAqPgu3YWGHVGxg8uiGzhTcuXyOJCtxhDR7nvaM2u3C8ou2IQsSjUA4+E/4QP57cHcQ6ofohEDNErvgzj6QdBSyvspIi3gGUjyzlntQ1AwC2HWaTSaayeDptALx5SQGf+XRHT/oIKewMaI4F5Jc+MEHTHNXz0odfwVO8IilSGCp+Kk5dV2gNoT32e2ldBHq+DqkoQUcancUxlwDV5oelfW3NJDEzTRFlZGRoaGlztBg552ratBZqmFayuOSr07bffjjff3IpAQHVVHznnUFUFn/3s/4GQ3NFvkoyFsHx5YcS/ra0dY2OjrjnR+RI4HDLe19eHnp6erAWEzrY5CRy70/jVsixQShAK+fGrX/0Gn//8F+Dz+UApy6sY9/R0F3StlZSUpmwyuwuBdgZOjY2NmVJjzkHg2NgYxsbG7O/IAlwAlgkSKYb57KPQH7tHqn75irM4BwmEoKzdO/urZQHZCKShKQ8BkgWEYrBPdqJjSvZDIASY4wl2SfMgdtoDH+gFWRBLg5ADjLHRPK3L0wRYxKMYVzRuGaBVtbLgk7vYw6hUMq3uHXYXxEVy8yBE2mcixQie8X9yEOC2aULaNmAaiP38QpivPmd3ZzTxloUQ8rsB9+uDMAVieBBicBeIoi4qTkBnepNMh3CItI0jY5rtd87UEgIhxrA04s9zi51d8tw2lsDpD76GF/rGsMSvYjhp4Oi6MiwNB1Lq8+KjbosXTkTexrIIVhQFkLSkjUPkOf+u00Xaytvx6zY01KOystKV1Dhktrl5y5S/V07Hu2uuuSavCi290DqOPfbdOOKIIzA6mp30Oj7j+vpamGYhxH8bdD17EaMsYAyn4vDykfHt27chGs2ujsvUCl/eBI7FRhBlG/MATNPAF7/4ZVx88cWIRCKpAUG+62jnzp2uxy49OKJYvXr1vHVbnA3IJjJBrFy5Mu/1wRjBrl29GB5e4Kg+IUB8fmj/vMEmsnnIp/1qWVm/j3yw8yxFf36/JL2WhZxZoo5nubcLIjqWPcKO257ghqbc3doy1sUHe8FHhuY+gcPtGqcs/5eZSi8sHxlMFwvaHRdZfZM9mHCJCKR22/eeDpngwRfJE8N+oxB431lgy9fK1uxuRdaEglCK2K8vgvnyM7Ko8i1OnqH6wGob3RuowL6eB3bJWMQFvJ5nnUA7pFe4THPNc26yAUU27MinUswWeW4eieMjD76GN4djKPMr0CwOhRKctrJ63D4RLFb37SJV4oSAnxEcVV+OhGGlnhWigGsk1/UhG6wsPgLteH+DQX+e2DgKy5KFeNmsC26QymMJ/vnPf+K1114vSIVWFIbPfObTWa0DaeLfgIqKCphm/q6Bzc1bsz7/MlX4+vq6gsj49u3bkExqWZdzyPjq1Wvtt7CL95vnEGdKKSKRIF54YRPe//5TccMNN6C0tHTcPucbIHV39yCRSNoFgnA9fgceeJBUKneD0QWlBJqmob6+HmvWrIFhWHmvj+7ubsTj8TlvjON+YjjgC8Da0Qr9mYfzp1cQAmHo0lYRKbE7A5JxCiQtLgMtL6BIilLwzvbcLby5BRKOgC2plcWI+QhH905ASxbernzW1VcLtLJKEp58x1BPgg/02gMWpCwttK4xDwHnUrkfHkjH9S2KhwSFSCbBlq1E4PgPylb0eYoGSSiC+K3XwHjyQak8m29h8kwAcBMkFAatrnNvksPtwWXXDtmxcZFFec58a5wUjixFghNvkplTYpOukEIRtC+uuXo2OOT59aEYTn/wNbSOJlCiKrC4QNy0sG9lEQ5aUgzLafFtt/f2FOip3TMB4MxVNagK+qBZPKOgWkx5KmwLx2I9C/myjx3rwvDwMDo6uuDzqVNW1hRFwfDwMK699g8Fq9BHH300jjrqqEkqNKUUhmFg+fLl8PlUWC4eStmi20Rzc3PW4rU0GV+aSpnIT8absyrZznZVV1ejpqYapskXJUl0UiIc4mwYGq688hd4//vfjxdf3ISKiopxXQbzXRs+nw87duy0uzzmtnswxsA5cMAB+6O8vAKGYewG9wIGTUtiv/32R0lJcUHWk9dee8W1EHUeWTTAGPQnH5Bxcm4PbLtYj5ZU2IqhNY4lCNMEraiS81zTA2S1qNXZmnurLBOkuAy0olqSK+qeWGB1trpH3c21ukgAtnKDbatwWU5RwYcHIPq60xF0dmwZrWu0iaTLvioKuKPc00WiThICGBp8J33E7lTpQoYtCyRSAv3pB6H9++aMOL+3MiiEaYGWVoKUVgJmfpuP1dW+KH3gdKZflJRVNUWmMTlhIds8yNbbxaqCoDJ3owqHPG/qH8PpD7yCrlgSRT4Gg3NJcihBT1zHhx94BSfd8xJOuuclnHjPS3j/vS/jkH89i1+9tiO1nnm+je8W4MLxssviy5XFQXxznybEDPc0jvw50CL9CkOIRfU6gBCCdevyt8JWFIrOzg709u6CqvqmTKAzVehXXnkVwaCvIBX6s5/97KS2z8K2Wa1enb8DoaqqGBoaQnd3t2uE3YoVK1xVeKeVtWla2LZte9bX8866li5diuLiovmPMsux3TJVg8M0LXAuEAj4bOKs47bb/h9OOOE9uPTSSyGEQFFRZEr2CucYDwz04/XX3wBjuYsNCSHQNB1r1qzG/vvvv/AqbYF3L0IoTjrpJNe0F2f/LIvjhRdeBGOLoFW54CD+AKyWN2F178zR0GSCehgMgFTVQlhGmjBSW4WtXQai+t0f/kwWJFo9HbKFN8+eJ82q64FQxJ2Q2cWGVtcOgC2QWmdZIKEiKKs3Quiaa4QdUX3gne0Qo0NSgbb/nhbJwYI8pi5qO6GwutsXT7wZoYCWAFu5Hv7D3+MeiWjbGPhgLxI3/dpu347dqwhkugMMU5fpNOE81zOVb194Z6ud6PJWItAzZDVCACGFwU/n5sJ3yPMzvSP46IOvYiBpIKwyGLb6JgAohGAgoePZ3lFs6h/Dpv4xvDoYxcPdQ4ibHO+uq0gVO87zAH7RE2lhX98p6wUh4AI4e3UtDlxSjJhpveUKMmWBXxGamhrHKazZSJJTiBeLTZ/0KIqC0dERXHPN70DzfE8cFfrII4/A0UcfPUGF5lAUBevW5U/gUBSCjo6d6Ovrg6pm96RKMp6/hbf0cg+js7MzZ4yfZVlYvXo1GKN5bS5Ol0C3n+mSZs5FKsLP5/MhHPYjEgkgEPChpaUFV111Dd7znhNwwQWfwdatW1FeXg5KacGpIdkGSM8992z+QSrnYIzigx/8EPgiV6cIIUgkEli7dh0OP/yd0HUr57XvKPF9ff148803EQwGFz6qT8BuGzwMc9tmIB/5FRxQfDLHeOJbHcGl/1lxefDbOcgiOgrR122nNORI4KhbJls6u/l87cQC3rPTXtc8H0/KILQklD32BV26HNCTeSLoKMw3NmXkWtvxZuVLQEvL3VM8UtnZ7eO9fwtMDoWuwX/kibLpidu9gXOQYBDJf9wA3tEGBIJvwbSN3N8bWrssf1dBysCjsiW9qx9+gTBrjVSm3sob4OAIMAJ1DnwtHLK19hM9w/jEI5uRsDgiqsyaViiB5WRXg4BRggiT2ZsKJRjVTexRGsZtx+yJpqJgihzO5wCtL2FgSVCVdiGR+43dQj5nCIA3h+MoUhnqw377uEtV/8zVNXhm1zDCCptmK+9MF/3iIQe6rqOmphZ1dbUwDF5QIZ5h6NO+fkzTRHFxMe688w58+tOfwl577YVkUs+Z6OGQrc9+9v/w8MOPpJrSmKaFkpISNDYuc/UZO9vd2tqGeDyOkpKSrARRVZWC1GxFIeju7kJvb29ONVsIkTcOL3NAoarU9XaUTE7teEuFWQWlBKYpoGkauro6sW3bNrz66qt4+umn8fzzz6O/vx9+vx+lpaWp3Ofp3zYleXzyyaeQTGquAyzHUnPyySfit7/diObm5sVBNnMM4uLxOM466yyUlZUgFkvm3Df5xoRg06ZN6O7uRjgcXjz7xC0ZjUZInvQE+ZAnwbCtiGZciIoK1tAkiXWetttW/y4Zc5bNx2sTRVrbmGdbpKIp+rohBvvtwsaFeDII+E84DYTag2/iQrbjcRivPCOzj51lLROkpgHEH4CIu7QCp1T6p3d1Aj5Vqr90nvd13PVqK6uV1VAPOgoimchtYeECJBCE2fIm9Ef+U1jqy1tLhpbfDbfrQwgQVQXv7wEf7LMtPovrnqfM9AISGWyKpCwd8ltOMnzEzr9Jhu2Dc8DHaOoeNVsc0WmScmd7H8566DVwAH5KMaabqc8IqwyMELkHQqrVKiUY1gw0FQVxy7sleXZU7Pkkpb96dQd+8Wo7Dq4qwW/fuQ5LAr553Y5Cj+/Vmzvw/RdbUOlXcdPRG7FPZVFqJ46sLUNNyI+oYYLRjI6UhU7hJLyI9M1pgeH4dRsbG1FWVlZQAseWLVtAKZ3Rq2lFYRgcHMXVV1+Da6/9XQEERsfhh78TxxxzDO655x6UlpZC0zTU1taipqamoKKurVubc9opTNNEJFKM5ctXFETGm5u3IpGIo7i4JGsL70LSGjjnCAT8ePnlV/Czn/3U9pRnnhuCWCyKc845DyeeeAJiMQ2swFfYhAhcdNH38MYbb4BSiu7uHvT1yVSIRCIBVVURDAZRXl4OzvmMiHPm/oRCIbz22qt4+eVXcdBBB+TsDOnkZBcVRXDBBRfgc5/73OIimxnfj3g8jnXr1uEjHzkdum4VFN34n//8B4ZhLC7vO2XgvV3y9XJe9YKDhCPj71GWBRIMgVQ3yDgzt66BTJFtihNxkHBxFiJlk/G6RveGE3aEndW/Czw6AuLzz69ipygQI0PwHX0K1H0Ocbcv2I1SjFefh9W+DcQfkOorZTKBo2F5djV+wnEToyOwtr8JJJMyKm4+UjiI8/kMxB/MuPlSiFgc6pEngdY0QERHXDpackD1Qb/nbxBjI7ZX+m1CoIUF+AOg1Q35E2WY7XFPRGX+OX8LEeiJpDdnMwxkb5gx7u/n4BVMwuA4dXkVSlQllU1sN4jGo13DGNKNFClVCMGIZmJ5URC3HrMXVhQvDHnuTej49as7oFsc9+0cwEcfeAU3H70nakP+FHGdyjoLWUDk/Asy6dnhbMMbwzFcsakFPkqwfTSO/+zokwTaXsvSSAAby8J4pHsIRZTBynEd5JsuqjGz7dddvrwRisKgaUZOdY0ximTSwPbt2wvqQOiuQkv1+K677sLzz7+A/fbbz1WFdtIaPvOZC/DAAw8AkBF2TU1NKC0tRjJpuLbwFkJg27bmrJ5U5xjU1NSgpqaqIDIuVfjJZNxJ8ygqKsbKlSvBuTsZpxR48cXnceutt6K8vHyc75gQCl3X8Oqrm7H33nujqqoKpmkV1NEwFPJj//33w89//nOEw2FQSqEoCoLBIMLhcMo2MtsxcpRSxGIx3HffvTj44APAuXAR26Q95yMfOR3/+Mc/8Mgjj6CkpBTWIoq6kn5tDd/+9rdRUVHmqj5n2jcef/xxhEKhRdSiXHpreTxaoCpIxj/YCQUMDaSiCrS0AsIw3R9ulMLqbM9O/mz7BikqBV1SI9M8XFt4M1lwZeqAPyjJynyAKRDRMbCmtQie82X3VuMZgxT90bsBXQN8AbmttnJPa5flJ/92goey/2F2egmdpwGDTd5HhmBufmH8m3ZFhe+AI/LYfoRMe+naAeO5R+Xbi7eL+mz7+Um4GLSqHjDyDy6tznZZ0BsMLbrdUWZ6Hc3EwpGZ3jGrDyb7c09bVY3TVlVPmr8zmsR9O19I3dIUIm0bTUUB3Hrsnlg5z+Q5TeyBMr+Kg6tL8J/2PtSFAtjUP4bT7n8Ff3n3nlgWCbiS6InzSCEfOm45kneQ5OAHL7Qgbloo8/tQ7GM4orYs9f3g9rFbXRrC/Z2DGYOk6Vg4Ch4OzP1t07ZDrF27Lu9yPp+K7u7unM1Dpvx8YgwjIyP43e9+j+uuuzYvMUskNBx22GE44YQTcPfdd0MIgaamprxquCRqWk7in47xa0RJSYlNoHMTKqlAb8tJxk3TRF1dLSorC2sUsn17C0pLS1FaWjqJ0CqKgs7OTlx22aX4/e9/V9D6pGqq4QMfOBVf+MIX8PvfX4uKihIYhjEjT3Wh11MwGMRdd92VUpUtK7stSEYOy6LMyy+/HCeffDIMQ4eiMPBFkH2rKCoGBvrw0Y+egVNPfR/icXdbipNvfe+996G9vR2lpaWzouzP6oNe0yB4YcqOMJLIbAQiLBOssgakqETGybklcFiW7BqYQ+kWlglWWgFaVmlH5bnf1K3OtvnNQ2YKRHQUtKYB4a//CDRcDKG55B4LDviDMFvfhPHsIyChcJpwclnEyWqXycJAuLcrp6UVCH/+EszrG0puJ2c8djeMFx6Xbw0EB3QNtKYBbPUG2ZnSZf+JPwDjuUekNaGo9G1k37D9/JXVoMUlEK4tvOWx4gvVkr4Qrjlz3RTTS+GwObTJRYFsbxrXuW3NcGLpDM4hANy6rQc98SR8lIARYEw30FQUwG3H7IWVxaEFtUuolODXh63DEbVl6IknUelX8cZQFB++7yU0j8RBCcnpAnLIsyUEdM6RtDhipoVR3cSQZmIgaaA3oaM7rqEzlkTbWALbRuJ4cziGzYNRvDwwhhf6RvFc7wge7R5C80h83GlxCPodbb24Z0cfyv0qeuMaPriiGofXloFjfBfHpeFAmjRNO4Vj8Vg4nO5qa9aszbscY7IQr7+/f1aaQziJHP/5z3/w9NPP5U3kcMj+Zz7zGfj90p++bl1+4q+qCvr6+rBr166cBNo0Taxatcomb7lD8BlTEI8n0drampeMh8MB1xgzp8Xztm3bUlnMlmWN+9E0DWVlZfjrX/+Gf/7zXwiF/AWRMqmcmvjGN76GNWtWIxqNzoudQKrfQbz55pu4445/w+dTXIsEKaVIJnVs3LgBP/7xjxGLxVLtxxeWPMtC13322RdXXPFD6Hr+gQtjDMmkhhtvvHFhm6e4qYSKUmCyg2wGMp4Um2ANTdKH7J4/CZGIyzbF2RqoUAKYBmjtUvsVtssrb0oBXbMTOJS5Fx0okz7k0SGwplWIfPsXYHWNEMm4e/yfECA+H7Q7/yJtDk5xmKO2l1aAlle6q+0Z6xKxKERsbN5/zG2vp988EOnHVjbsK9tvu5J/eZ6MTU8tnuzqeWOcskiU1TRI5d21JT0FDF2+UVHYokwnmZ0iwnw7lkWNluV7gGYJGFz6j2fbxSEH9CTF8RVCkDQt3N3eh6DCQAEM6yaaItK2sbJkYcmzo7lWBlTcePSeOPehV/F49xCWBHxoGU3g9Ptfxq3H7IU1pWFJVieoxL/fvBM3NXdBIQQWF7Bs0iuEjJjjtmedcwFuD1643RFSTp0MbMAUAkFGccNRG3FUfTksmzwP6yZ+vKkNPkaRNC00FQXwjX2Wj/PCO1gS8EFBHjEk89pYzOPmVPOQUixdujSP91feFFpaWpFMJhEIBGZFXZPKcgLXXHMNDj74j3kJSiKh49BDD8Zxxx2HW2+9FevX50/gYAxob2/HwMAggsFATmJTSA6236+is7M3ZxyeQyLTLbyF68BleHgEO3fudFX05ef6cemll+GQQw5FZWUFDMPdi+uc24qKClx22aX42MfOnD8xi0srw5/+9CecdtppYEzJe15jsSROP/3DaGtrw/e//31UVlbANBdGwZLbE8eSJVW49tprUVZWltPL7UA2zgngzjv/gxdeeAHFxcWLS312SF4gKAdubk8mQgBTAx8dlqRRpH/PapdlvFHLTdL5cC/EYK6229IeItM8fACP5o6noxQiEZNpHqoq/3Y27612SoasbOfS4ywEfMd+AKGzvwASCkPEou5NQywLJFIE46WnoT9xnyyec849IVJtr6iWqqyhF7b9895cww5B6G6fUCRIoKze07aSuDzvfD5YuzphtW0F8QXePskbGccv1STH7bvBGPjoCHj/Ljvib/ER6Bkr0CLjwYWMIsJxrbwzf4eMZkMAYroJrYDXpGLG90NJ2J/sGcbmwSiKVYZhzbFt7IVVs0Seha16O6R0OiSaC6Dcr+DWY/bCUfXlGNYNlPtVNA/H8MtX2u0aBpFS2QmAbSNxXPL8dmwfiWP7SBytY0nsHEuiM6qhK5ZET1xDb1xHf0LHgGZgWDMQM0wkLQsGF6mca0oIFEpQrDJ0xzTcs6PfVrXTn7N1JIYwYxjVTZywtBLLIpJoTXwDWexjtiKd/doY10Alx3wx7ipbeAK9ZEk1amqqXFU257Q3NzfPanMIGaFXjHvv/S+eeurpvJ0QheAQAjj//PNRX1+H2tragor+WlpaoOvZSZAQAoFAIFX05/Z9oxTYuXMHBgcHc6qMlNJUO3B3ZZxh164eVzLuEPJgMIjW1lb88Ic/hKoWphE4xPSEE47HWWedhaEh2VZ6PlTocDiMTZs24e9/vx2BgJqXTDoWnW9+8+v43Oc+h97efjDG5l2JVhQF8XgckUgYN998E9atW4NYLJm3cJAxCk3TcPXVV9vLLpYMsvGklZZV2uqoO3kTmgYx2JdWfQUHVD9ofdP47oTZSLqigvd1g0dH7ZxbMflmQhlofWP2LoWp5bjMVO7vgdXXBcItCC0Joeuz9KNBJOJSfR0dgTAMqHsfjMi3f4nwZy8CfH6IZNKdPNsDBhGPInHjL2EXPUxW7usbQVTf4s1DttuHWz1d6XPOZdEoa1wl/edu51z1wdqxTaauUPbWz32eSOQIlUWiEHnTafhwH8TQgB13t/h2R5nRTcaNPeRVpGXM3IhuIGFaiCg5oo5saTPTnjATkvvP1l4ICIwZDnneG6tmybbhWBxYxrHhtsBKpn6VYUQ3MaKboCklGVheHMx6FopUhpqQD1uGY/BTCoCM+1xHjCf2/6WtxgIEJDWSIkTaSAxOsa4sjI+srpEXip2UsqEsjH0ri/BS3xhKfAruau/FBXs0YHlxaJwqDgB+RtNpGoVcGxNf8acGPmTBvzuO3WD58uUoKipyVdkcn7HTwns2X09T6pCPq3DIIQe7khXGZKHjgQcehE9+8nwEAn5YligggWMrOOc5i/5kHF4jLCs/Gd+y5U1oWhLBYDBrAkc4HM6bwOFkare3tyMajSEcDrnaV5w247fc8hccd9xxOOWUkxCNJqEoLO+x1XUL3/nOhXj88cfR2dkJv98/52kXzqDkyiuvxHHHHYeysjJ74EVzXotCAImEhiuu+AFCoRB++tOfori4GIqizIua6zTbaWhowA03/BEHHLA/otFE3kGHoz7/4Q/X4X//+x/Ky8vl9nJLtjA2dIhEfGFb9tr1OaS8yiaE7iqZSMTAhwdAHPJot92mS2rdc4whyTHv2gFoGYV0Ex6AxOcHq8mXWCCJCR8dBi0pt+0es3jXpAQkUgJaXgnWtA7K+r2hrN4IKCpEbEzuY75zJjhIsAixqy+Htf1NkOKS8ckTdroFrW+017UIGVPqrcEARP8uEGeAbpqgVbWgVXV5Cijls91q3Zq+Nt5OLY+5BRIMg1bV5e8yyVTw7g4IPWEXWi4+pX4GBNr2qGa0W3ZLUpg0z842HjNNJO3XjxPf5juNOgBZ5FfsU2T0nBBTUlvkZxF0xpJ4tGsQlhBYHgni1mNmkzynP+OBjkEkTAsHVZVgvyXFGV+bwqgzJQS7EjpOv/8lvDoQRVXQh10JDe9fvgRf2LMxtYxDeIUAqkN+3HDURvyrrRchxqBSCpUSqIzARylUSuHL+H8fo9AtDkKAIGPwM4oAo/DZ8wkhKPerqAioKWVatl5n+O5+K/Ghe1+Cj8r9/fGLrfj9u/awMz9JxusNMvlNxRSnWCS3UdkxzcKKFU2u3dWcRhzRaAJtbW0zTuDIRkCKiopw//0P4H//exKHH36Ya9qBo3JecMEF8Pl8roo4YwyWxbFt2zbXDoS1tbVYsmSJa9dA52+3b2/JWhjnrKuiogKNjU0wzfzf6ebmZmiahqKiSEENVxRFxSWXXIKDDz4IpaVlMM38Vg7DMLBkyRJcfPHFOOeccxAIBOZFhQ4GQ2hpacGvf/0b/OAHlyEWM13FvDSJ1nHRRd9BTU0NLrnkEkSjURQXF8M0zTnxFcvW4hy9vb048sgj8Zvf/BorViwviDxzzuH3+9DZ2YVf/OJXiEQyoviYAnWfQ6E/ef/CW7rs6n9W35gnWsxRE7dDjNleXgAwDNC6RpnAYRXQCKSjLfvDgUj/MykpB62shnDrtkdlN0O2cgOKf3zT7B9DymTUHFOkb9c0ZM6xlnCJahs3qgUpq4B21y3Q77tdFldOPLacAz6fzLvmC9SGvIBrgygqeG83RGzE7p5IIEwdpKCiUbkOq7t9t7AuzvJDFDAMkLIloJUFJMowKpvkFOKF320V6Mx2y1O5DokkWHGDoyeuY2kkOI5mOs1DOmNJ/OjFVjy7awRlAQUfX9eA01bVTCnSjUOAgeChzkG8ORzD/pXF+PMxs2fbcLbl79t78J1nmtGT0EAA+CjD2Wvr8IODV0Ol0o9G8urOwEDSwFkPvIzXBqKoDvrQk9BwdH05fn/kRgQYnUTGnUHsPpXF2KeyeHYf7hlNXBiRXuoj6srwwZXVuLW5G1VBH/7V2osPr6rBMQ0V42wrHEh7o6fzMBcC43vFL+R9UyYgrF+fv4W3qirYubM9ZyHebKjQuq7jmmuuwWGHvSOnUpm5TaFQeByxzUX8x8aiOYl/pgofiYSQSOgFxOFty9vCu6ystKAW3lu3bgOlpKDj6VgjmpubccUVP8YvfvEzGEb+yDdp5dDw3veejLPPPhvXXXcdampqoOv6nF5fjrJ//fXX4bjjjsWRRx6ed2DkNKGJxTScf/4nsPfee+Gb3/wWnn/+eRQVFaXU85kq6ISQlNVidHQEfn8AX/3qV3Hhhd+CqvoRiyULsrs47e0vu+xydHV1yuQNAYixIfje/T6wptUQ//2bzMRdSLXJskDCxWDLVtotoqkr0bbat0HEoyCREikWWBZoVR1IMCjVdJLbswxDh9Wz015mcgdCYZpg5VVSnbfyEQn52huKiqnbYvIVawsIQ5eRc45QQilACiTPJeXQH/sv4jf8HCQUye775RwkEAarrgOMRUqahLCV0Z0QyQRIkT/1oKQVVSBMmSQkTRyIiGQCYrB/fgo9FxmBFpYBVl0LEilyJ8aplvRt42sLFhlm8J5MpP4rREEUE+cJgBEgbphoH0tM+lsCoDum4dR7XsL1b3RgRzSBF3pHcN5Dr+L6NzpkGkWBxIQSAt3iuHbzDqwuDuGWY/eeNfLsFNfd2daL8x/ZjDHdRIVfRZlfRVih+O2r7bjo2WZQUtiD3+ACX3jiDTzdM4LqoA+9CQ2HVJXij0ftibDKUp7nbMMZpyBwqj88x4/I0gHRsVNcuN9yVPgVxAwLI7qBZ3qGJp13nuFjnrb6TBbHN0eqZ36sXLk67/2VUmk3GB4emZOEAccLff/99+PRRx9DMOjL+9qec+66HY7PuLu7227hnbvob/Xq1bJtew6S4xT9jY6OuZJxJ5va53O3Hch22Rzbt2+HorCCj6dhGCgrK8PNN9+Ee++9P5X0kX+AAiSTBn7wg+/jhBNOQE9PNxRFmXOfMaWylflXvvJl9PTsgs+n5iW/hBAwRhGNJnDQQQfijjvuwGWXXYaSkhIMDAwgmUymcq2p/WapEMIs18ugKAo45xgZGUE0GsNRRx2Nf/7zH7j00otBCIOmaQW1qTdNE+FwANdeez1uu+22dGyd/Uo38KFPwupoSz88F+yJSCEMDax+mVTJDM1dQQaBuf2NtEBACMCdRiCqi43Ctn/ExmDt6gBRcxQQWiZofaMsNuMF2iO5JQcg3CroR6SWd/sbnibNjBVusbFMkNJy6M88iNhvLwahLHtes6220/IlICnlfjGSQHnurM62Ca/LOeiSuuwDocxzQwigJyFiURBK317+Z0IA0wKrWSqvZ7d7MaUQugbevROgi3egMTOjmchgw5lFYBPvMXYB3+RlJFHbOhKb9AAmBLjixe14fWgM9WEffJQgojKU+xX84IXtaBlN2KQ0//2EAOhL6qgPB/DvE/eVTVL4LBQM2uR8WDdw6XPb4KMEfkZhcgHT4uAQqA35cP3rHXi8ayhlg3DbzkHNwJPdgyjyMfTENexZXoSbjtkLZX7VVrrdBwpsGj80x0+2w+PYF5ZFgvjBIWsRoBT7LSnCqStrUgTbgW5xWScw8bxnia6bND91XS38dyczpaG+vg6WJVybmADAtm0t0HV9zgiXs03XXPM7cC7yqtD5tiPtM27DyMiIS9EfSbXwdrNvyKK/PvT29uZMzRBCpDK13ZRxVVXR29uLjo4OqOrUM7Uppfje9y7G4OAgVDX/gIYQCs4F/P4AbrzxRpx33scxPDyMsbExu1U6m/UfRZHkvKSkBG1t7fjmN78FVWUFbS8gC/pisSR8Pj++/OUv4oEH7sdFF12ExsZGRKNRDA4OIh6Pw7KkjSXXdjgk3jAMjIyMYGBgAIqi4D3veQ9uueUv+Nvf/opDDjkY0WgSnPOCOg3KzpVBPPXUM7j00ktQVFQkBwZMgYiOwH/Kx6AsWwmr5c10S+eFfMgbOpQ9D5JKqVvMlqJAxEZgNb+a7vrnFP05jUBcrLCEKeBD/RDDg9mL72xPMKuzPcGFHhdCpvRDCl12aoqD9DyXVkB/+E7Efv5teSgUJbv6bKvttKoWNFwk1Xbkj7Cb1x/7pAjTkNnEToG8fZ5IUfHk9gWT9pNCWCaEnlxYn/+CqPfylNKGpjwvO+xGNcOD6Rbei3SgoczWcUEWYiQmPAgnkyaZw/zaQDRFvhw7RGcsibvb+1DqU6BZMk2AC0ClFH1xHbdv78HX912esme43UsAoD4cwG3H7eO8bZHtpWeqStoK9n/b+9E8EkO5T4WZoRjJxgcEFue4aUsnDq8rQy4Th0NMlwR8OGttA67bvAOHVpfiD0dtRHXQJwk/XRxDckqkCv2RVTU4sq4MIYWhxKfY82RiBwDo3AnOE5OywsXEa2TStZNBogmZLE3PM4GW3t+6ght+NDdvndMNdlTohx9+CI888gje/e6j8r7yLwTNzdtydtyzLAuhUBjLl6/IS6AJAVpbWzAyMoJIZLJn2SHGK1cuz7suRSHo7u5Bf3/vlC0xjpXj9dc34yc/+Sl+9KMrCjpOlBIYhgWfz4/f/vbXOOmkE/G7312LV155GcPDw6n9EbNqMZJPX0VRcNNNNyEQCOLKK38CRfEXVPfh+JOj0QSqq+vw9a9/FZ/85CfwzDPP4oEHHsCmTZvQ1taG0dFR25Iy+WnPGEVRUTEqKyuxceMeOOywd+Jd73oX1q+X2efxuG6fk8KuM9O0EIkE8frrb+BTn/oULMuS1hIQiNgolL0ORvC082H1doIP9i78w9LiIMEI1P0Pc++SxjlIMATjjZdgdbRKAg0BcMiiv7pG91fUggOKCmtXJ0RsTDYTmfi2gUsiQeub3BM4ps9l5urmJI+HoiJx6++g/fVamarBmIs1Ryr3tL6pMGsDIe6JH3NCAGWnQSTiss27k/FNCEAoiOp3J4bjvudvM/+zc9UpivxuiNz9A6TPXIE10As+Opzj7cxbhUA7ozMy9S+wc4/wU5ImTTY29Y9iUDNQZNsW0vcUDpUSPLNrWN7wM24qwia14962ZPyfs36HAGZfbopvcwA80NEPIrJ/5S0uEFAonusdxlDSQFlAzXnzIrZH+rKDVuGctXWojwQQYFQSdbq4vnCOZaQ25E8r6GT8ZTGmm7bins79znr9uN3QF8H3xvH+rlixAsGgz5WAUcpgGBaam5vnxP88cbssy8JVV12FI488oiA1MB+2bt3qOoioqKjE0qVLYZo8L6HbsmULDMPIWkDoFEOuWLGyoGi91tYWxONJlJRMPTPYSeW4/vobcPzxJ+Coo44smERbloVYzMR73nMCjjvueDQ3N+PNN99EW1srxsbG7ALJORikUorR0VFs3bod++67FxIJvWD7haIoMAwdmsYRDhfhhBOOwwknHIdEQkNHx050dnajp6cbo6MjMAwj5e+ura1DWVkFamtlm/aqqiWpr2g8rqV88oXeMR3luaWlFWeddTa6u7sRiURgcQGYOmhJBUKfvhAIBMG3bR7fVGNBlAEKEY9B2fsQKKv2yNNNTwCqCvPV54BkAijyS1JgmSAlZaDlSyAsl2YaTgFhV3sOb7MklCRkJxZY1qxyLjIXxNomx6SoBLx/FxJ/uhL64/eCRIrHzXcjxayuKW8BHlFUWAO7EP/9D+e5wEy2eIdpgg/sShM7x+voy/P2hBCpyvv8IOEIRH8XAB/eFj5op0lOuFhaXfIllSiK9D8bWv7junsSaDJRYs5yfyDjvGFOFnPqC2yrruV20kMmdowm5KtpyIvOiZsQdk7xrlhyUgMWMoFQF3rbcEQknudCJkinXzj2DZ1ztI0m5HaICS3N7eVUStGX0LFtNI4DAyV51SQBYGVJKHVY6SKtQE1ZaMh4kdgh/E/2DKcIEMnmecs4ViTrTXxxFRGuXLki7zKKomBkZAQdHR1z3mHNIaGPPfYoHnroERx33LunrUJTyqDrBlpatme1XDgEuqGhHmVlMtGikLbbuWAYBmpqatHQUBgZ37q1GaZpTNsSQ+zXrRdd9F3cddddCAZDtvWF5P07xkgq33jt2jVYt27NvF13hmEhmTSnPDhyPMxyAGCkFOpVq1alLDjun8tTpDldRDi1QUskEsSWLVtx7rnnob29DUVFxbLhCwGEaSB8/rfA6psAQwfv64GIx2Vx0UIVENoEx/+uk6S6mIznKJKz/ctjozCef9zOLOa2DcGQjUBKyu0CROL6KLI6WrNHmRFAGLKpCCuvkgV886BaTusT7MQMEgwBhEB/7B4k/nIV+K5Ou001z38P5xzwB0Dr8rTwthuR8K52mC8+CTjWmflSjeyBD/EH0ttIZG44DF0SaZFnP1UfSCAIwXnKBfK2gGWClpSDVizJn04DAqtzx6y/eVlEBHq8cjhxmo0QkVyj3CwXkCXGdf1OrVvYRCXz052b/LaRGB7vGkKpX4GfUYQUhqDC7ClFUGEp36+PEijMjnajVOZST+P2kTAtDGuGTAfIcTwYgLhpYcxOARAFfE+5vU/Zrh0xvVM14Z9yC2cqbGdun2O/USnFUz3D+HdLD4pUFZbzujvHteJ+7YgFf9nlKG+FJXBQdHV1oK+vz7Vj3myq0JwLXH31VXjXu46cVmMKJzmkv38QO3d2uBb9rVy5EoFAPhWewjBMbN+ePQ7PSRFpbFyGSCQMXTcKsMRsA2Ns2seTc45IJIKXX34FV175c1x++aUFRa85cPY1kdDmte10oYV/+Yh06n5VwPY7RYTTeaMhhIBlWbbn+Wl84hPno7d3l02eTanyxsYQOv+bUN/xboiRQZDSClgdLWmhZCHV53X7QD34XbLLXq54Ni5AwmHozzwMq21LOqOWUMCyZNttn0+S3jxpDHxXZ3bLAiEAN0GWVAORiMyJXixEQtjNYgQApshugkLAePNlaP+6SQ4qFEV6ggt5W0TsYslwMVi+eDNpHgfv7kh/Nl+ALpaTBnlCxvqJ/MeO+PwgZZX2sXmbWDkIlR73mgYgEHKP+rPTaXhX28K+kZpbAp1WCB0VclKKQsaOT7xpC7vFNAAMacakNdeH/XIwN8EzS4S0RVQEfJL4ZnzeQx0D+PRDr6I0IF+LKJRCIQSMEqhUEmfF/ndIURBQKIKMIcAkuQ4qFAFFEu+woiCkyt+FFJmTXBvy4+iGynGkkziuZpGudhNZPOBAumKTjBsoiKzF1+kmIum/GN8MZXqyApmZ1pBXkR5MGrinvQ/ff34bdC7gpzLObiKBFzm80OOsNWK6I4bZJqiSfBXi/QWAtrb2VB7vXDe1cLzQjz32GO6//wGcdNIJU1ahnXixzs6dqaKxXEV/q1YV0jVQxcBAv130l52My0ztFWCMpArzcg1cEgkNbW2tM1b0TdNEeXk5fve73+Hoo4/GUUcdOSUS7RDa3Rlzuf2WZUFRFASDPvzrX3fgi1/8IpLJJIoiEZs8M4jRIQQ/9n/wn/xRiNFh6WO1TFjdOxe+qYQA/KeeC+IPyOYgbvnGAtAfvccmUiRDobSkDcGtw5ztpeVjI+C9Xdl93/Yrb1a/HETxQSQS+bv8cZ71ti4EQCjJHaeXjyg620apXIeqStWdSB+7/uyj0B++E8ZLTwFa0ibUKIw82/sqDBOssgakpLC4PrOjRZ4EJz1k4RmijCzM+2iVMU3Kmj1hPH4P3jYgALgJWrtMDi4T8RzXs91cKBGXbzDeygQ6ozH3eOtC5jT1DSaT7A0QAgol6IlrMLj8t/OA3LuyGBGVwRIi7aAVAoQSGJxjr4qiFAF10BPXUBJQUe5XYIq0Ui2EgM4BwS0IW7ETRJdTyGI/TggEz27iYARIWAKrioN45rTDELG7DwkAYZWhKuhDy2gcATZ5X4kQMAUQURkqA75J5JVNvU1hyibB7X3kGf+fmjqDG6eMTwCmELC4gMk5DC4LvVYUhzFb9uoLn9qCO1p3oSuaREBl8FMiyXOuayPPVMwd158SDMNAXV0damtrYBg8L4Fubm7O6v2da/zud9fg2GPfnVJqC/38tM+4FfF4HCUlJZOIv2NPWbNmdd51pYv++rMSaGfb1q1bl3fbVFVFe3srOjs7Z03RZ4zhy1/+Mu64499YunQpYrHEvLTtfqtCZk0LRCIBRKNxfO9738V1112PQCCAQCAgC6sJgRgdgv+D5yFw2qcgRkckGaMUIhEH7965cMVCTIEYHYLvmFPhO/AId/JsFw+aW1+B+dJTtvpspZRpKD7Q+mV52m4LmRc80JPb923fA2ndsvytbO3ueCQYznr8CCGAlpTJD1Mh0UJIMszs5AxDt1XzXbA622FufgHma8/B2tEi1fJQGAgXT0MRlmo7ra4DCYTs409zK5m6Bt6zc/F0K7RtHaKvK60muqntpgFl9R4ggdDkzpNvVTgtvOubcg70Utecqsj29sN2C+9FDGX2Dg6yxpNhohqd2WhDCPgpQctIHH0JDXXhAISdxLG8OIgj6spxZ+suVAZ90C0us5+5QFChOHVldYpbOUThlf5RQAAmF+OIdcoW4MTxMFs7phin7EKwSd4T5x5YxAFTyJg5h0A7KRzrysJ4vGsQxKlMz9hXQgh0k2NZURCrSsOp75CDP76+E9tG4mAU0C0Bg3NwAZicyzg8IeT+cAHDIcCp33GYzrLO74SAYZNk51g6JFtwSayFsJVvCPznlAOxobxINgqZBuFzWpV3RZP485ZOJAwLJX4Flhhf0Jnz2nCbigkJHguk2Env71KUlZW5JnA46l5zc3Oqkch8wPFCP/HEE/jvf+/Fe9978pRU6MwW3tkamjiKcXFxMZqalhdU9NfSsg2xWAzFxcVZEzj8/gCamhpdFX2pTANdXd0YHh6G3++f8THlnCMQCGDnzp0499zzcOutt2DJkirEYnGoqgoPUyXOHKFQEJQCTzzxJC666Lt4/vkXUF5enrrvgHNASyB4zpcQ+MB50h7hdFKlCqyhXeCD/XZXt3n+slMGkYyDNaxA8GP/Z5PMPO2uCEXyzr9AJOIZNgXbBxsIgtYstYv+3IqkGKyeDrmObKRTCED1ycQCt0g3IUB8Plid7dAeukMmQWR+RwiB0JNQDz4K6vp9ptQmXQDQbr8BfGAXwDn4UB94XxfEYD/42IjcR58PJBiEU/Q4LUJI5DVCG5bbjQfytE6PjoL3dtve88WgTkrV1NrVCaHr7tcPoRCaBrZ0JWhdE6yd20D8wUXZpnp2DxEHfH6w2mXj39pku+gYkzURsVE5yFjEx2aGRYSZJGeKCrTdCMVHKXriSTzfO4JTlgdsrVl6c79zwCo81T2E/oSOEp8C3eIYSOr43kGrsd+SEjudQ35GZzSJV/rHEFQouB2R4ihd2SL0QNI+40nK58S/IzJurzeu4fWBKJZFguPI4YmNVfjj6x3pDOOMdVEACcvEu+oqEGBUNl6xfRjDmoHvP7cNnbEkfBM81CnCP84LLduYpGwj9uGlGctlCrYk1flQpOPz7PuTyigGEhrubu/DHuVF4NO+dcj9ebCjH6OagfKAD7rTLjrHcS1Igca4U7VgcLy/q1athKJQaBrPQUxlNnQioWHbtm3z4n/ORuCvueYaHH/8cWCMFqxC5yP+mS28a2trYRiWC4GW0y1btmRtG+6sq6SkBCtXrrL7M+Rv4Z1MJhEMBmfFEuMMBjZt2oSPfvQM/PnPN6Gurg7RaGLOm6Xs9s9BpzmSEAgGA6AUaG7ejt/85tf461//DssyUVlZKS0bTEm9qg1//lL43v1eqTxTkiacqiIjwWIj858BTahMzWAKQp+9SLbejo3ltkpwDhKKwHj1ORjPPgoSjqRtCoTIZJGKOrkew8h3YwHv3JF9fwmRUXCRYtnMxcoTh+cLwNz8ApK3XgMSKR1PxikBNA3Gi/9D0Q+vl2TNKqAwi3PQUARQFSRvv16SfEAq3UyRajMhUkGZKcGxibGMNwPcMkIIU2EN9kGMDi0ef6ydDCIG+mQkYTDPMbZMkOJS+I4+BYnrfiI9wW9lOB73olLQJXla0ttvU6zOVtmNMri478V0tm+u2VVEN3VagHOBv2/rThFHSqRvdkN5BH8/cT8cVlMKQoCKgIofHroO3zlgVaqpiFNkdndbL7piSfgotTn9NBRP58uAtP+YZPzO4ByPdw2m9pfZpPCI+gocUVeGwaQOH0sH3jNCoFkcFX4Vn9hjqfOmB0468gt9I4gaJurCfpT7VVQEVFQG5LTcL60o5X4VZX4FpaqCEh9DsaqgSGWIqAwRRf6EGEVIoQgwigCTzVz8jNgFkgSq7f1WiNwmxe6mFPEpuHVLJ4Y0Q1LzKd6LhE3pNYvjhtd3QrEzr8k0jrvI9tYis0HPAhIGQghWrVqZ53kjC/EGBwfR3d095wkc2dTASCSCp59+Gvfeey8CAV9BLZwdn3EsFkdra0tWldchvcuWLUv5unORTOfX27a1ZPXbOg1gamtrUFVVXVB77ebm5ilZUgqBaZooLS3FSy+9hPe97wN4/PHHEYkEoaoqTNOccfvrtxpp5pzDNGUTllDIj3A4gJaW7bjssu/jxBNPxI033gifT0UoFJLkmVCI0WHQ2qWIXPQb+I5+L8TIsK1+ZpSTMwbeswNC16bn0Z3JQ90u/Ap+4utQNh7gTp5t76owDCT/9geQiQTJThZhS2pAikry+HgJYHFYnS05liEQlglaVglaVllQVJvVvRMkUgJSNOEnXAyypAa8oxXJ//cHmZRRyLVNKUQihsD7zobvuA8AlIIUl8h8ZyfP2bKyN0WZ+s0LJBAErV1qJ5e4EG1VBbeV+0XTiMQhfYO7wHs78ivjTB5b3zuPk28rtHm+9hfiEJkmaMUSkJKK/C28uYDVtQO7QzzJjM+aSHltx8fyZ2sgl60mzOICRT4F9+/ox6a+kVSLbgo5uN1vSQnuft/BePD9h+DRDx6Kr++3QlaI2xFqBARRw8L1r+9EgNGsPuasrcTzzM9M/SD2tgQZxf07+xA1zNTny5g6givesR51YT/6E3pKPY4bJkYNA5cctAarSsLSJmFrwQTAf9v6EDcscJG2ZTh2DVNknzqttydPJ/iiRVot4kh7peF4prlAgFI0D8fwq5da7QYoU7tgTc5BCfD719rxXO8IIqoiLSMzON7jrh0BuOkR80UeFEXB6tVrwbkFy+KwLCvrDyEC7e1tGBgYnPMMaDc1+eqrr0EioaWsF86r9mw/sjMdQW9vP7q7e7ISf4dAr1ixUhZIG4bLMSCIRuNoadmes4BQ13UsW7YMfr8KXddT2zH+h9vETaC5eVuqpfRswjRNFBcXo729Daed9hFceOF3sGtXDyKRIIJBv6wbMM2c+7o7/ow//2KcojzxujBNM3X9h0J+RCIBGIaORx55DJ/73Bdw3HHH42c/+xni8TjKyytS63C6+fmOPgVFl/8B6ob90gWDkx4IBFZn+zwrz/Z7uegogud+Cf7jPgAxNuRepGdZIOEiaPf9Q2Y/hyPjiagdZUbrmmRRIPK08E7EwHd12QkcfPL2mSZodb0kvG5vXWxPsNW9wyaj5uQ23IYOEimGdt/tMF54QkYFFvImRwgIXUPoo/8HUlwGkdSyiByzpE4Wl8vsbDN/B0LLyc5eTAkWjAHxGMw3X7a7Lbq2I5Rty0srEHjfWXZXwrfwWy8q3/TQmmUy/s/tPk6J9Lh3tRVwHBceM/NApyyqIpXRnDlNFYJlvJoXWaaMEMQME5c+uxW3v+eAVKIHJelotNW2f5hneHUtwaFQil+81ILXBkZREfDBFLm3Jdfnu80HAGErzSGV4c3BKP7b3ocPraqFBemB5kJgQ3kEd5x8IL76+OvY1D8KzgWWF4fwzQNW4oMra8HtPGfHNtIZS+JfLT2yUJKLGW2j63znRphlniUESvwKfvtKK/arKsF7l1fDtFucu2bZQ5JtlVI81jmAHz2/HcWqAssZvMzGvmQh2PP/5omkkhv22GMPUMpQXOz+uq2joxOJRByBQNmcJ3BkU6GLiorw9NNP4+6778YHP3jqpAY32cQTQoCenm4MDQ0hEAhkLfqjlGKfffYGpRTFxWHX7ZBkvDsngeacY6+99rK73rkfT03TsXPnjjkbkFiWhWAwCCEErrrqKtx111348Ic/jPe9731Yt24dgsHgW1RVzvwRdnkImSTqWZbAwMAA3njjDTz00MN46KEHsGVLMzQtiUgkgoqKihTZThG6RAzKvoci/KXvQyRiEPEcyi4lgK6Dd++Yv65yVEbNCS2B4HlfReB9Z0OMjbgnbnAOEgiBd7Qg+ffr0rF1We6MrL5Rqoku/BkKgxjql804FHUSfwYBYJlgDcvz2xQYBRIx8F0d7kWY9k0gftOvULxqI6CqdjEXcT9WWhK0oQnBj3wa8Wu+D6gls1v4RgiEYYAsqQWJlMgs5Tw3LJmdvcgUWyGPl/n6S8ApH8tvkaEMIjoG//EfhPHqszD+9wBIcak9MHir3Wxgt6Rflp8UU0V63Pu7F30Cx4wJtMh2V842dZ0nldUSn4IHdwzg0mebcdkha2SeKGybRAaLkiRUEmmFUvy3vRe/2tSKEr8qyXO+z5vqNOPfspU4wVWvtOHk5dV285T0Nq0ti+Cu9x6E1wfHoFkca8siCCkMHOkBJheAQoCrXm5DdyyJ8oAqCfRsbnOBx58DoJA2j8889Aro0Xvh5OXV9uDEsbCkK8CFHbnHKIFCCB7rGsC5D7wEU3D4KZ150eAkdUMs+BfIsiyEw2Fs2vQiNm/O3TXKsjgCAT8efPDBBY06c2Lkfvvb36K4uAihUBjURd2wLA6/34+HHnoopSBPJKpO4V1/fz8eeuhhGIaZdZ2OWrlt23aMjIxkJb2cc6iqikQigYcffgS6rmc9Xo61pKurGz09PXOq6DvKdkVFBfr7+/Gzn/0Mf/jDddhzz414xzsOQ2NjI6qqKmeUQ704RDIGVfUhFAqiuLgYiqKAMcVW9wWSyTgSiQRGRkaxc2cHWlq246WXXkZz81Z0d3cjkUikkjVCoaBt6zAnk2LTgLJivfyu6Lp8aGZ7eDAFPB6F1dMhiaSYY9sMU4BkHIIxhD53CfzHvE8q427k2a4kF4QgfsPPIUaHs2cPWxzEF5BFUq6eZemXNXu7gdhYdt+34wmubXS//3EOogZg9XdIe4wb4eAcJBgGb9mCxN+vQ+gTX8/+ViCLsiqiI/Af834YLzwB47lHZWfBWRMH7BbetUtBfH67iDN3vJlIOvFmDIvqFT+3QPxBmFtfhdXTIfOs8w0G7ESO0Llfwdj2N8AH+0ACwVk8touIQRMKWr/c3RvOZZdGPtgHPjJk3xPeygq0HZJGBCBI9qYYQJ7GGbYNwuQcpX4Fv3ppO0zOcdkha6E4Lb4dH6xNVqlNpP+5vQdfePQ1KDSj+QgKb9hRyBQZ/7a4QFhheLZnGFe/3Iav7LcCBudQCR2nlm8oL0pfExmKuWlH9T3XO4I/vr4DJT4FFi/gGM1ginzzhAAjFCYXOO+Bl/GZPRvxf3s1odpu0T1RPQQBRjQTf9jcjitf3C5bsdvFkZjtbV/g704603gA5557bkENKBhjKCoqmnf1OZMMBoNBvPnmm/joR88Apayg/guUUoTD4aw2CZma4ccPf/jDgvaLUpozMYNzjnA4jGuuuQa/+c1v855kQgj8fv+8FPaZpglVVVFRUQHTNPHMM8/g8ccfB2PsLRFz5zRIkVnNISiK3C+ncFTTNCSTGjRNg2HoqePh9/vh9/sRDIYgRNrikVPaZor0s9qqXK5nB2EKrMEOiBGnIGyudpxKEjw2BFrXhPBnvwd14/426WT5RtAgJeVI/Pm3MJ57zFYJs+y7sIBgGKSqPo9nWZJjq6cDQkuC+AKTFV0uQHwBkLqlcl3UbV0qeF83RHzMRRl39sUEKSqBfs9foe7/Tqh7HiTfDlBWyI0FwbO+AHPLK7IJBmOzQ24IAMHBlq5AvteeRFFgjfRD9PfMf8FpQWxKhRjshfH0Q2Af/DiQczCQob7rGmhFNcJfuQLRH3wBSMRlUeFbRYkmSEU/spr6PIMDee+wdnXI4xCKLPp0kll9KogcU7d5mVMuBIp9Kn79Ugte7h/F1/dbiXfWlaeItIPm4RiufqUNN76xEz5GoVCSUj/FFD6vkOnEf1tCoNSv4Irnm7G+PIL3NFXJDGvbl+2ozIBIebUzyfPOsQQuePBlSbwVaXtARnvwud6HrD5vLq0wTAC/2NSCf2zvwQdW1OCYZZVYVhRCxMdgWALNQ1E81TOEv23rxtahKCIqg5pBnmd72yeS/YVEKFRYpbTjJ10MxH+qSSBuyzokulAi6+ZXFkLA5/PB75/5uubi2DmqaiQSSZHL3Vl5zraPyWRiUjMjSikopQgG/QiFgqm3EZxzu8NgAQ91LkD8fvm61jRdCsI4oKoQvZ1AfAzIR/6mN2KQxXDJBGCa8B15EoJnfxG0bAnEmK3YupJnE6S4DPqT9yP5jz/aymuWbaQESBqgdY2gJWUyNSPPg1J0tmYnjLb/GSVloOVV9rpcvieMyMQCs8CudvY5Tdz4KyiX/14eg3xWDiKPIVu2EoGPfBqJa34gW5XPBsnjAlD9YLVL8+RHy+YzorcHPDqavfnMwn+xANUH/X/3wX/ChwtLCaEMIhGFsmZPhL95JWI/+xbE8IB9rb0VSLRMpyHlVSAVVRCmnntA6ETYdbQWlhTzliDQ+WLsMqLg8jbOsG0F5X4V/+sawNPdg9irshh7VxajMuSDZnK8PhjFi73D6EvqKPGp9gBneo06Co5Tm7CN1I6n+8QDL+E379oTH1xVmyLXyLiNOaSe2ikYW4aiOOe+Tdg+EkORT0m1uE4dx3nah8x9QYr0y3NY5lexK5bElS9uw1WvtqLUpyLiU2BYHLviGpKWhaDCUOJXUwVHhZ7fKW9z6vpaeOxuqQxzQfpmc527Aykdd32/xZArI9wp3ASmk+cryR8pKS2M/IHA6mqHMM10zOZsgErFGbouM56XrkDgw+fDd/gJEIZue7ILIM+RYphvvoz41ZeDKL4sskTqAyEsC3RJrVTNEtHcHl37tb3V2Z5DnScyzaO8CrSk3E6lcFdmrc62qVzUIMEwrG2bkfzHDQie/aV0JJz7BQMxNoLAcR+EteVV6A/8C6S80ibuM/gecwskGAatagCMAuLNejoALQGoxYuQQEuvvNWyBfr/7of/2FOlvz7fWw4qbTLqhn0RueRqxH97Kawtr0gS7SSe7LYDeAJhWWBVNXJ/TCP3PcG+f8iupLtHKsmsKNBiOo1UXOLMTAARVaYBvNQ3iud6hlJ1FgqlCCsMZT7VbgYytfXPhn+YCwGVEZhc4JMPvISnuwfxhX1XYGkke8GRyQX+1tyF7z29BQMJDcWqApPPgV97Fo6/yTl8lCAQlOplzDAxqhugAAKKPPYcYjz5n6Ntzh5t58GDh9kYwMz+s1KSP1pRLVsyu+a9yocr72yb2SsmYmcaOd36LAsiEZMpFktqZefDEz4kUySiY7YqXYBtIxSB1dGG2M++KZud5EsP4BbY0hUgjEFwYTfryrLTTIGIjYH3dcsua9laeFsmWJ3d8tjQctsACJOdAXs6bJ95geeUy8FB8q5boex3GNT1+0LEY/lj4QiB0HWEPn0hRDIO44n7pKVluiSPEMAwQKvrQEvLICwLrsFgQki1XSyW95LZSTQUBcl/3wzfwe8q3GrCFIjo/2/vXIPkuKo7/r+3ex47+9Dq/bRkhB2DDU6ZRyA4IRBCJVBFPlD5EvKBkFSgSFGQhKKoygNsSFKQVFEhxDEJhAomQLABl0nsYMfEGGzzsmxsbMmSsWU9VvuQtJL2Ma/uvicfbvfu7GxPT89rd2b1/1VJvTO35/a5d3pm/n363HPm4ew9gNGbP4vy7Z9D+d47gPl5W0wkuoCrdVgOAuGaCGf3Aahs3haaaeSB1hpSLSGIMnAMgPOiwywcsjLfWDe9P+EJMpzRUBknStu5FOoRrPMJZMJsFQXXwa1PvoBvPT+N39i/HW8Owx50WHjlJzOX8J2TZ/HozEXkHQfDGWflYsf1/RWN/YGL4r0Bu4jTiUJMBPDXIzCZdS0IGQhvE4IAzq4r7I+lN9dY/DkaUikimDljq+e1WpZZQrES+Db1mW8Ll6jCCNxrX4HMa96I7GveAL1jD6RUhMzPpcv0EViPqDk/g4W//xDM7AxUYaRJKjn74693708WNtHCydlzMBfOxmcZCB1Rzr4XWaEvCd/dbpix4OyZ1hZcRbHpFR+lL/4j3JtuTZdTWYXVBh0Hw3/6Nyjt3o/qvXfYxYjZvA2riLz/qcSVAzFlGzc+PAqUiwmeR3tsM3naXnisexlvZc+/mAWgKj8Ec+o5lO+5HUPv+GPIpfPNPfyAPT/LNr586Pf/BJkb34zq/XfCO/TwUjVIZLLhPDvLlZV7MY4uz5Xec2D13eX68zmTgcyeg8yGn40BoGMrlyrFtVGJMM02CN/gpQp2UWRsr8Id0oafRBeDEGzOZ3ChUsUXj5zEbUdOYjjjQglQCgwqYcjDWMYNF0u2UI2vG9uE+V9erNe4D1lLW1dsa04wQshA6GcYE4o/3UT8ZSBzszDHj0EqZRvvmfazrhTgOFBuFmp4DHp8K5wDV8G96lq4v/By6CteDJUfgpSL9ha60inFsw81PIJgagKLn/gzmIkXmovnUHQjN2QzcDSpsqbcDILpsIR3vrA680g4NzqKCU4oKqJcF8HZScjCXOuL+oyBKgwjOPoEynfdZoVemlCOsEoilELhnR9A7ld/C5Xv3QP/sUcgs2chXhlS9dKJW+1A5i/C2bEHKpOBFBt57sMLj/lLCI4fBSplewdF1tFDKWIv/LIxHmZjbM7wu25D5vpfgnvN9ZDSQrrFmloDxkAW5uC+6Bq47/0rmOkJ+Icfg//ME/Cff8bOc3HBFh8yQce/kSqX711VRxEg48LZd2V43iD5s3F+GmbuUnJKxo0koCO3sChAhSEVtdvogjeuLe02mmAr+KTj/lrZImmf0JZogeDmXAYSptgTBQxnHIxmHYjUFSmRtRtD0vyrNbalte2ybaCGJqT/Cb1Ies/+5IVpStnME5ksCu+/ufUfSq0BNwuVy0Fv3g41Nm4zUGgNeFVIpQyZD6u76ZT5pcPYbf/4MSx+4oPWq1sYbb6QK4r7HhuH2rrThiEkZeDQGmbqlBXaWq0ONQ8CW5Vv1xVNFlKFGTimz0CKRRtfalqMWw+FXvlbX0LmhtfBufo6m/0gRSgHRCALc3CuOIjCuz4Iefu7EJybsmEylXI6cRvGg+t9B1NUFrSOp8IffThZiK0F4cVH5bv3oPrgf6/OfiKytHi1+PlPYuTjn7N3CAI/XWyvUkvhOUARanwrsm98G7JveJvNqz5/AWb2LKRcBgKv/VAHESCbQ/nr/wb/mSfiL+g6UuZqqQCR3ra7eXYarW0FQq8CZHPdzTfedwI6LKMd/V9buCM2C0RdYRVJyjwRVwykSbu0097s+I32jSkSI4Kl0IzaRYRLCxzbHUMKGzsZA9L0uYbz3ah6ISGkzwnFn7Nzn/1hV01ESL6AzKte37bTBmIgvmfjnhfnsXRnUunk9GErujL2t3t8CyqHHkLplpshF2dDz3OKLAhh3Le7fTf02HiKRX8GwamwhLfECA7Pg9q5F3p8G8RLWHAV7h+cPt6+6BGbWxnFEkq3/QNGPnpr+vLYkcirloFyCchk4VxxFZSjl+PSU/Yj1XLyAsKli7MsMq+4cf2zM5gAamQTKt+/14rCuLGGqduC54+i9Lm/w/D7b7ax+c0qW9VfKAKA79lYeADQDtT4VrjbdtWEcHQwHyIofeWfezenvge9fTfUlu2QoMmaCK3tmghjBiZssyuVCFckG2sUQlDbVvuhqI+LiZvguP260Z6U/aHW7rg+EsYicWPppY2djKGbtnZ1LLXPUZsQ0teE3kS1dQ/U5m1W2DbJwAFjIItz7XtwloScSi/8Vgh+396+djMofuMLKH/1Vhtely+0UMwiLASycy9ULm+FfEPPu63sZ6ZOhyElqxcQSuDB2bYTenQMUiklxwQHgc3A0Yn4MQHU8Aj8px9H+c5/x9A73gu5eCG++E2jMTnhhUi1tBTW2NpbmTJuWgRSXFhf90oodaRcRHDyORuP3cieIIAaHUP1gW9BDY+g8O4PWw+9mNayTIQXK8ui1A8vrjpwNYkAbhbm7CTMzKQNmej2vCoFCXzoXfughwo2VKvR+6ztAtVg8mRy7P+GEtB1J1VyVTnEtzUSfO3u1+32frChl2Po27HU/U0I6WsBLb4Pd9su6NFNTcRf7Q+ns/a2hre81dg4zNQESl/6NKoP3WtDNrRuLRQiivu+4mDywrZw0Z+ZuwRzbsqmxVv1XayAwMDZe6UVsOVG1yBhiEBpEWZ6Ij6bR0sXEgHUyCgq3/gC3GtejswNN9qFgS0VD6rJhNJL9DqnN4sWb85dhESl2JPmPgigxsZRufurgOOi8M4P2PSKgdf+ud+NxYPGQOXzMOenbRGebK77McdhRhm954DNRlIqNl6LoB2gVISZOh3m+B6M9KG68/NpdRq6eoEkCSnr0rQ3eywt7t/S4xZtbdfGXo0h8VgNxGs/jCXy44sIFTQh/a+grVjYc2Uo6PrQRDFhmEnBxrDefxfm//wPUH3oPqjR8TDLRIs/3OGiP1sIxCR6mZTjwszOLJfQjsvAAUDvbZaxAHZR3aULNkuI2wXvYRj6Uvzs3yKYeMGWK/d9ntYx77dyMzAzZ8LFmykW3wVhyMddt2HxU38BCXNf2xCh9fqghDHHk6eAarU3eZfFCmNnz/7kO8nRnF44C5M2Y8lGEdCRyIliWWsXptUWS5Da5xqILal7LWIe1+7XSPzVtzd6fb2tKqa9FVs7sbFRu+pgDNH8N7JR1bT321iWPNAKYAwHIf2vnwHA3ddE/K0HJhTO2TzU6Cb4zx/Bwic/hOJnbrJV7UY32ZCNdmwOAqihgl305zcrBJJBMHnSLg6L86QaE1ZxPJC8gFDEZq2YOQMsznenrLYxQDYHc34ai5/8IIJzU1CjY0vpAXsn4wbMORKWqjfTE/Z9dFJKKBPYqpYP34uFj78P/gvHoMY2L114rteH1px+vnc/r2LT7jl7D4R3dVTynJ6dsukm+7HKZC8FdO0FR72/UMV/zzZ83OT7ecWx4raqwfOIaa+3VWLG0oqtCetLY21JMwbpYAxJ861qBHdfj4XOZ0L6H2OAXNbmQg789V/oJbIkitVQAWp0E4LJEyje8jEsfPQ98H78ANTImL1d3K6ACW9Rq01boca3JldeFLu/mTwZpqeL+WY2toCLs323zW2dJMa1g2DqlI0r7VZYQ+gZDc6cwOLH3wf/54ehxrdZIdSjohZq0Jwj4Zq9YOI4ANPa71Pg2wu4Z5/Gwkfeg/IdnweUshdw4cXYmglHpYFqBWbyVG9yaofZafTYZugtO23MdmIGDsfG8zetXrqRBHRNiENDD2Tdc+0+TvJyJr2+1fZV2y7Yjha33RxD4nzWtPffWGL+JoT0oaiIxN8onB17ksVfLwVz6GmOPF9qdBwqk4X39GNY/KebMP+X70blvm8CSkMNj3WeQ1cpiOdB79hjvbVJXuMwpVdw6niYIztmAaHnQ23ZAbVpS3gRkiTiwgwccdk8OiEsJBNMn8bCx96Hyt3/aT33Uaq2tRR5/XquB4EtxY42hGc4vzAGpf/4DBY+8h5UH/gv2/XYuA1/MsHyedyrz4p2YBbnbSEjtxc5l+0CQrV5G9T41uSL6tBTZs6cSPbe9SGdF1JBmLtXqZ7lgV7PLQbY9sGe/5VCnxDSv2458X04u7Zbb5pXXel86I0KWPLqQinAdaEyWVsS2avATJ6G/9Sj8B65H/7RJyDVCtTQMNRYGK5hgq6MG2Lg7NoH5biQYLHBwjABlIYU52FmJsK42Thh5kHv2A2VL9jCG6qBQBPYbB6Tpxrv06mIzg0BfhXFf/lreD9+APnf+UO411xvC+BUK/Y9jrzSl02YXfg+LszBTE+0X+zDBIDW9q7I8aNY/PRH4Fz9MuR+/beRueG10Dv32vfVq0K8angHQLo312LCoiUzkEsXelNEJSpJv2ufDTcqLTaOs1bKZjWZPNm7gi79KKBXJVJosE1q6/ftINvebAyqz21n5DMhA+KV8zzovQegtu0EFhd6ky1BwXr9FMLUZzos5e1B5i7AP3MC/s8PI3j6EPxnD0PmZm3FwnzBpquLPKjdtEcEzotfYr2KfoPMCiJAJgczMwETZW5AzALCIIBz8CVQI6NLJbNj+3IcSKkIM326dxXbjLE5h0fG4T3xI/iHH4N73SuRee2b4F53A5wde22xi0gQRqXVN7R+Dt/H6VMw52fCFHYd9BUEQH4ICgrB8WdQ/JefQW/dAedlr0bm+lfDOfhSODv32gIn0cJcCWoyVLX5vod5rM35acjiPNTwSPdDdJQ9jvOia+xFtTENzmcArgNZmIeZORNf3n6jCmgoWZ0XuZVy2Cm2Sqnloh/rse3A9r7ZNhiD9LXtNV4mQkife+YUVL6A4NhTNldvt9PThQJTSkWgXIIpzsPMTMKcm7L/ZiZhZmeAagVwXKhcHmpkk7Wt28K5RmSqXB7wqvCPPA4pNVgcKHY//7mjQLEIuE58Gk83A0DBf+ZJSHG+gRi34Slydgrm4vneeuxEAAmgCsOACLyf/gDeYw9DjW+B++JrofdeCb1tF/T4VrtPYQTKcTbud7YxUPkh+MeeAiqlztMHRhcqAFR+CEABsjgP73v3wHvwbqjRTdA79kLv2G23O/fCGRuH5Ibs3ZSM295ch+FW/tOHaq9Mu3/uuDY1nn/kp5DiYsPPBrI5mDOnIPOXurMgdi19B/v27W/dWq2B4gL8330/zA2/AhQX1j8/I9mYOC4y//pxqNPPAdn8xvdyEDKwOtoAfu8yCkh0jGhRW2BvhcNxrFfXzSyHNPQ8hKRG2Qd+cpaBWo2S5LUM42uXSlU3Mz+TWdv3V2s7EN+zYRxRrLvj2DalW5JiA3mXMc372FH/ajnUIfBtCEfgA4Gxpd+1a7dKtb8AM6rZoTXg9KCASi1BsFxZUJrY5GYG7Wzo0ANdLdd+tS1feaRdQNJs31rvadLrG/WTpv+07e32ldbGXo2hlWP101iiv30vLAusQHc0If0sLjSQ7V1hFFX7V7iQbilVTySYZa1TgtmQitRFR5JE/ZKocTrvqxdEt/kdx3qc6+e/7fdzEC8We+v1jz5PKjcUf673+zgiuvXZ2IgCWlUr4RuO+Kp33Zq0Zl86Sfs067+V9nb7arUKYLfH0Mqx+mYssuTtQNOywISQDS0s6kWrbOBx97uQWDPv/mX/YVrWV/xO6Es6i7uolJrmBY57rpXtei7ma/TcethyOYyh1i4RewUO3wM8z962IoQQQgjpAzoL4bh4foUESiOim4m3+nbVYj9p29Mev51jSJds7MYYEgvLxIRUrKet9c+Io6GLC1DFObughl4PQgghhAysgBbYPIYXz0F5VYiKTwy/KgNErVBq1h7XV5Q5on6/tO3N+gcgcWVo27G1XRu7PIam892kT+nSWNDOWJS2F2nVqk2ZRAFNCCGEkD6gzRAOW7tczc3aUqJxfuJmscMpY4tjK9U16qsbMcQd2NoVG/thDP0wFgFEa6gLZ5MrfBFCCCGEDISADpO5q7kLUJfOQWpzUcaIJ+limepmpb3Ttqfuv740dhfGspZjiNtXemBLp7aubhfAAGpmgp5nQgghhGwAAQ3YmNTSIvSZFwDXhRiJF0Y1om1Fiex6odegvV7sqSb9pG1HitejRoBKnQBtZyzrMQbVQORG86r6xNZVIl9poFKEmnjepsGhhiaEEELIwAvoSKCd/Dlq1U0jndPJDXhp8HezfTtt78VY+mkMssa2pLVVwqpc+vw01LlJWzCABVQIIYQQMvACWgTiZmyFuLBM4woPY61Aq32ubvHYqmwMcYvLal7faPFby+31oi2uPW7fDsbSd2Oou0PQD7YKYBP2uy7U6eegS4vdLwtMCCGEELJeAhqZLPT0aeiTxyCZ3HKlojpxtupx+LfUPW7YXie22trG9N/0cVxbO2PBylCUvhhDo3mtH0u3tmltBWz2Ds+Hc+TQcllTQgghhJCBF9Ch0EHgwzn8qC10EZd9odZ73EC8NWtP3C9tO9Bee4u2yqCMoV/HYoy9MJs5DX3iGCRXd2FGCCGEEDLQAloEyOahn33Kphtz3eVb+TVZIFT9bf4GnspG7dJkv16113pjJaWt7bb3bAwDZKuIAMZA3AycI49CMXyDEEIIIX2IMza26abOenCg5y9CRsZhDl4LVCvM2Us6Op/U4jwy93zZlvHWDOEghBBCSH/RuToRgWSycB//HjB/CXBYcpm0iTFANg/nyR9AnZsKs2/wXCKEEEJIf+F23EO0mPDsGbhPPgzvxrdCFecA5bYnfupLaceV1u4XmtnWz7b3o62OAyxcgnvoQSCbpXgmhBBCSF/SnfvjIpBsHu4j90LNTgNuFmIMpC6UQ0Kh1jDtW9RXXXvsfm20J25j7JJmx4ixtaX2Hoyh/vVJ872ivQe2tjQWE9hz6If3Q8+cAjIU0IQQQgjZ4AIargt98Rwy378bkslBiVlRTjopd7IgXZ5gaSLCmrUnbhNyOrdyjF63NxtD/eubzndCnuY1G4sYSDYPPXUSmR/9LyRfAAzFMyGEEEL6E7drPRkDyRfgPv4QgmtfheDgdUDJFlhRWO2VrH0urn1JvNaEFjTaL3q+WXsjmtmS1tZu2LiWY2gmUddyLKI0Mv/3TajSImSowNR1hBBCCOlbupviIBS72Xu+BDV/EXDdhvmAU5fnTpHjWFK2I0V7R7Z2wcZ+GMOajsUEkKERZH7wbbiHD1E8E0IIIeQyE9AiQDYHfXYS2W9/BeJGcazJ+YD7douYEIcBG0Nf2xYEkPwwnOPPIPvAnZB8nqEbhBBCCOl7Os8D3UBEO2eOA0ohuPoXobwK7I17+3+01C3NVpRqaf9ub1XoVV9PGzrZJrYpBbUOYwMAFaasU3Pnkb/jFqhSEXCZto4QQggh/Y/bk17DeOjsA3dCckPwXvcWYPESlHYSY3PjUM1KTjeh3ZjlFRcEa3WsNe43qZx3L21VJgAyOaA0j/zXboE6PwPkhxi6QQghhJCBoKdl3iQ/hOx9X0Pmx/dDCqMQY1bKq0jANSghnaYdHb6+af9reaxe9NujY7b9OhNAMjmgXEL+9lvgTJ4A8ox7JoQQQsjg0P0QjlqUArQD5+hjgJtBcPA6KK9qhVTact8sC74xUCqMeS5AX5pF/mufgTNxHDI0DJiA80MIIYSQgcHtae+RUM7mkbvvdqjiIipvejuU7wO+B2jrAI9SnjXsI/ozab8kM5q8rt1+e91Xr8fQq3lZ/Tqx4nl4FHryBIa+fiv07EyY75nimRBCCCGDhe75EcIwCBkaRvahu5H/+meB8iIkNwQxwYowiaRsGLViuuVsDy20S93zUheW0OmxZK3HEPNcO322basxEGjI0AjcJ3+IoS9/CvriOUh+iOKZEEIIIQOJ2rdv/9qlPdAaqriIYNsuVN7ye/CvehlUpQL4HpTWYP6FDXRiiUAgQK4AVEvIffcuZH7yHZtpw3EZ80wIIYQQCuj0ItoBwrR23it/DdVf/k2YsS1QlZL1SGqNToMgepa1Yg2PtZZj6OoxQ2Es2RygHbjPPoHcg3fBmTxhQzYApqojhBBCCAV060cNcyuXizBbdqB641vhXftqSK4A5ZUB37f7RAsIa8p5r8vjfrChl2PoRt9iACgrnB0XztRJZB/5H7iHfwIoDWRz9DoTQgghhAK6Y7QGPA/KryLYfQDeDa+H99JXQYbHAL8K5XtWdCkAUMzI0WU6WvBYm+LPdW1qOhE4Z44j+/j34R45BFUu2ljnaH9CCCGEEAroblhgaxMqrwL4PszOffBe8gr4V1+PYMc+IJMFTGAzdwS+lX2R8ltSgGpZEgoShHaK9lYkZbN0fLHtKXJfrOUYmtoabWTpIka0ApwwlhkCdWkW7smjcI89Cfe5n0GVS1Y4a4deZ0IIIYRQQPdUSCsFeFUorwrJFxDsvhLB/msQ7LoCZvsemNFx6+1UDhQMRGSpUuHSNopKwGqdnaq9bgt00FeLx+pFv2jShkZ9Ro/DxZ1KOxAxUIEBKkU4F89Dz0zAOXUM7gvPQF88B0BBcnl7Z4HCmRBCCCEU0GsspI2xXukgABwXZngMZvN2yPg2BOPbIJu2QvIFSCYLZHIQx+G72U1EoPwqVLUKeBXohUtQF89BR//mzkNVyjbVXyYHuGFKcQpnQgghhFBAr6d1OnSJ2kIcKvBtpg4jgKNtu1YQKPs3E+F1X0RHsc5Rzm6tAceFOO5SIZwV8dCEEEIIIRsct6+tE7OsiR3HepmjON2luFzUPCbdu3ipm9b6eQ+LpBBCCCGEXI4CuhcphXsgpldWuSO9nu8G808IIYQQcnmjNOeAEEIIIYSQ9FBAE0IIIYQQQgFNCCGEEEJIbwU0S/wRQgghhBCSjKoV0IQQQgghhJAU6HpFTQghhBBCCFmFihPQhBBCCCGEkCboRsqaEEIIIYQQsloj0wNNCCGEEEJIC+hmCpsQQgghhJDLGJVGQFNEE0IIIYQQ0kAT61ZfQAghhBBCyOUqnpsJaEIIIYQQQkiLAppeaEIIIYQQcrmhOhHQFNGEEEIIIYTiuQa3xY6Ec0oIIYQQQi5H4Ryhe9UxIYQQQgghG008tyOgKaIJIYQQQshlK56B9CEcjQ7EkA5CCCGEEHJZCOdOBTSFNCGEEEIIuayEc7cENIU0IYQQQgi5LIRztwV0I8MoqAkhhBBCyEAL5nr+H9ZbfhIZmt26AAAAAElFTkSuQmCC";
const CAR_B64S = {
  white: "iVBORw0KGgoAAAANSUhEUgAAAvgAAAFzCAMAAAB8Y41XAAADAFBMVEXf2d7k4OLh3N6glaSbk6OclKMmJislJyick51eWGhhXmyrlmbh06VnYWHHn5gkJigiISd2dZRdWmTKts94dY/NoG3k3tquq8vmzHF5doxsWjOHeY1raYhniK6Xep3Snp///wCDak7BvcrEvc0A///Dm5/GnqTx5qc7YptUPViuqMMlJWlgltOBfZFQOBpAPU+EbjqCfJf/6aL+6ak3NkRnl5enpcIrPWEA/wCxq8U2SE5/f/+4f3u0/7TbnHvAv84+QTwfQWJAPUFAP0pOf8B//3+Cf3+Aenu6iX+7gnyyzMy/ws2+wMz/VVXMf5n/f//AiX//1H8AAAAKCgoUFBa3t87Hx9mHhZrY1+WXla6Ni6QmJy6rqsV5d4zn5u319fZoZ3impblIR1QbHCI3OEhWV2oyMznOzeCBfZNtbIPAvtXV09uhnbYdIShMS2RVU1j+/v4gHiMFBQU7QlHg3uhiXW60tLhbY3Z2c3gFBQUFBQUFBQVNd64FBQUFBQW+wNOWlJhAPkp7g5MtLUEwSWpGZ5GwiXYgHRxuZVPn5edkWlOKeXHp5Njh3dslIhzn5OXq5+g4VHdORTWuppWvl41Wg7mdobOPhnbLxrPo5efp5+dnlc1EOzR+fn43Wobo5eZXh8UAAP/e4Onp5+iKd1QSFRM7Y5TZ2dnEurGZlai0lnaqqa6ziIuYlKa3t8+5uMoaK0VEbKS6t8nb2NrZ1thGXIS4uMvKyc65uMpPcptjjcS6uMzb19r56bAcM02hnsC5t8rZ19o4OEdpVjR4doyopbXa19n79dGYlqcTExQTExSUlJWWlbOXlanLx9XIxtX/AP86OEdIR1Z8e6GQi6mXlKqkfHDPtnLItY//AABsaXKLh6XHxtb08vBVVVVsaHKGam+ZlqmopLPi2+Lz8vM6OEhHR1NWVWdsaHKensDEl4TY1+Ll2K/45ZT18vQTExJqZnWmpLO8vL3b2Nvs2ZLz8fMQEhFHRlWoprXIxNLMx9Tz8vQ5OUs5OUc4N0Vuao+PoIp2AAABAHRSTlMdYqYdmmWeF9omn//95vLlZh5jGlz82Rf/nv/o5PoUIQH/aJ8BXp8X/x9VB/9c/1v/oGCrswbq/wG2EAITA1LX//+u1P8CVqsajwpt3wMKApgGAP7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+Av/S//7+/v/+MG1Q/7CN/v7+//7///7//xP//vz8/nQu///+/v///v6tzf//BP9Q/wH/jv8O/w3/Vf8I/NIR0///bi/M/y4MkP//UFH8//+vkMv/0i2q/rCu0QkNa2yMAXDP/RKR////AdBY0ZAFEP8xzi7MThFRUf/+zv/9LU53sAZu/68uS0pRsFERMY4MatDgCgAAsSdJREFUeNrt/QeAJFd18IuPIsogRAbjHD/H733xvf//vX/Ocbuqq6ura7bydJze0YRtxZ3RStrRJkm7i3YlFkSQkJAwGUTGGAMOJNtgcABj0vfZBNuAM+Gdc+69VfdW6K7u6UmruaCd1NPdU/W75558ZvZdKOvVrz6Aa9TDDhz49L69tbdmdv1fkIb9ySc//vGPv/Sl//FH//E//ugPYP3o+h9d/+SP33DDDU899fFLXsoe8+k9+PfA381CPvn0ix//+Gc+/p0nP/KRf3796/+cr195Dlu/ctllb/3pn/7pn/qly37pl37p+c//zMdfof7u6J013tqjag/8zRHxPxN//h9fesnHL/nIX730pa//xGWf/eyll3720r//zStgvfh3xHrJS17yOy++ou622/qXv/zl//Rf/+tnP/GJ11/ymSfxiUogPvkxtLcf9sCfvpD/mT/4g+t/dMklr//zyz4BvP/ub7zwd64wDNM0DaNuNG271XIcZznka9lpteymUTfNruu6pnnFpZde9ufX/4iebiSQB56auWeMdeCxe2bKGBp7G2IP/HLAx4B85jN/9ZFL/vzPL/uVF77w0kuvePFLbMNotpxlB1cYep4XBEFkqQu+FXjzYYgboE7rhS98znM+8xlhFTACZ2YeexusGfj/zFdg3XffzNvuu+jhi9i6N7Uy34jXww/fB78rr6/c95WZex7joMPLFWwE5Xtf/OIr5PXFv/z+1//Hrz/j+//j95+BP9j37/bYfRqAz+T8gSvBTn0OyPjffeFVv2PbgDmyjqRHRLqvZVaFFn3qI/+M/pb9x3/8xy/5jUv//PrrZ+677+GL3ofrX973vu9+6EMf5evieD3vxPETJ44fPz6bWkv8w1Lq+w899NCD2fXa18J+iNd9991zz2OPweEAp8ljMwnwr3jFlV/8+te///XvX/mDf/raP9H6b/F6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",
  black: "iVBORw0KGgoAAAANSUhEUgAAAvgAAAFzCAMAAAB8Y41XAAADAFBMVEUlJyimoaZfV2ielKDn4dlfW2ilj1zRrKzo5NlpYF3Oomzo4tnk4NTMoInmzHFmXmWqqJ4oJy2afZysqebg2K7x4KMkIyt4daZmZYgiJSlBPkv//wA6QEg7YpteTTJ2dYN1h51EO0lgltORb3f/AP/65qxQOBpvbIuEbjqCfoepn57+6KIYGF+TepIrPWEyTFBAPkN1nqCue3qzmn89QDg+QEhFPUSGZmq7ucKamsHbnHvLvtD/6X8+QEZFOj1Of8B+gIWZZsy7gnyq/6q2yMi/wNX/VVX/f//AiX/MloXfn4cKCwwTFBgAAAAmJy4bHCIyMzk3OEdHRlNUVmodISZoZnN4d4yHhZZMS2QgHiOLiaVVU1iXlaw7Qk8FBQX+/v4FBQVraYQFBQUFBQVNd64FBQUFBQWoprTY1+m5t8xiXGvIx9RBPkstLUGCfZJ2c3cxSWpGZ5KwiXYgHRysqsQnJy37+vXn5exbY3dvZlIlIhxlWlKMeG04VHdORTUzNDlWg7lFRUzo5uaXlZZEOzRJSE95eX1nlc2wl4o3WoZWV1u2tbHMxrHV1dKwppM6OkOnpqm4trlnZ22hnbJXh8WIh4yJd1R1dXgSFRM7Y5Tp5tSTh3a3t9RJR1HKyc3HxsfNy+PW1tapp7C0lnZoZXIWFhhXVWh9fX5oZ3KVlJc1NDo6OUNdXWGsqbKXlpqYmKlJR1QqKjEaK0VEbKSIhpNGXIR5eIZ6eoSLiJX46LBjjcQcM01PcpyYl7BZWGZpVjS5ubo5NkVGRU9ZWWTm5dQTExQ5OERjZGd7eY2IaWuke3HFuav79dArKjFUU1zPtnLItY8AAP86OEjAvdFGRlRpaHN2eJHl2LD45ZQTExI3N0o5OEeOiJabm6KsqMrs2ZIQEhEdHSNWVVpmZXHDloLY07g1NDyEhYe5pXbg3vASEhIrKjNHRE9VVVVkhq6Ni6iviobV1NTX1/H/AADr6eUUFBNTVFiEbEzDvcXYxI/IyOfo1+gfIBw2NDx3ZDW7u8QOlZY3AAABAHRSTlMYVSIhYWH/Ghvp/KLl+P+g8ZQZBR/7WBH+4VgB2v//kf8q/1oBp/9M/2ScYAn+/wyrDyAW/7rO30b/UhsEf7P/cQWPAw7/AwKYWqv+/gD+/v7+/v7+/v///v7//v//0gIw/m1Q/7CN/v////7+/v/+///+/v/U/v7+//7+/v//0f/KEf7+sXn///+s///+/8xNMJH//2//jA7//P8KkBIq/xEQ/1bRVQVuZ7Gypy9UMFGw//9P/0xtMfz///8QcP8Kcm+REq6NpjL+/f/+lJP//gFR/xEUEf/9ThAwFU8P/y7PVTD+/3aH//+ScisF/xP9Jw4BLHTI/yv/CRD/Sv8uytGd/wAAgzZJREFUeNrtvQeAHMWZ9y1yMM72Oby+O19Ob87f+75fzl+XqqrT9M7OrFYLSMNmiZWA1QoJsRIWkhBCAgESEtlHMGAw0TZgwzljjAGHs8/pfM7p7Ndnn+073/c8VdXd1d3VMz1pd2Y1ZaOwmt2d7f71U/964qrVgzVYJ+Ba1fc/wWj677e+/vU3yfWBDzyJ66Ynv3zTfafcd9Mvb7o1fPGnB3d+AP6KWK//wJM/evK2Ux54/NE7TntnvE477bR3v/udTz1118Hnn73rrrvuePRPHj/lRzeNDu77APw+NPGauR79wJd/9PjjH/361//orqeOHXv2+WO77t1sWhQX/L793l3Hnrrrjz76uttMZn90tGuPRBe/9GCdQBZ/9PVP/tWbPvrRO+5451PPAuz33qPYlovB8rS/27h49Nft9x576o8++qZRo1LKEnv55Zf/6i/Euvxy/E+tX6nf/+Jy/Bj+q/rHIowPnoIB+M1K+dvAxH/9jnee9syHP3zvvdsReE4NKwM+LscR/HN76Ld/+4/+6E2vj6yxXGceP+Oa9Dpw/3VXNLEee+y6u7904Jprbr755r//+7/HX9V/t14+Gq8iP/APfvDn+vrBZ77w8r96edUX/tUXVuE/rP7nA3ZPGIs/+tk3febkdz912rFd9zy4XRh2mjDzJLssufCPDB8AZ2hoyIU1NjZ21quPvfNNnz1+8zUHTvrSSfeLdd31B/do613wvz27thufq/y1ffuOXXvelVofOXj93fcfiNY18BycqXYM/TkYPfnkl19++Qsv/873v/juF98tVnxeeeaDH37rMx/84IsvvvWtb333iy+++MUv/vMvfOELgwdgRYM/Cnb+o3fArX/wQWHiyzmwC5HjsXCFH1TPgIDfAfLfDOCPDdlX33vs4ME9O2BdjWv7dhp/auIrNLvSXwWF1/ard0Rrz0euf+y6cN194A2wI/z4xz/+p5P/+pvf+943P/jBD8JmdrVc8eecdRZsWeqdinXvhz8ML33xd14eULxCwT/5Mye/87Rjx+7ZHut4BaQVgmY2vpJbFn0Osk8l+wD+m10nb6Po9or3Kk75236259UHD15//fWvvvfOO1M/ClcabcrBNQW/RbLNhg1sevrqq3e99Yu/s2oA8soC/7bPnvzF77/4wWP3PriZc41lpV4i05qjOjyWeirE59DI7LsOp8vBfXZ/gB2Bw08o351p8fARsOM/ib/Z9tUfBvnzxS98YQDzCgH/5Je/DyfYT6K44aGZt3TkFd1eHcENz0nqsSBC8IRyf8jGB6obKKe1jlz4duUC1lN6TD3C3HF442MFPCbyAZCO2gfv+fCLX/zvA5z7HPzRz578/d958Xvf++SDV2epDAkpm+2iJIKr30zPAqKP7E8rk8mpfIgYWRLZoz0M+DzE7id5NtHJ5nb6EaizvW1/7RcHiqefwf/By99/9zPf/OSDmzcTvM8kdsuwcspNmVbCQgiL32zT0o1+6OeXHn4WHRWAq7r0M8OfOvYweNHeIB6JmP4Y/zr72+ZP/uNA7vQp+J/+Vy9/8TcA+u1SzGvMGywdj3FWZHD5d54nFbiCn+nnS3hQOEtAKKkWKql1x06HlJInfzyHixgED+2+UdXRB7/3j188eRAb6zfwf/Dyqn/8DbD04r6TmHnDTdbMN95xT6n5UA14WS+nh55K7dQbx3ZR8fTCEdf8BJDokefiYDviRNIsfgLEk47P6uYHP/nN7588oLqPwP/By1/8x29+8rVvCaNOClePZgKw8aaPApk1bUozRhOB8kiPL83+pyJ2jGkuXgaC58UfiHPSTwamv+fBf/kLX/zH733ya0I2S+jTdh7MnLR4XNnrdhgykE9JnyxdAcFzn3DXSvIpSP3R1bfed/+BDwzw7mXwR7/wxQ9KU68kfdKuyX1c/KdFrtpcNJXgw2jfkK/5/nHDSzt68Gf75DPv/Pr91+/Z89h9A6Pfs+CvWvUb33vwa5GpT0FPY5dGhw+ZDJ8lFj5tNHm+7Sf+hStKhAWiQz7ZfM9rj+2g9OqDX3pyQHhPgr9q1fe++6E7Q1XPEnqepvMTOr0AE6aS2Jjj0P4kX7P/0REAfxIQQR7lu575zADx3gMfrP1r74wETtrOc7GLF1C89UOcdQ4EYPWpyt8ktEXPTnqLava4bVLwbUcDYkW3+ZurThlA3lvgA/YfujPKumHxKVYJcNYUb1pk0+AAyVNKXmj04SvWS9vJ/bJxDo1KIeBNJjGnshDkyjy8aM7z35MeSwujEPKCErr52GmnDJR+D4G/atXfCezTZpvXZz5j4BmLs+7NK3YRMbPRD19HOTWkT6aR5HYhvnmUTBMnlzVYuS8t9A2ZIQFUvOHt1x+49bbPfvZHA9Z7AXy09gkoaSNDn3ghIwncCfKI6QquviqOHb9SpT0yg9LX5U4yKqysr26FPUOivtWRQ2rKkHvl5FOUeP70dySfDCmxWHZfZITu+dZdzzxz2skvD1J5lh38Va+V1p4l7yxriHyUyKBS64H3ikP9UikYzqyg5Er3Pxf5OfITaCZUBeoq/JLU5rFq0eVTXlVX3mbT5TwGdUFsFdSbcjAQkf99IapFyOZPfu83Xvz+D/58gPzygb9q1XfvjGxwiD1rwHwsadBKg3EH2meCmZlSYDvwJ/hfZvmVKHFHfgfJfhp9z+YhsPExwVjBuGSrWBBOJeZhLaVD02/SkF73tQc/+b13f/2zA+iXCfwbfuO7MfY8zDPJCbCq8pGYeNf3x8DASxsPv/kusx2VgKzxGp5CedxfAdmX6LPMEdcixMCK1XMrdYEi8odCp1Te54BvExNP6b0ffvHkzw5Ou8sAPp5qE1izOsxHGZoMiqbQxiPugbDmLiYfq3rCRofbOH0TBT3JGH2w+T0OvPkBYPLJBvSHHKnNWH69vTAg8Bmb7zntjjcNjrqrlvxU+1pVV5pj6UPovZB5YeVLgVilMR+It2lyYyckX+CGr2GKffhVGP00+bQveM/Sz1iif4pdJ+AnN09E/8Fj73z89Sd4H8UlBv8zv/HJSNuzXE0fGnoGzAPy4qhaEsSnDDwpKgzkrsGxjAWNPkt/d2qzPiTfSly2uCrXHLaQGx/mODC2+flHnxwdWPzVS9USavSBYzHbObY+kjfUUb6aYKbkO5S0yYf02oisTPhT+jRNeT+Cn6SfadnbOVE74d/EIjN671OPnnJ8AP7SkH/rgYPbPSP1iRYgcC+lvBkGcQOGnjPSGT7QVQ/EwznP8tLkc9q35FvZlg1618T0Ey7qWOBF9zz76AO3DsDvev+/n1xz//W7TOk3LHLehPoG/fKg511wR7KmwC6CPhcecPg2NCV2aG+D30Lnnoh+PYGIqaI1eMW9zz562wD8Lhv7+647uIPWsfREyRsXnfJo55tgXpczDV/kydx+A/msJfKj8G3LrLYKvl5L6RlVvaebfpZEH8859D/cdcqTA/C7Zuwvv/nAn7xru1df3yD06LAcw0MsaVnHF3gZtyX5Sa8mKyrzW6S5a+RrZ1qRUpGsNVa6Z8TWvWgh+oxt3/XUR58cgN8V8o/fd//BXdtZ3lFWpclU/FIrhr5Z8C0la6hwaybeFMMPdU5uNPPpbYgd2YUNyB4ZcZwReawN6Y9ySfHfnSHpB05Zfbr92GlP/vkA/E4b+1/efOCxd11NzdTLO46ifkxY+lahl2GqogDJE560+SwZwa1LPsZ220U/D+X2ZL6Cf0T0FRoZCeEPnwmxRlSAN2X18Tbc+8zX/+qE69m/qqvey1/hgXZ7DvVK3yh50wb0TYIvUqGFMLBSLg/KSUfPmM0cEdo+4ApBL/COLb8X+vdHxD+4l7iuHUfvmKrRZW+5567HbxtY/E4Ze9A41716OzXED2W+GCG2K/WN3Y6TPmK5+NEUXz2CktdKhXBR5jfhQspA3mKuTwvks9zD7AgmZw+F7MeNJEL0h6BTbni6ocqtz7Z/+KkHvjw6AL8D6yfXfOmxPRllH9p6tPTclaa+M0765iKvaPOF2kmSX0DmN8VnU5/SxJcWGiZKJU1nrin0Q9Gjui5K9sVYjBE7POjGDp7tux770vEB+O0sTAG5/Jq7Dd5LjfpS4Di+Y3eE+hbAt0R+DkSySNK1gx7+jnnzSZM/QuHdCkgFRW+L9CPRaTPl6ZHoC7s/YmsdN4XWHxFpzFGRTiz1r37XddccP2GUflcs/pngtH9bDvaEVmYhE6Hksjjxhiw9+Jby7ZDUAZfayxfFKnooYApuG5OPmKnXfoQ+IJ4w+8rwi6dCR18meu64/sBPBha/5YWxqqtzsAdbH4jSKBryTjpk8JsHX5YaWl5K7HBrGdE3fSj9QQk34AvHFJ6tKCOe5DuBPqcGvR9ZfarQ587BRz87AL+19YZrAHvP2MmDcMy1ROploWonbWXT4FsqkkVJVub3XKJC+ocF6SLaJ+el+3nSlROiP5RiX7j9HQ19OR4A/+HeD5582wD8Voa0PfxsFnvZwMD2MefMoUXSaloCv3mmQCTzdEf8Ij7Npc/QSZp8T7pvRrgsXMgWS3qRF9PIfvxY6OgL0/+1D9/1wOgA/GbXbVfs8kw9PBjhiL3LidWFEifSEviWcufD+0s9pUuSaVZM75g+QUas+Ig6uYbDJLKNh7iI2FZcg+aJjrluGM9l0rUJodyD958A8azOgj/68C5iNPfURey7Yeyj8x5pJb+HjmRbxnZN7LSdpqAXXkk1E81x9zyPmYaMCvSjtitDI2FOD5fRXKH1R1R3/dDo811Pff1HA4vfzDp+xWYj91BS0j3s2wFfHHAhjrUEnp1Em5AWY7VWPIRIks/jVj9ytpyaLqcykZXZF6rmkksuiSJbYRrDiPTsOyO2HAGG1wL533zsrsd/MgC/kOdeGPwH9mRz0TihoHJ8alndyndHClqrHFRihy2F2ImyKZXjvaCbp27DZySfq/ag0RQN+QB4LM4OkehL8qV3f0RiP6Jsfih4PFGVgMZg+57r/ml0AH7BNIUHDqYNPnaktMHcO93DXgSjhMJt6VOlT7P7YkdPw2ZNnXNyyffQaYntWeSTFI4UVZafJZusgN4JyRf0DznRitAXgTHbk523dhz80n8dgF9f4Dzw+CnoA3vgru1Z5z2rBIHrdZN70aPHa/HrK7HTdc9O5GCn+Q1wmqYfTbkgX3jz9ZG6SgF58aRELo2+6+r8Dyn+JfooeHDIFlVeoT3XreBAbgfAH33gioOPAfi3PZbhnnvM77K5l/0T2gCfoU8z7dnhvAvgM62FYUcKD6Hb0MgID5uTsygL39NHhobjwrh08FyiVsS+Mvvyz7AzwAMgmw9BJPe6mwcWv06k9uFnn7/ivtVf/pP/YNA5S8G97B1AWkt/iMROKmeHdeEkEneyskiLNWYZkx9XlCeHpCdkjxyYwoVfPwW+62jkw99wVxClzvgJP3vsgTcNwM/13T/w2BWP33bbw7vSaSOgINzSGLe6nAOgXNAtg09EUV4mNd8iXQk2xN2vOkA+anKtlUKi5bI+MVKJn/CU6/sa+Uml74rUZUE+5jBcfWyllqN3RON/4AMfuOmkZ2naGjHmlyZot7lPnm1bERGeKXPBpt3NPmitW2F2soXqnO8ZM3b00aieCE9FDp7I8A/pBj9cI5hBKM64u+76N6MrMZrVKa9OxqEDYgHad7tkCbgnmn+wtTCWLcJY3Xbmp5r6dwT9yJlfB3wl+UmY5KOjrxw8Q25qOWJsAH729mcf/dHowOLnODKfTB9sqe3REsr7ruc6ijAma0tB4Pk2m6zGu5172WKb2sQ0CsaznXNSzab1nP2oOhcFz5ivSX19iQfCDo0+v/eu//yTFWf0V3WE+9seuzfDvV0q2UvAvQSfJGsBW3JpkrTKZ0vYI6plo4+RWeoZRgGZh9KFp9xQ6udwnyCfbX/1yotmdcTif/nRXVnu317iXXbnJPIVSKvZMGE/2cyU5yVJ02yJ/TT52AyXpapxGTWSz7RQbu5S5I9wqmZpUChROb6y2it3AvwvP5zl3gmQe2tJuPdywG8iIYbZS5isVo/jpjqBRqOquSdDWKFHJ3O6jXIYwlAuF71IKnXIV8FcdcblKy2FoRMBrMefT9U72wy4XzJqvDgFgLTc5gBNvpdO2VmyMsSWsjat+HwLARMvmvUpZj0bBqKKiJanzykdiaK5ThZ96d0RRl9sE2+7/sBNA/DrOHSAe+qIpLQlA79d7lHsLM35tmPdpeTrwgtuczzgaykLXtKPnzeTVGp9sOyyMiXj1UwZ/ftvXTlH3FXtZ6bdtTlr75eM+06Bj23UMudbz6a9Sr7+I0uTH08i1bLVGtAvhqQKr73cIEzSX7j0pdHfc/9NA4sfxW0fuzpr78eWkHst17Ed8MP4LVnengvNtB+Me4GK461omczCXrFhYYpXfww1kD/iiLw0dfecjODRjP6uK143OgBfrJuSB1tN55ClByUx3LLJNjs4AS4TxepUg6lW2o4XbUYiRxpK8qPKW6bAJ8xrNIEda3dFDaMnH/XEofcSnJOtkb/9mZXSW7lN8D/w+PPecnKfkAeJQchNNzLD8y3PmnxmWb3SaSQnDizSv8Gx46kczeRVMGh9zlNCXy45MdST1YqayJejhZTc2bxrhXh32gT/gWSGztKea9MWv03wGc+a/K5WnndgtpEudlSeXSJTLdI9ns59ivyoybgalSEq2cHqo/4XXRg8PhIb/R3X33/K6IkO/m3Jg63gvkSXSxikwG+l/jaTmN9jbXbMnddkFMvzUjqN6dbfS6DOaRZ9HBzMPb2sET9sy/G42G5TGX3osnnNL09k8EchYntvChIVt1qes2C74CuXJiO922bHLIdkFIumRrxoHZUzh1yeVfojEn0aqkYmOxWKkdgyGU4ZfY9dffCkM/s9jruqkwdb5pSWlnuD0onaGLTScmEkW3i+HOfbVt46uDQ9lgZfKZ90en7OITciPzwwKV9xdI6ABwvJh4doz3XXjJ6wFv+2B55NZnVBWfkst5Yd/NbSfaOegr1zvm2uFgdMPmEZ8PUuO/X9+pyPaEo/u6nIg0To0t9x/X2jJyb4mZ4KQEzFt5fR99cB8D07mfDV6+fbRM4FN7XRjNsLithuhnxN7fOwyZRtrmCWHVCV3IF+aweOn5gW/8tXbE81VOAOt5Yx3NMm96qzGs+4NJc4ftu62MmYfMMjkIzocq67ePDPIfpm8kkkdwD9PXf3cxOGVR1KyRRN2Snpd/CZLQ6JjPRKz/xmWqxwahwQpPXT9KKYrg6+7uQJk3ZyycfsCEuMzaO7TvpJ/5K/qmWh82qa6lHKl56PfInfMj4OmvyUVu4Dk6/EDvEamXyWyGTIgA8e/Mjmk3xJheQzugfI//QJZvFvStQaMqkWl+NQ12HwmSNMPukbl2YKSdYc+CH7NKX002fcZEuLKJi1547PnmAWP+XJlK7hZeseb3UKfGHys+HbXo5iJcrIGqh8jX4v36sfCX3umQe0hzOd4DG757S/OrHAT6YqSIFvLe/UhA6BT2yeqUjpF5Wf49gxkV/PrR+S74zgSTbvOCF6MLB7nvro8RMI/GQOPhPJaaSXDD5pPRjKbJPJ531i8j1SDH1Tun6oeHgUyB0xundU5S4Kfco2H7vu5tETA/zfT3XJZMLWEGtFgA9L5qqlGzf1QxTLo5wWGrkezZLwcky+GLeiB3Jz5U6Z7fjtfoxltWLxb3o0LfCXh/sugC/C83bWo9kv51tDZ6m6x1wvl3xbkS+rbrNd+8UZV7acuvrgA//riQD+6EnJ8Q94oYjVW+C39WWFd4SSvjvfhtN8miM/p0YRjb4tqlJs1kjubH/+4Zv6reNUC+DfdzBxcWFQ7HLpgFbAL9CBhNjZJM2+iWLhSJ/myTcmM9jSpe9w1si7Ax02H781toy/vwLBH00X2VqELpcxbMqpY7zxOZ9gUvmsl0tSdPCLmXwSt2WI6nO9rN4Rs6BzMxg8IXdks7Vnv/T3t970y18qsz86uuIs/k3JduDLyH3R1MxUsoq6pSpi6SWbTsYmP6PyezhlhySOt0VNfiPww1HQwq9Zj3yRr8l3HbzirruuePjANf/1+K2jyguykix+qtgQhQ5ZfvDzuI/vshagF0Wk0R+SDVflp1GDyu9hsUNSx1vWjNjRGjIYjrpcZumPGL3VkdAnyhm6efP2XXsOXnH/fdccH13d27NyVzUrdJLFhhZbRneHRms+9bI/sIBcj817kfW3R7jWnyA0+QbHTu+m7BCSOt56TZxwEyNyPZPNV7k7OZncinw7cqViceLBP7n/muM/WUEW/8xkqoJF6DI6uI13Mwm9nOFty+kJnjF5EWcHRs201XnBgooURvvI5JOkyfcYKboE+XHFijmOO6JajORN9kK/Jl5l7aLu2HP93dfcOrpSLP4Dz3o9IvBN3FtJ7KmsmOaG7vGZsSJqok44mo042VS1Ho7fxtuclN3MI8UX84zJa2mhLzqp5860I0g+5/p1plfvue7+My5fAeCni64E98RauiY6DcHXCsfDwd9FjB+DXFw58DuUNxakJ7NMMAi6QPdDwwU0+c2Ab2g8mMplsFX+Qjp1J3J4CbnD7VTkGNycB++/5vL+t/hfTs49WVaBnzf42Io6wxRK2VI23wmbKkU9GnBvz3gGe1bsENJ83kKmNEvqPVNEl6tqXM881AX31pTQj80+oD/a1+CPrv5lSuAvL/d1ht17so1qE/ce+sbgIKgh6JBKy2W48xbUURrGjPRq/JZoDQWFyW8e/PjUr/XRT3YfMfjztbx0JrxhmacOh0rc2tfgvz5P4JMe4F47tjIs/m0KezlKCtvmOeG9JqjyqcHks94GXznX85OY8lLW0pNT1A4QeYBHnJxaXG3WHB5xDeaCvuv+3qvOXdVMqsLmHuI+dUNjKY9dv5rEXpZqI/hD0f0Hk09NJr83k9V0VyzxPGIesFiHfC+uxfKijsvKmymXGApqaMCgz9ySQj9L/q7eq0tfVVjo3JRKVfCWmYG0ZyK6AVHT6+bIt0ewR+o03r9pgTyq/OwUzR515qccuSQHz3zPjtZzQQ/kKvAxUdmpOKrLYB75QujbtuHL77juDf1q8Q0Cny2nwbdSqj4Ev0XusRUZGHzXDj3/1IJWAwax3KPn23QIw/yK3JBuFNkO50V7UbBbRf6wnXhFWX1ivBFxFNfwDXbc3WPTVAqDf0oiVUGc4JeVeysxwz4CHxr7tsQ9ujQl+OHmTmiFmw7OvWvySeNXeF5OECuKVfGQfC/ZgUS0la04IynySbr0Wmhgw7fYc2C0Ly3+8dQE50Zilywp+CzUlaIGsrVFhV/HVnFcdOlXjEfk3jX59T+inltDXEPnXgW5kfx0DAv9OhXp1mR5LoZ8m0+vv7n/wP/06Ou/lMzJZOHtJ8tp8aOd21OiBN4WJ62CDyofwJ9Gv424hRboWWbaGnryfGv2M2bgZNKYe7oXzNMbi0QmnxmmRziCfACf5B0e8snfcfflvSR2CoH/z1PFJwmhQ3pA6oT+F49z1ir4YgDUkNjGlZ+IOjkmvw+ajQiHPjN2UwsjVeEpNjrX2nac10S9VEd90VdTip2RXK0j74VI0Wc9bvKLSZ2brrs6ld3C8zbYZTnbUkVo60JHMAGufFtzU6Bfh5K+ETu6DZLboJfJS4jclOmSk5j7KKPPS5MvvPmVdCDLYEBELS4TG7HG/46eUvmFwP+n63aZb3379a0dAZ8p8FHhh3crzrtqQusI8BO23diAuLfETjZJr+HWluwnwrleqJA53urPhjrfyuuS962Y7DGIxTy65dh+92gPaZ2G4H969fFTrthhTtbKr/NbmjmfLAM+Fc1lbJVoTDU7Fr0iTkhhWlI6fBRObRC6TeCUEwD2eC8X4JoS94wOSFP2vd5Q0Eul5UutU5Ezg+r2c8DLxnBfEM9W+MGDH+gri//6R5/fbK7IyC33I0vTRSbyUHgKfA/HVtpTU8IPL6sLY/Zj8MNA5Igt5rw6arCfTeFw62BmLz4T4sfIS+6EL9H7pecdTIDS4lsijXVEmpJwY8heJEF7OI9RXUR6/a39BP5tjx5L/1jcIVazLh3SpY4CEfieeCI5Yo3Duidw+RMYjB0aEr5nvBcgZmy3QqKCC2XzwuFB6kPiqRA6NtGuQ8eCLr/N1+sPljYrylCu4qUzZKlyEjAW7iIe/9blfQT+TQ+nuWeqNGn5nRYR+DRMSGRStnKVWTIkFqLvygQ0+5KgOpwOqUNxdlnszbgVTNvx3ZS1pMxY2Avfg65Qo18ffZZa6iDASMYsSfDLLHoyjr1OuMZH+wH84w8/T63s0aXuoTZX+XW6X160xdJEJi6CL7gHPaqNp0ejb7sllxgsmHhv0b0s03L4wfxGNUwOBOymg6bBRcy+pXCac15HWJ4ecVtv6QchYnxFObT8QHemOIugV1OtstSODz58eUT9suNfF/zR+x7eQ/N8Al7q0dcrQfIfBKtDjwLKzhB8kR5Fs19Q/mNZpRnLd9lkoyoi83TN5Kuk/05VEWQ1BE/5GTWHo3nJSc0jTs4a0f4g/jySXXacnZP3PeSuyhPjVDxTvuuIMD5OmOBNP3LdgTPecPPlMfyjvQn+bfcfvJoZ73h0EfSrii3nbKNJye3clHTGNWvxlTEWbRRCSdJpy5t692kTwMMznpjCY6X9hWmEUxSr2bLxslPMYv/KkSyFadMcdkPT1IdHW1mqpxrL0TPpF1Neb9lq15U5nVxMjNvxro9cf92XDtx85uhym/x88H/1+F27aIMqzXpTU4VhGTGaKIWKgfjIH13gYUhtQrJTQKfJZ7xuazKmflbp5hCOpLRxbgo8VmyR5V5MeAHUMVZOShcOtAY/rbhRfMfPPvKtu0/6zzfffGssfZbc/OeBP3rG/a/e3MoVyXURpyyf2piTm4TRaida5zSUD53W2o0LWMOflaVNsLTCZIUusQ8oG8UMtr8u/rbzs5995NXfuvvAgX8C6RPxv4Tw54D/q5MO/kdqdeNqmTtZiJ1xRN8aaMKhUj8800W3KaG02Yd+aajrlPXP21CycsegYLVCHW5SZFzbyQx92rgNxv/6b11394GTbv7xrUt78F1lrLY64+49dInth2feF6KkKRbHkpKUd8fSa86JpboEXsHOf63J93raqpmnJKedi0jk4Ea7z+pqALzbb9uxB/g/CfCPtH/X4V9l5P46TEK2lnEX1a2M4t8JhXTyghrSpTqZ1G412bHA+LM08+r67f4K8sybWvUejPgBofpWUPi7Roev+s+fsP47zvrIb1930kk/vvzyJbD9qwzcf0DkpFm9pScz/avtKH88dhzlBBrTC0RcjkwwuHW8Nq9E7GhhxV6eM6aZtWHYeaeXSNWMmk7X97HSBrPmUuLnrFd/66STrkHb31X2Vxn6wv5Jr3FfZ3BfdCdGkl1hw1CU+XTFEnt93YOxjEl25k2nWng0+gEba8JeeAb0xyF3R/G8Jt42KP93HYSD781n/io89C6FxT/j4V7nPqs6GUtUTDSMUBL1z7JtZF2BpDyk3dm7WNOyOtEPpGefgCz6TVh99fbe9rOP/PbdB6758Wh3Go5nLb7kvl/Az9XCcccAPVSvWuIzRlVCJg2FhbU04Jv4x5oP1rZHoCMPAe0q+tK1U+xNi+3cwZ7LB/7+1u5b/N9ffcqraR9zb9bE4SkrccTywjoMr67RZ17HwY9SIDJ2m7XyCNFOr26hn43PeXUlkCeiZHzHu7Dh+OUdVvxpi3/G792jDP4KYD/BRlRfGudwsQJJdB23+OLdeJq73DN4GJfJ8i85+YlHIBRD6nHAzUE5I65+F6iefzqzkwfdFPhnvG5XeaVxn4OKlEJcZfnkhr6kxe/kRoSxOumMEp77XG9fHfljeDSa1dDLw3+Mvgr4JX8QwwMhX4ppPh8B1aMy3DrwBKxKenRO+b0dU+WizUZXQNA9pTNM4NPOCj/IZraHHJnBNaLoZ+mWxan4aFGXP+uC7un0A9DclhaOapEmA0YMXXeSGrMy2lGLP/pvX/2xf0FPEO6zz4Do/UhYos6G0c7ufvBNhkpjUBzjqGoZSX+4u3vGsZs0Z2S5EaEu4d+xB6D5swyL0kGk4r9PjZb7/Y6Bf8bv/ccTD/w47CvS9tMe/w6nLHBqDw39i+FSaWxsDOifssPU7mQyZ3YuCeoybUpdA92jkouFFyWSzD3zAFDaTvujq8HVc9/No520+Ke8mk8skBORe1ncIopwWTwHjfOOp+pwbFu16YLJ8U3V4eHhoOSj7XdcvxQsLgYB/N13IYXdjhxOnt7ZiYfmnxYw/SxOrQ9nl5vm/CTT8ZfqGWgHfcX+Ncd/1YbkSYL/e/9TeSdtA/zeSBZvDXtJfuqGdP6HAfDtobHq+C0XXID016pVoB9tv+sHtcnJyfG9tVqtGpRm/Yqje0LSSXwZ8cOIkf08H0qDf/LUXtH8U1D4gWjLpgj2T/r70ZbRT4B/xmmbaTvcRxUh/Qq+1m8yqonpNPgoaKD6faxUHQf2L7gF6T8E+KPtd+GDV8EHr5ochwdgMUD67Qh+U4unAilAjLC2l+e1rpS6hD7AtqONiaKrEj6dY3TqrHYMfn9zn5qi1hXusX+/a4vODxuGxoY3geW/WNCfgP+Ciy++GOiflPS7ThT5TA8gL3paZIn9q05RFzM7jTJpfh3iv01a6A4o48WT7mhbFn/09169c2Fny+BbhJrkZ38cbPPqzTvvP8LTrCT/X6LlLw1vQtUjhQ+wH8L/EsAPph/pB+Uz64aW3xD1KmT79fbI7fm/SMMKlWb4bxN9tn3Pbx84PtqOxf/vq1/3e2d97GO05XiNHC5MaR8Fv/IagJKucS9M/hCCPzYxpPr+jP2L6vhkCD+K/uGZMX9iDCT/xQL+SQm/74pBjEw7uhr09XJsuHUq0vPw1/OD2kSf7rr+S39/ebNiXwf/jJM+/sqPtwy+Ohz2n9KR1rCJgVFtUuKgyXfdv/3bj39swpENr9xHxmbwvPudi3X4x8ak6vmOhH9vTageve1DSnUUlv3d+tFIRosV2gHahQbQv79Zsa+D/+/+9G/bAL9+BVHHbEuHyY+6+1rG7sOkOyYfwfd3/+3uC7f6E7LNG3Z7GxuugeFHI3+LdHYi/CUw/OJjQvMr9j2W35CnA+7CTu0CxdlvG/2r3/XYA8dbBf/f/m8XvnJrc+AvufeSdf2Q223u5Uxd25342927b7/9wo9vRcnjPoK93hyEf9MkWv7vAPzg6AzQ16kMv5BCgv2Kne32kxTbPUJ/4YrJ9tEHsf+/3NfEMTchdf6fC1/ZlMZnxtrlLgoTordt6pJrp+vgg8lHnS9M/u7bL7zwQpA8kvwh7G8bnneR9PEahHhnhpH94fFJwb4Q/IHvGKk2wd8L2rPAGaD9p5Rt/8jdxeO5CfD/v785+2PlJnKyUnOSuNZ2sUvcq/ak3QOfdJ97bDcNvnx3aGb3hX/zN0j+hRci+gL88MA7g6rnAjD8k5uAfVxj/kx02n2pVi0h+42rswT7pJfqhLw67LdrUXZcf+DWFsD/L688+5Vbm+AKtDHNk3Jd0CTRMIhOHz/Np9ouHnE9RwSxJnZfuHu3Qv/jvhuS7w6JrB0I774kXT0getDmA/p+qTqp9P54bdHPqH1jhn5PaJ6i+qdd9Pfcfcatzfrxz/gvZ5/9yp+TZsDPjryPHgOva65Hy+pemtrSgI9iB8kHk7/79t1/s1sa/bOits5iTU8j+8rNeYFgH+D3Xb8aap69Van2C9Sn8C7ckA4JoM6hL3q6XX39gULTFTXw/6//95VNOnU8+T7N8927mU22BOB31afJbAeHi078LQCPOh9/v/A/Se6H4r6bkv3xiH3IZh7DlOZSTZwAhNp37brmPKGsezSRKu0DZW35PuhHvnS8ycjtSf9pgTcnJDxz/QYhHeLeM12GLvjZrSzn3XXmUzDVYPI/BsZeSJ2z3/jC7R+fSHEfsT88HmqeYcE+yKLS+MXK5x/4diNWWOe0xNJIoNbQp9LpR/d86S8a23wd/Mdl2aHV3FhkSjN+kcSchnbwoJzW69PdYX/+0nEP51sfps0NDQW7Bfi3n/35z7/qdD/LvewEYU/5w+MyseGWTSWId2Eq/yXVW2RYtwj6WlG6R0gfFIa2wn6ICv3ISaNNWfx/d6yFokNGU+yHD0MnipVGRsSUZW1851Jd+26D71UcJlya4NhBi3/22a86+2Np8KfFguoUtPszkeQZw5hXaWx6SFl9RH+kACrhxC9C+qFHRvOewchGFpklrYP/V8daqrb1lCNKw552qByQU4vq/dEoj6bUdDuXoes3toImfyL4m9tfKc62t99+9tahlMKPF4XhXEOlQ5PK6g9joBdyd/xDF1wsXTxo9Qug0oaQWI4W/M2CX1bOxB1339pI7CTAP21za2dHj+qD2Dq1mzZoPdTXBl+cb+H/4NK8XXh1RCDrLB386egnnZZ/BPojN89kdQwz3eA/EPvfkcdcsPoe64G0ks56/ZtSCGHHIrrnwOVNWPwz7tjcqs8k4cxnHXvkvWxKeKe/y3KBj8788Hwrtc6FcLod0sy9Ka5PpyP2x8GhA15/iISh2A89PGzlTZ8o/KDG4IPMv6YJi3/mw9vbSlDrNJDhFzM8jWIUTR8rHeXMB/LdGUk+WvyJoRB8EPZTSbOv2X8HjrqYyCnNPjw/TmlcOjdLFU7ZyuuBVPBW63HT7d/6cX2xs0orwBq9bnvbz2dHLzvNxgniIzSjfW3wMVnNgeP70MSFIfkf9yPw7SE5lhp8Oo6dSWqh0+jmQV/+ptIQPiJ02q2C2p8cr/oOXYHoF/Nq6Cqb7jnpzLrkx+B/evWXD9JebIDJjBWCXb2/S1NJI8SOM+Tvvl2B/7EIfMk9kj88vmmIThvsvi3YB7PvCp9n2Qlewqw2POWuOPILGpIIfMDG/9Oi4K9efd/zPXjFMu5Sae1XhF0TYscJZf6FF24NtY5I2gHup5za5HgJXDpAfnKCIp4Bpm0X2b9l05jYGhj1ayK3oYt6RzW57GYEq4nU81S8Kw75UH7J4jmn3lpU45+yq3f7HjMts6DrNe3W0pIfyfyjSusMqQRl2xlH7qEjCXV8sORS/Cc6/9uQuvOd74wHQ7L7uRNMAvqzTiecXl6mhyfzaFfT/GWrTG0kjF7fazaJHgehR+Q8NBIGsCh1a5NXveKn9Uy+3mXh4e29axu1+G33Y7nW0u3O4NO0Y5m/FcGfVgZ/yHaB+xlsMjvtlmaw6HbCEYN3YuwR96kxSN25BRTPtDL7tVrJac2lrPtQvKiaRcsRDPPdmhzaXvy6y8r/om1IKf5i0wgM5aqllcXJqy4+59TROuRr4P/k0d4Fn3g5g9L7G3zCRkRnNZGtJrUO4Dslc/JtFxw1wxi8sieC6i3fqR3dv2/fvqMLO7mdroIQbp3xki1CiWAyfTjjtvRjsNiZQMRzJXSmfrJa9iTnaOClVALacDGsURKtlXmAhQtHXnF5MfAvf2xzD5Fu5bdCZWTFgE8wIwOKz31F/sdcZ9p2Iu43VfH4C5768Ysn/fnbP/WL/fsueu41jjbnCNmUPaqCly6eDIbgI0CqW62Vip1xrXQruUSmVFrYLEPSA6uXde0lTgRMZqlBULx25KKLjxx5xZkFG0r1NPjxhScriPtQ5ju+cOtcuHXBsadD7m/ZtGkK/82GipTxYOv82Z/61Om/PnrRRfsqPJzzJUcbwTHYdUUk64JN7jQqABD7QaUOoHnSRPdHC2Pa/eyQDl5K6U6nNhj8iy4+R2idIuAfv6LnwV+B3xplPtL9MSg73/rxrfPuFGTloNJ3S/7MkOC+dMsFk0cv/sbTp3/l86/61NPzzz33i8pO8N5z99AEkj815UxM+DMzY8C+v0kqHjznjrn8hHJsgsEXNp9W9h4B8EHr1BP5Ovh3DcBfhm8NGTseVKU4Wy/cCgta7UThWkxIBqHjgMtycd9FF93+x5/6yqu+8qmnv/3cG2/f5jg7KxO1cRdfMeX4s1u3zkyMzfjw6mByMhDoUwc7kZxw4FOp8IXI/2kh8G97ig3AX4ZvDXEsDyekbL3wMJC/ULHRbzmNnnrROt8eg3SE4KKLLjpy+tmv+tSrwObve+6NC05lWxDMTtZA7Uw59sTM1mD3jAM1KjMTU7ZfGw8c8ejAp584Rp/JUhRQ+Oeg0IFVCHxsGUsG4C/HtwaZ74HhroDS2bp1voKqfQqdO1MOBrFo7eKLd+8F8C/af/qrzgbwtx1+4xOHgenKwsInJrfCCXRqaudscHT3J4IpCAnMBJDA4wQ1hT7sGCcK+h6CDyPG/L0gdK4C7s859fJCGv/xXQPwl+db4wEXEF3YuvXw4Z9X0M+DGWpTDoI/ZUMnneAIgr/v9E+d/aqvvGp+21fe+O0tnDvzO/dPfgLyffhO7gS793/iExVQ+yV/DCQPqP2g5AjBAzPuTgz0WVm4ohw82oLEv+icU39azKvz0XsH4JPlGW4N5DNB/uHD4NfhODyCMeGymbKdyYnKUeT+om8cBqXzlVed/usXnnjVNnA2grLft28RvY47qb97/wufOAqyp+RPOH4w40/ZbilE3zlR0EcXrLN4lbhaz73ip6PFvDofvWcA/jKBDy2mAFDKz9r685/PY+KNY6O/EaGlToXvPF3cys8d/spzTzzxeTjefv6N84D0QsA/sW9fhaC/fefR/a/c/4n5nXxiBiYJ+bAmsDktFRM2y/YJcsqlMfjPnXPqmav/WSHwHx2Av2zfGVOUCSnTndv+8OmFKSg9Y2615MgoEuh8Cf6+05/D345s+/bnf7EgbjI/es6+2twc4j2/fz+Ind0LAD1EBWYrlUoAB13cO7DhGriNTgCjLyLZldrFyP0Tf/BnRQtRBuAv43fGTju4V2/Z+Vu/JXIEuD8z6WAo1a5MLEips+92IfWPPP3C5z+1bYu4y9u2zgaUwPOyc9vu/ftf+bndu3c7MxW+ECxUKj76iMDUT0v0TwC5I+b14dkWuH/iD95Qz+DrhSi9lapzgoGPk1LE71ue/sMtIqxaccYDnLVhVxacrVLq3P45wf/Tv/jKC9uQ+7nKTmnlts0vbNv9if0vHNm/f29p6yznM7NTztbAn10IpHcHU3goPSGkDoL/3BOf//yfvaFgPv4vH908AH8Zv7Onsgx37hTgW9wNXqLYo8ipOAtH5OH2G8Kr+fRXPr8fs3V28m07heHfdvjwPIB/ePfuT9SCYGbGB5Pv7PR3z26dn9+9e6vDe7iNWqdnSnIXpM4RMPh/9t8KWfzR1TfdNQB/Wb8z5KsJz8QWCb7luOMlTIgE8Le9Rpj6P96Hv83//ImvnK6XIm7b95XTT3963/6t8zvBf3/oUDDjTASzO3cGu+e3bgXpv9vH8kXWD62k2m/FBBr/CHD/xj+rr3Q08G/rrcLDEw98RX6UMUnd0iYGJt/xnZ1C67zwa7T4+/7wBTjbiiIMSf62F5577o2nz3/u9qNHjy7MVvyZ2dnF2tatvrOttnVh6yeOHg0mXExVPxFcmh6ENxa/8cQbQeEX7rJwW73CQ6tzudQFv9YJCH6afMg98OHNzHGI0aKtv/CPQfE8t+2PP//5b+8MB53P0ae//alv/+JThy/ct3th1nfwUAsx4K2+v3V2PgjmF7Ye3bowAcwzu78kvmWudWnga4YzPN+6D4VOA4OvgX/f811ybbdUqWOdiOBDXpmNJ7TwOlWCcRvfDfVn54H5w+jVfPq3vvL5ryzMwfOw8/DC/m/snd92OqwLf/7K/bvnZyt8AlSOP+GDV3PBWVjwYRM4OjvPceQcZ90gsbO9qwt8Ucs4lFsvWJp/4QlIxR8t3FAqD3zL1Nem8I/b6pXqF/BZR/toAflgl20uW/daUEZYxT/NgZfz8JGLjn7qon3zv37iic/Nz6H75/Rf337R557YZm17+un5pxde+cILn9u334dR6LPOFPjyYZeYn996dPfi1gXaFPdW86tTnV6sdga2Ru33nN2fO/KKU89oD/w8XIs+6C1bCOPLuj6Ks7lHjoXjRuLBI14nIlkWD8nns4dcFDuA+Vvmv7HvU98+/JrnnnhBcD/38z8+/NwT+7ZZcBjesmXn0Vf+4nOf27oFwleQm+xvdXaC3gHP/v6j8xXJvdeNfTmuAKHt93uxOnLL4EZs3Qfgn1lY6jywqznwrZZ1Wov4aZ8usbBSF6szO3DRz1T1rjw5tLgt9mULCdu20O8uG0pA21zxQwLc2+YP377vnNds3TmH4G87/OsjT3xuAbgHn+a2o99+4Y375nfuhDSGBWfnwu55lDmQvrPVn6UMdg6HFrhL7bWAsdtzmVoFbkc+S/Gf4L24rzknlDqjBfLxH7638DjAok2Vm+Pe9Dr1p/o7bWcVqNWcwkl/KGpL0PITB/2h0SFNop9cfngL2cKx/oRvEUJnfv5zb/zcvDW38+ltwP3tZ//iF/NbwOU/68w54MDftnMe3Dm3H/UdqMCmMz6td9U71v1IoK/1fWxmtXMm0MmH7++85g9O/QuY6VbM4hsCt/nvqxPgZ5+kzAG+c6vDFh/x5lTNhU5ni9CW0Ld0o2VTK2cGIFh48TsHJybY+y3bfv30Hz599PZvv7B/G7wpfxbSlX2ott259RO7IWPB54RZdjXIN/id045C+NFwLmXXmU//ENGXgVj3n556pnTR//fLb20I/i8zFbepN6bvYsWPqOafs8GFsLqxNJdAmxY/nMUtvlDmdKvMflsCC9OSca5MOfftbdm6/+g2C2K2v945f/vtt7/ydnBw7vRnt81tm/X5HASyts5vnXXgIbHcQ8N+3sm2w0cm1YRhmRwSVvQAnvWnPxWTni//6amn5rl3IvBvTYOvAcO0MbYsBKhbLoIlWHXfvVWsp2HY0o3LRge2dnnwo83VPWW9chxd+vUgwrfwh09DqsLPvw3z0ecrIHPAg+lABGvLnLN4tLIwLwaasVJt2Le9JXSdLU9qhEY+dMI6C2uvRn916ivOecWpOc11IvAvv4LmjAKMGrhw3bD1M/iNHMWNVI7EHvG2nRFHLYm/PNw2afQt0+Nli2hWgn1MQN4Ga6cUUzvnD/9829b9t9++dRtF5OFN+P7OOTofzG9bWNiGX5gHMAk6N3S1jFVuXUHfCi0TiJ2f/vSnp74C625zeoxE4P8fKfC1gVbJZo1czf0pdumsnl7N0yAzHcV1Ef1sEkvNaqNKDhU0+jkPYVg0CGlo4jir879lC4gKcPRwvg1CtQ7fCd8cvDk7K/Nw9ljYWtm2TYaAobuOn19uvqK418j38Hz7ile8QhScX5xj8iPwb7qLJu6F5CLTOSs6vFnFdkur78i3Gnbsl9gj6UNDYT9vuUaU1afiytlFgkb1LqAnykhwtpNIQgbS53Le61wZjgNz8Bp84RYqX0b9Ur0GI5a1MkpPNDzlj4TQ8tnXTGLB+cVXveLH9cAfXX3fsywVrSXxILcoUhMbvYJmw+o78q0G80dFoz3ZvMx1U+A7sdzHHbeA3CmQe5Lqj0zDh2BLuUHiD5ate2TFc6+rwZBaz+OVADomw8rROhH4eo9w6fwQt0506LGlbcP7SkXrErgdhbZxy1pR4MPPzcQYX1tgL7p5J9kfse3I6DMR1Wk/WOaFJ2jxQGkzIOdwIyjPmQPADfuKWCuj4kq3+UrsYBtZ7Gjuzi4uLtZec6px3HMkdR6/N62WPDFgAgohXBdrl4V9g24XiD5u47SAY7MPwM/GKOrOWEKZY4fWHn9JqvyReCoz3A1P5t50wuiyuDuy2lVE58x4n4kfCI7NSRq2NO4bg281yhnRBgAJcFUIDc0zNCuqVGAaVr18fK05vvT3KXPvuNCoZUyR70qrL0/O9EQBX71Eci/UPdh5vBqOJkIkhCMh+eJ+oF+747EjMTzBiyZAIv/iv4QUYj2cBNjBSLriniSOpyzqIy/npew46fJ64GuBW0upS9itbdcvlUrIPc6bFzbfcWwpgByq+Tz7lvzMD2DlJAAq7jlij9yLqqZQaJYpK0s/T2TzuQrgj9COomf1aw+VVKTe9OdEXD/8s1UnrUJ0y0zFzCySGqBgnnOug29p15aJB8lB7Eto8CcU93Jr51RFFxuR33/gG7Mz5CwQvKa2xB7PjdC6C5eWtQPwx4PJI/KNOr998NoL9lttPCbpv1k5byqVoRL/Rb/o6cQsq1mtg1c9kVUAGj0BPttxwNA1OQT/f79jc8JDKbmfDWYE+dLchxY/tPmYTJV3RhSVVlb/rOgKW8aET83eC40jnIw0wT0cM7HQCTrYJMj3jORbHSxpayUFpkHylZUF2Kr3N8v0t/x/6aTWwTFY8Xhb6c70kj8kB5OfC/5NYqp59MmYblR2SgGC77tq1KotZnVE5MuTWy74/bUia2UEXxyYJPdwWnId5VlPL3gO5pga1hBGuqHGm2ZcYJ0TGi2Sb7WV/J732VY7FSXGN5dIL0k+i6oSgMd+9sgrkxoLznYdGM2ROv9s9V89xbRLBYeGMkPugxJE/spldePKYjplTD7K/MxFTuxb/US+AXxt9pPq9AGuHPQT0pxV3oJnTlvz7YDN91LO3y5V6zXjrVU/aVrmJd+ePPlbCRWTMOGpl6b+lr8lpK9u6ibU2TTyHPlZ8PX3gCr/nxnB//TqvzqmiTUhnST3GPAOhy1CdJCpkCWQDz4k8BaztMm3+hR8UzVzknt4zsHYY8d5Vi7T/AX/yBM23/Ns3tVzZYtPeb+cugp4eZm+GTGWft523H1rWuyEUud1OvgR9y46K0g55F6eeKlyWIvSfU7M5Fv9u4wHW/gVOzs5wtwz2nBpJh91vk07XPnRHvzLd38yNX2ZP1pp3Otm0xoMfjq3GF918Jo8jf/RD8d3BL8QL1WhfqGsTnDSwuGv8EcRwRF3VY4aNTpGVgL4msDHg63gnpeJbu3Lhl1Xujf1ZGXRubK5Gp4uw5/7WkO9aaG/GWgz/SXzuiaexRzBI+WIlTp9pG7m9utuzQP/XqIZ/DL1q9UZm4lbmDzIwfkNXRdTYiNH8jNiZ6WAHwsdLvo6oc7hjOn+y9TnaRfKU3KHy9ngcMW8ei67ngG/mRcuy11OmI5MkYXunUtc6V3339oQfLxV7mJ1hufs4nOCfFuRb1Oz92vlgC8PtjYafMrm5iLsjZ+q2XwegS8OuDbLGqLlY783b1PqCpm2Cd18WMk6FGXw9c+N92MQO6Mm8O+4J3wZeu6coBpwkjZt0W0th+Rj+CAjdlYI+JrQsSyoiAJ7D8cdova/3J+SJIV+WLzDPJt2oqFBx9A3Ffd3/7LmaCGj9mlcjZrU/qHPSftW2r9uv+64yeIfBzd+dE5mPDgU2Mxo2aTBC20+FkpQvtJMfsLckFjgczzg18c+YR7wGoWpYyh2aJFOYctHfp3nIKv867xy6faVtPc//PYm7xnbdVIifqvAf/KpzVFzC0r9Q4sOy9vQpeiX3mquxM7KMvlpAy64r6C+Z42514y+yA/UyF8ik1+cfNK35sgypETEBt94dVOenQh8FsZ3OXGqhyplpWly76ssOcViLAxMrlTwlUcHI7Ywjg3SQuDv5cafVg51Po3AB/L5UpFf8B4s/60yq5yUt6j+BpIVOnltiVHsjOaCT+0yDWp+fcumNnIkH2MHnBJrpYmd6CHnRBl8MOAikkEKbhRlKrzAGvjUJksjdoreg5zmZPkvIXU+vaji6TgdaYOfe2X3HMhKnVOeDyt3OHMOBbTBjk5oeFdFelza5JOVZPDhOUePDuxsIp5BikukJPmqU/eSgV/kLvTjrSKmDn9J7iFBM07Jpx7T8pNHU+CHw50h74zPVjlreIKT3n15U2MzuOLAFwYfQ7Yc49fFuYdPVcG/CHxPD/ctDfkFbkWUstNLGVPGIG+ehyfBPYlqhkS5jhqd4al8TT1zYVVi4iEb4WwiqJDGJzgSd4pE9bpCTT6TJ1sh8BH7cjMxojDaHWodUdyzpCa/aBpbfxTK1Xv/JJFaTqIoYrIkjX7kvtuSFn/0tO2RwQ/kwZYU2MsjsbNCTb50ZQqhw2i5GXsf6iSqp7ORJRc7Rehv6W6R5dU3+VU5VmZsgQqdy/PtFWeEJl+C/wHlxgeF7weU0CJHuLg5tsHkrxSFXxYeHRA6eFalpHlXKDgB9F4AcYaHtdTFf30s9KETYirFzxP15XCHolRqK3dghwY+2XH/rzSL//urb7tLgA8ONzD4oGaLuOx08iOTv/IMvkjDhpBt89xL8udkN57Q5PPlMvn1J3X0+nlW5F/Gla5R+1KWn/HqJcFnypl/nwb+6Oonn2ey7opVZgTHhQ2auqNJk7+CXDrC4FMixsm28uiUdfA97AbLlvx825D9nr9nAvq4ATlJFJjnXUrGmKeBz5JpmlLqPH5MdeKhMyJkS6xmyddNvrWSDL5IRUZ7T1v5uaDPpZ6zyZbpfFtk1FrPB209SovOb0j1LdfA98L47aowN1MonbIzS5uwbWXd5JP+dQ03NPhl2hr3sm4/PuBiNZvu0iS9MlazX9qcWs1WF0v0sbOaUkVX3y2byK6SvUXukQaf+RXSxJ5OIq9FmYXh25XlwxcGn2GzPtKGPp3TTT7vHZOfLofsvD++yyWUjb+JdC0I8JXKv/54DP7rpVMHXjHLSTO2LbZmAhNrhaWnCR8+GHxo0doW+DH5cPWxJMXqOfI77JRYwndAGs2p8FQ0S4LP9jweS51TnqJiwh5zfFbA4GsGC7JXymEKlreyyEfXFrPRlTkHHXNIM5n8iTvoUb2GjS1hlubyob8k74AUndDiyYaL4fH2jtEI/CefF81QOfUbGPxso6WopVKcqrayDP6UVPgt3Ae14ROVoRwds9CxQ6xeNfqkk8X6rbaW6OhwONlmNGo5tfmuN8QW/5gcdsD9uidb01sjYYBmpWkdoo62VBSfNI77U5m4LzwPc8kGewh+Oc/k96DVJ8tl7Lu0InMv3p331G0R+I//awSf04pTJ+023T4/BX55ZZn88GgLPpg50ihvSeyWyHxZNl4olxPgl/XMBQSfM9IPwJC+RT3j2WFxuyzyzOuiAJbI1IF75+YbfBk4Q+tXTldMhmVJK8rkxwZ/bm6uUakhGo24/wrL9BinafIp6VOGSH8Ojwillmg19cnPhOCfIhIWQOlUcjf1KOFNNSqM8xTxq5UV+Gzl+DIJtBShU6jw63OfVPCyCVHGbJb114gegyzfnA5Y7Sz2Hkn0D2HktV+X4EP7wNOYUDrOFMsx+CSchJXoVRgGelRDmZWkdcQPLAw+gJ+fuETTfaRS5j481yVUPhE1a6SPtUPfrGg+Z2Sk4Mo/eLIEf1S0D8T0KScvEUvWJIJLe4onmnRGIkgk4JJENH5FKJ0p8byTOueAIlNIUOXL/ouRL58XbBw2eAg6FJ6Tt0tMdtj87jCAhc2kcHCxM2c2+PCpop1S2C1WgR83tZLnW4byYMWAz/Boy0kd8LXxO2XdUWwCVk9PxhcX2RyVtcpJsB2sZgZoKDvlVODC3/nuPw/Bv0eNEyJ57cEAdzGrnomOsVzmyWmJHmIfL3Y7+8ano5QO2ULyXhLXkWP7BZbKfUk2vUbcyzH4RR0BWmqn7MymDlqca0NXBo9CEb8UkXesHIP/f9/xoJT41Ag+EoAfV4Ody8LHp45w8aYs0rjKnKwopcPLeV49dONM0aiKPDzzmJu9iCzNhMknBW2EyJ8yD/uz7aloD+bRdjBAPccbO4dzr6XGj8A/ftpmlPh8JzEpHeDexi77YZGtmAfBsSApEjviZpQF+CvEryN8OmjwWR73PHJwwU9eVuGRPPCFZSBlTesUPA8h91aDUThcrmg7SGThpjoaWysG5yatvcR3i6houfPdr5Pgn/LU1+TGbTb4fAqHIoBPDj0WwmWNLxYJ6vp9FiVKdGVoHUyyRoNPcwy+Vj+Og8dilRNpymx3r7k5XesU8/2CbWeNXD4qbMyp7m+mYataj5FeTo/oaqpOpm8A3yJObHe+VVl8HIYip9oasAXueVlrPC5SkXGnDk+4EfjllRPDCpWO+U5IzMoSe91/qY3SiqarJELcrBwfhQsdbwskDMLdlKFjcLmZ+lubnq9lsPxLOJre/G2ZNPlwQe78Rx18PKgxarj0U0LgEz0pRdh9LqPzcVy3jDvJytA6CByMADAbfMLVzADCKEu7zOrdoDILVT6Tx1tSxLdU5waLDx99zTb1WmdCTjmX0ievi3875r+Hy4wa0h9FYGkGfJMTXx5oMz594GLKYPLZColhEWwCrZRO+t+YZArzsctNmbSkySeJSqx8xZXw6Zsa+GutXWwcRyzdzWVWDh2snZgI2mczus0TumVeCadvCaXOjwB8ZnZmEp42ZWo/p9gVrEz1niZMTAlaCVpHKp0po9IhYUNAPUhbtGhHBTzKAnxKCSlQ9FunxyWvzM87Fe3rUL805qqNqo0ks/4fXmYEf06Bv/nd/za2+HgmMvRWEBeVmMC3LNwiaOI0NweeC5u1fy7pAS++vCDZNxMFXxPavmBz4nIY40ZrXMCvE0r8uZxIAvePzgf79tdmHa5OFnQ2GHObj5+vAOjrYyUdBcpmbQ7dma+7V/j2DQaIJu99PMVUhOG5oWlmQ79OazN/l0Pim5SOcp7ARUxe1II9BdHkl0UXZUYKuPIV+LlPFnHmndkjk3trgeOqF9BSS+Qrg7YiBnrkce9J1xda/H8jwb/jHgG+YVun5nKYUOxwkduj+fIZKVjA1cYs9yXx4mNqkkHp0ClxsGWUteaAm5Nef2HxC5yH4BWx993EKvUdZ+8RsPl+xVG3gc4EJdcmK6z+uX3ysTuJtPjgx/93MkkNK83hSSCZHZUmTQ33Z/0KjSZl4WGBlXWtI8DnS5BvuxRefDv71FNbdQpldd9NfNVI1pBgEZw6eDbUOiH4hOR4U4gzyxf31RYX9ztTtroN9vDMgHxzsENt15v/+gMC/Nsk+JB4bjT4Efaz1fHJycmaHxpiCETi0NdkyKbOBt43vmGZkpxVOoRmuW+qlyrBtmoszGdjDf06MumPmGZbRqfZo5O1vXsXF2ehalQ9tf4w2Hx+opLfAHyugX8Tgm+S+HrSPc69rc64flCbfGlCGjXZPq2cnvZp5yS69U9oREj8LPjSG1ZO6hzTZ9uO65dw+b6TvBryeBv6GRlv4NdRbra8Exj+izM7W5nfd9Xk3tlKRUXQaAlt/olKfi74zJOTCqDaXIH/ekjVYUbw4zvLg2AmqLl4Wf1NF1TF+baMuTnAQep4a9Q6fRUZRIUBF2ku1WVPjQKgdb4pc9xSUB0erqq1qVarVWd8Ozw5imLcmHzaQJGEAUWSH4cilYrvX3XxVVftBZmvTqh2ADa/QgcmPwk+U/2NI/BvOm0zmpQt6StbjsJTllPy4YbWpmQr8ZmrxkWCmig/AiNmJbrVlm2yTBVFHcxQw20xzT3mQJZD7g2qhjpwjarVYAZWgGt42MfLtmnTpmrJYSaT30DreNSY45xYfLbiL1511Tn79ld8rm6EOxwEYw4dqJ10MI4mwb9jszjbZlx3sb2HnTOAm0ql3izPXjCO6fhzmP/A0sN0s3ez39rCMJPE5zL3PS9tjdizMBO7FLigsBX1w1VbqBTHR/irs1xGbyPyRSixbgUi5cmcyhyT/+9n9x65av/eALqByRvBSsMB7DNsAH4y1wL7LZA0+DR9YUn0EerPOmUAf5GGE1dmL6iJPyZqECORz8myVpB2ReJjAgPmAeT4ccDYByDqh12LxdyXomFktjtzaBN422EbJTr49ePcGvgos3Iig3B3FoOravv3XuVX/PCOwfcvuXTg2clOTEHw35kC33C0Fa/3/VnKYM8Ooq/AggtKYY5zBnzuLH8ibLvVV2mJL4SOdGGZsQfqgfYSUB0Mh+A7elq+7YPZH3YIDoVXVp80yOkLA7eK/LyXOT4Qv3cveDWdEg/fURVkvsMG5Meh9fgvm+8YrQN+bPDhwvoEwZ+1otxbd3zSEblcTOCQ+Ha0QnugKWp73syUxCdhdwTTV7YB+zEBfpVDdkGpKsGvVpmeIAWWxB3eND4B11WBTxoFb6OkZJo6UiQ/i/iXVCp7z7lq3zkQwPXU9/OBfH/g0zSSsfmO18fgcxP4Kmw1AeCTUnDIjessnPHxcewqIme0pL6d62SyHPqIfSJSM5Pgq1or01elvsS+NBMM+/jjAnLDwuD71j8k+m5BoHWiVi3Lzlyx1iEFkpIJSwXSEjPkRt7uwPn2yJEj+6AhQJiyiWKnsckvmFK9stJ2vvbXb9LATzt1IqFTAe79MpsNDjk6+LXJkkWj3JyEX6fipx8G1kfsi7htEnyOXVWY8Ss6JYm9AN+W4AfD0dE2PZyelsS83Bh8uy742pbjJVxMTM4VUh+CM9jiviNX7btqsRKGsSwUOy4tNOuTWGRlG/1UwPHOd9cBP1I63EXwKYCv7qQCf1NtkhOqevYkVb6tmRpVG62K8+ptAKxH2BcwJjpmiYOtuY2vH5TCBS5Mcc1cZfGDZE5s+KvIyifh6bau1iGJTFciGrwn50KpqwrRxdlgci+482ccx1P/Cu9jzGakYD7+iibfSxqtr+ng00x4noTeMgQfpoAuojcz2gYQ/ECa/HIafBr4iWk34WhEEf5R9UcktSeERaLd6BTQ/Nl2izTw6iNQg2a297ykr2CYYzQPTO2wpnRIekBI8serAz44hvU2jXBtprGcnBluL79kBOSPU3EpPEmWeiDcKph8VielKD76rWidnyhDk1LndfngU5WxZgvwZ20GO7gGvgvgo8nHzsA0M3GxpKtLLNBjUSF01A2GJvcAEVZj4ZvE+HLc0H9p0ZepGHqLRKysNx1snSAJftXG2nBbgW+TfyCNJ5TVEfm49chbFc+mpwD/tJpSH5sP+Co2JEpACh2J23lCKpA/5oadd7JFMyvY2Cd+PkajceXqx31Lwo+fVTpS01QqrgDfld5MZcD8lzaByZ+xYq2jfy8/0H3IjOpz62RbJEk/Y/EjgR/wBP4ekU+LestR9Wh7T0DL4BPtKU2sSpJ7AN+BmTIWF+BXhw17hPyqiYJFlu/QFOAT730bNp5/2fnnn//+jRsvvXTDiG1PT6emdstFbXkQkdechW2Zba7sTWxtUg/gCnftROCrybcYwJLuzC/XAZ+7DiaDzDoAfkkDfHYcwK+NixupqQJ1JZ1qwuSDGSSZwY0h0OFzILvCiBtExOGNEe2RoFr9dKtN9AqD7yXA5zlCx01iX5qZQfAh9lVVSifb3KXCaTl9srHrdOa04RfvIXvDpVduBPiv/d3f/d13wPrday+DB2Hjxisv3YDPgWb9xSaJi+kr7PCIl5Ib2lOtdKdmBL6n9MSD71wd5uNn6j9VF3Aw+BPC4jvMWZzVwC8B+GDyZ4X5KqfBp5DHqTl2sII1KyTD9mtIvugHNmWLP+HNQa0sHwO1O3C1RwjTxaO9vhvoi75BNK4zgLZSpnitK2JWCfKHXQS/LJQOuMC2pD8Jxw+Usx2h8t6XBF+M6xM8v8+2N8C69Mobb3wP7ADXRut8+RhcugEuzrTYATTsRT8Ij8Wb6wnDfcLkq5bV4nLfo9qEQ8/YLPjyr4Cs41cU+CVNywfjNSB/0142F+3d+rcKAl83+Zxa9cuymNqOZUM8m+InIOojsJwRO7nES3ncubKJ03CRy8WS4PPIo5PiHg7wtBIEOvi++Elleqbhk2RdeGGRL8C34qQ2T5lzWA899ND74DlQD8KVN/7me/BROP/a//naa1EVwXNwo3wObBo+BfL+Q5Kdd8KAb2keQyuc0oT98T+rwH/8WDp+FSkdMNSO7/qzFWYvBuW4flGCf2jSISbwwZetZ4qICGSh5sBMSR/IZWRhY0hnxMmwLzZ4jr9yjf8CO0CBt4GqO1Y6YZORNMOBqMcR4atQ6QD4woCUEPzA8EkVJ2vwCc3NJVOpOlbeTCcWPwj4KLwPHgV8EOA5gAfhfH29Bx6Ejbb88TPP3okRwLVUbAbv7mvDiSh//mED+JIBS8SjIBmEQXomFa5JAf4igl+rjgei6jzRvAT/WKkGvp2I+FvNtYZTCXDhJqCeANu4pAKKnoBG+Df69h6Pe8DqBp+kuFfLCY0+gF8SbnnwfwUg8csZl46retAmPZr5FWuc5/QONwRAks+CeAze975/KR+EK/FZeMRWnob+lTrNb+gp8CFYhZ0bvxmC/9kPp+NXyv3DpQOzguDTYJGH+YSkXEWNL4+3VqprD/7RriYqITDRt8UeXPE2MFX/AQj1f9y5u0XyRQ+FEPxy2GQk8Vk85l4Y/SAEX0xSciX4mcpFryLfVOq98TytA2muLTOhPwagix6aDmcQ894Hv94sqwYr3T4rCT5V4H8wsvjHMuDHSkeQP+tAKeeiI2PsaMEPIfjVam2yYuxhC5kiM76WcitS3DVPastPgFJCcBBw7LwVOoJUx9Rm2U+AH58G9VeUSky/pg40NoDaEzjqilNUBcF3s+BzR25GU5WEyc8T+bCZ0E4ClMM96RnEo9M4TXRA1Jb5o8lF8iLT8q4mwU9LnbDWk4db6wRoHn+xgictDKMTWkPwebk0OWtu3oxFGXp2svRPduhisdgVVIf+6EIx1iT4VtzunppcmW4wlRz5S0O5Iy68M5wDPpde9EopAX45R+Q3BL9pfOGN2mypCvbbsNu6Cc+uchzMM5NPioP/DMXs8wz4lMfiBZzQixNyGK4Cf9zF34NofGjiO80C+G4yO5lymzdoYtrcdWVhGGBKCaDsc8Cp5v0veLup5tSJFH7iBSU/c0KVZ9wAK7SsKShPhoqUjMZXPnQ4AyRiWMyh7Vn8kCjGSNQIWf2eqldkdgcNfvKcnVp1zDZNf5xpvta4pW4Z01eo18RDEvXKNZEvU2e2CLdFrPGf2Z4CXymdsv6pypFBJfibxrG+iAa1SOQnPPmoc31OTFqFy3ZWlHXI4ERfV7I+Yjr7hlMcYvzzvx72EKWyCoWYuCf+LMucMCFLcwZkvo1zgyg8BIFrzWWbNKiEjloSP8ecoYn9KgrH3EhULmDl9XqFsGFTQif5Oq8+a0mQTS/1DI9HE1jjICXZjYiEv8tGxfiAlHEkK76dndt2psjXwPdEI3y4BJHFf91f73CICXwly+WAej5TQt8MbgNo8bHTAi1Vxyum8i483eZUAGkbHg9jUR3acNNJEdopmHLN/Ne/5QJ8+QrOI38+0RKRuZV03kq546LGFzcDT7p+5jhDpNJBV/CUuqQqmdXJEfnFwIe36Vege+z8/GwFsuuSucs8nq/LC0dtSRzrTTJOk7PuNKrD6XflKOYQRR7q4WyIMpsO6PLF4b0cGRHhC1xXPvLIRliPPCKSOfBdwoA2biYfe2fiNCDN4o++855kqbkkkfDkgdUPOG6geOKlh2ro8HFrQc1Pusgj1TscNCr6lLlo8SaQO3+kRSVUTiZERNEvTutauwh8oXQy3TFpybFIFnzRdUIdeaFlcaiGsn1ICa2Ou0Q3vTwnbb4Y+KJR7IK/e3H/N74xG7pG4Vfbx8Cya9efRmrq4t9YZoPxrQu0F826NiOte191qDFeGUJ95ZUb1Tq//no/rPPfL/60EXLyHGdbgnwT+CeHk81XZcBXp7zE57oBNm7B20FIFauxnGq1VF00zyaCAryZCUqaE+zheZRJJxDr3EOgpwVRux75RO2H+PQ6dC4bsvVZ3hym8ANuXfDt2qZS6oCQo3WKDE9FlQXx40/s3fuNI/u3VXiYAe1i3kTJt1lTjm+Z18Ioi2oGqDK4KhFOPQqeh1CX8y21F78+a6ilmU4wfZlYkH4hfk/G3iD6hqEI+MQNYsl9HFL1vDgxCX6z7UtvfP/bLxnZVtnGdUdKMoKFEaUP5oGvzrZ8LvmpTiB6ddm406MK4kFtuBTUUhSpv2AUx7dJK5DGI8B5Zph0Bx4CyF3h9fb5GHx9ylecgm9bpH5lJYghKMpihJH0Nir/tVYbTmhtBlGSFsHHQfQwo64aXLUf+mdWKgsEm/F4eMaaGZaNFkjdNkvJb+jJEY6RjCmbguEG9SGZVoZaWOr3pO1ylFiUBPs9G2+EJbnWsbbf95CWbVf0GE7oyA9/OOIsbDOYfPlU/wP2jH0mTFlY/Tv32HowX4JPeOr28hlfuLad8PbWsJ9AzTGCXxEiv+UGFxn3l9wJiGhL3zb9dSu8I/D1jJ34ZDtB0sehDE52aWysRNOFhyHs7iZM5NELRFzf3B+w0YwNRjHEBemzweSRI3uPLnCHqmESqiYgVQlXn3tVKIfCXLmApRIRZCuuQ/0Rc32ZMtgZBfIezJNIQb0hUpzve0gDu5N+VXrJ2ysVtPlp8kUKiLD4XxODzRX4UwnwPV3iR59LZ8XplsAUgi3/AFq3Bi7LmVLNNYLPEfzOdXZRO2gqStdq7RBlRcCnhkOH7VOrUW0J7Apjfj74s5uqYCxYYoew64GfiytwD+n/waztH9m796paReQCYi0MGZZrzCakbkPJlMpRMgUTmak9gsnQ7znfQPR7EOqk/ojdCO+L0ocY6zjWRUipXOJU5ndqYicFPnlQKB0B/vf/tTOnMURV0DLtivFnuGjN6EBtEeTcV9F37QezRvDxdDvjd34uUCoMUqf9QT3w61r8sqqmNPVL9p1sK78MT3QWLL5t5RQ8QUc6MBa6hOCB2f/VoDEXwMmsLZVayV/cv+/oXtkiXxh8bPQwrIrNiwl8Ufyr/DIQpNyAic+/+Ztory/VLPX0QzHTPZvywEZA8plMvohGIvjfj8E/lmi0mDrbRp/rzIjbjodjqOyvYbjSnyjNEBP5BLrYQW5ydy9L5B9Ihe4aDhohDRpnzqmm0hmFnzH4RiJ9aDXq5IBPAfxDY8mkhRmXtiJ18KBWqQWzi/v37t07X6mFTS9s2bZWKJ2i3FPFPSPeho3v+c0br9xgP+Qx1ofJm8QDrTOvy/wQfE8MN9ct/svP/IxaafAz4SfCZyeImveJUmam5LsuNA5nuafbJezllQmIc6458KxUN9xGHWOVwp/L5Fc6eXPYEsud9UuyCdFcFnwgsjqTJLJU4sZxuvWbTYnbEOzF5oHnXBVwsDJUulShIABbNQcTtKhDR7Q+l2bcvvE9N254n9fH2cpI/gKQnwGfZcBfffK/pnNaxZT4owA/agIugIdWguKrQEbbbJiH7gfUZNpACnVU5Le2E7A4s4lFruz6U7oQfKl0sgafGg1+1qOPvedcNfs3MyMM61SSbh2oUTZZCFK38wgsIXQWD0E/nSNXQalcaJN8yX1xg6/yRUWR4qWAvdfnOfqMz1fmF3iKfPFzbsHKQw38Va/VG6LFTh3qOjr4E7NcfREegMfOx34zTmAbwRexW3/5h3/GXricBD4D+HMkapuS+DfHyZ1vmHTr+Nh1Ue6SPAN+MFydSE7IdYdNFqIe+OhrgYfQWQwW9150FczAcvD7CTtlS+5l9WdR7oXImSMeqJyHSPduhPGidYH8yll4vk2Dz1TJ7ddj8Fefu8YiGW8mdaA/BdXmYTmzjhpMMwvTPmTnIhY42Y5hMmMxmGnek78ED0HjwW9hLWxG6SiD38Dow86APbhk1GCEpv4ZqtOolQjdwu5ocmjWAZ8o7oOrJhYng8nJwJ4QUXUQOkxNpRj27YLci3iVsPcPbbxxA1vyApKcuFzjGY0kv2gTVH4l49jxZNT+tTr4f/khkgbfBezH/InQ5GPPFgpe7LASQ5bewf9MxzhLnm5nxpy+2zWT4CePthUpFW2X1u9KJsDnKn3Oocmbz0R0NWHyadXk0KwDPhh8uB18dnJ2onZVbX5vxZmKhE6tgNBJ+nPUsApCu8N9fvCsWfAL55RiV5z536KpKAaT4P+Pn9HA/+q6jMX3JybGcES8rfoz4s7pwu204L/Z0mx0GpZqNmHyxX84IaGNENZyg2+YcgtplAiy++Yx1ZQ4576A0YBGu44S+dSxU0qIqGkzmvwxuQHywWdC4MORS3h09u1FYSUHUUJcuKq4LyZ00I8pO5CAzukO92GqdLvdL5qRRbSybf6s1PlWOgQsFbhV4K9dn87NBJ3jjsGaUObNQS8xZC1YbNyHHoGV6EFx/XQZtwQf6zH6cDiBAp/yTJoOIO/YLp5bYZXr2rYKgO9GWUJOEkIcleUk/Z9BYBhZlQ8+FUIHPZm1ffv27T3qBFyWNEJjl2qTAl/678G9yrrGfdg5MTcPM23miflZaeYbjgD581x3zUTgv3iybvHXp7cZuM1jkG019uaJIabAhy6SVbjElPmBX9bmEqQ77so6CN7f4BuUDkx2G4KrcsklSD7NJX8O3ToTMreBiBECnCUMvu27Kf1dMp1uo/almYVdwiGmUFvci83B93Phc8CbagVg8A+BJ9PlhQ+2IfePFOK+tbPokjd7B5fmtvnDvxWH6EN/JrHufOttORa/rMCf8ifGSmj0x1zXcaF3BlmcHR938NwqD7mWiuKz9NUU4MPwoJ5w67QI/ly2pYgD5Dsjrt+AfKhY4NCSRZ5u09YNPWXQ4ZUnLZ5fNWSy5kdu4dNB6JRqi5OTMOnTqfgymxi+ziZh75vjHt/jHLn0PWbuc2fNF+jAXHdCff0EinaxIZCrdvishMkX9ToEUnV08NGtk4pfwZCBErbJg/D7m2XGEw3GL5i0sWmkP6dHM8sZ8OWpF0Ncbbp1yLKBn4UE6xt9tPl48sklX6SuUh+aq8ukBaZ3y0SV40NLQreUFD+VqiE1OTdyK3JrK7Ozwd7JI3sXfWdWtWK3nE3VQ4cOVcUolEICP7L3ZOT8Kx/qtAnXMyObNOqEtokE8UYqZ4HJT4gd/EEB/H+jg6+ZfAU+3OaJUtwg8s2lCVbee/HFPnjudYOPUR2D1IE1MTwDQydZm+JwycnPkzpUVPZOSPKFzrdzbgrGbiGk7RhGMdmI/RSc+3nS8V8tOUXBx3FcsP3sX3Rh5NsnJn0wPJYS+IcOCe7dwtzzcEN6aOOV71u+ljhN3XdS1OSPzB/WnPnR6MOv3XVcB3/1eeuS4GMTg6lSCQ+4Cv0x4kwGF188eUHg02Q40zxMxpFJC22Z++UC35Dyw2WDTyDfziOfRjWvDoBfsZI1sGDuwStGaQU7kdjJfM4mwIeTrRD4e/1F0Dk1ODlHAn8T6vtSUe4xVqccOniwJb0Efj7eRdU/ectI5fDhbbrKF0dmi9715dWjGvir12fBdxxokjT2CLjzBf3MKTn+BRdfELj69yxP0GwbHzlguzV/ZtydyrKWIftPyG+arb0KG1pJtTM2gegnR5aEHlAJvutGu6C6TdB6GtLbxSYaJLcD6LKb9WeaC1GI8Oj4i4sB+DH3L87OO1LoEBQ6IO9hsDNr8mALPf3Pv9Kzegr8Ol+o4Cs92wGTzzMmnz17X8Li3xCpfPlSdZsnhK2fcMHWwZ33q35w8XhpSn8gmU+N/atE7LZ1t05KJC45+EaJr8h3kXxp9IfsUEaGFY3yi6DWUaEOR2a2sQo8J1ScmqAY3U37M7MXKjkJSEvChy+5eGj/viPfgGnm3A9zMmkNE8Vdm5LCAj90LHrvv/F9Vh+AX++YbOrAKEx+JltqzzUJ8FefZwQfXRm+L9VO4NpQdztZk/6KCHyX5sz9gO6paICSPZ3avYBW5Ccw+hzaTwARDS7zJL68ICV3CMhHb5da+EHxCChXsIjdykpNf9wRB1dIe2LUmYUMJ1ilINWap1Q1gU+NsSsM2VaDGk5782VAAEpiLYbWvhH2GYEv/ev1hE6n7luzGr/xgbmAyT+8NeXLx7XjwGjC4p+3hmjgw2Zd0fq1OtglH4CHbmAw58cqAL7oRMJlSzMe9pJKVft34TLqxcUtgk8jb2ZW4ofkjw0NucrT64pnYExaf/wc8Ns4Ng66DTBH2H1NhaCgtynDxgcgG4F7PxVfMvozjeBzkZNZre2d3Lt3cpZjXgL2OUQfmt8Qe8PBFl06G87fwCyyvP1euzCymNl8Xjf5MozGyI4vjRqljspYwEYNkNcMSf3xDSf4UDguSyQIEWcuU74ZmuNk4EY2fkr004q83N25rFa0LxhSmnK+qQA/m5mpt212MHsPrL4r4Qfn5iWX+Ip8CJ5O2rYLY8zHx23RokQ2HRHi3hfmXtTnJN+nW81GPIhhmHlZ5Kb5Qe2lyclaIOy94B7i5w6nTRAU1hkKoYOeTGJOEGgDQIM1Ks54JzqNeTZonUrao8l2nJQAH/LUdKlDpmSVItIfwS+PaHbykOE4JAd8K9MrscyieAaLem7prYpYhzrbGS4oyTZVrGPxM/W8TnJVhDN/yAH6/dDiI/ngVMQcNn988pZbLvCjyDt80JfYj8mytHQGvwl8Q2mwbWMvx71Bbbx2KHClvceNwal/pM3Ye49Kq4TgP/KeDaRedkwrRjqdktC8H78D5DN72+HDZ+2MSwnlz7wrebhd/dW/W6NbwkqFWlHXS3GrkfAtsne4qCiVdwJGns0Rk1snYVNNHUPTvStYsh0u60RjU0PMsVHGE2TQk7lsta2TWYg8yvspJ1L8Q5iKicY0GB+fnLxlXBTn4w/j4GFYLPTvZsgHf6YJfJo92cKDNQs1u/B1bDGK0cIoLmzPrBnFIMYjyM45oMHe85te+yPorYLzdAsKmY6AT4TWWUj0GoH/33NyEvzVa89dtybGFZWqXsQyRx2ZSIXgVyew8pYx7kMiYFbqWKni/rotpLQHITLN4m/l9HbgtVuynzJA5hdh1x1qBL9SMbEPHi/Rr3BIHnNl10sUOmDyq2KMBhchL7FcqkW5Ev2Wx7Jeey9TkJhsACAvI567aXNKWTpe1YjpG6VHhyyTW8fqIvgeXzhrHoJYyTayGfAB/fPWQxhLNhexZ2FzhgCWRr8o48eGUtY/QE/4MTjjVV8DRzjHWFoTu8wasRqVR2ktSMsstUmyVJtd1jVHJ54Us+GrMlhqpfzM8AP908i/6DA9vAnCXCD0LxgHfYMl+e7ExITC3tjhiZnA11KjE5ZEr6qHvzl2C9xHNbYbNnYtJ7Mx9631Ayi8PA4pmvO/tSV5ae/5egZ8RH+dMrvcDcakG3PMh9tawcKHEpFzvi20UJC3JnK/zeAne9IVd+Qk+n/r01mTLQFoov+9Ek2duUfMCD7MwpIElumUE596nEoEv+8L+iH7nkGXLcagCxFzQenfMj4sfT++nThQJ3VXqWRnLyLllNYhRohDwJ41yb1qrCwumrexqRydpUq66gT48MOByZ/PmPx7ku7McP3dnRJ86DqPxsrFrNop4dGBIgcq93xmwX2EgcZilabiXpJZhwmJdHvObLYG7z0WPNGMq3RDh3Kq5XqbB2TGVX/oVGWDH6fMS9O/sID4xw+BC4lpYPz92SqMOMeG0i4jQzhAA1r5wT85qeNyot+o5SfAj2eBchoPOI3cYWHzc9vmtBD2ae6lYw+Pxhs2jvRk/ixpM5IgHuwNb+ELQH5lS6J98ttOMoJ/nqq+xVk7U447pUWLFiddEcgB+WPDFoCNsaHmfGKqjsUXQytDw22ed1H0SUjtBQKGcqrYN9VehOYXPdRPzzRl6rglWznWNdMPCsatVDTHF8h5iMIyrMKCgiiKicKbqiVd3Gdb2+H/KyH4ae9I+NTbXOv8HHaOYM17wmN7rwy+15uzrxJtx7Mj8wokNkNgzuOVhcNH52miMJZe/2MT+H8pLT76raembEcf+0BLkxibAdPGZfNVW0QjHVPbXV0ec7vOStjq9J1sOA6CagM/yyz1FMQjIzgtviGQcNxnOkUNcqzdSnIQOZp+hD+kX6I/IZ4PUZlOvGr1f6gKz31ujwGZ2KRbfNLhlXzHTHM5brjxX5KustyMz6FA6lozgy0se6P37xfmD5+1jRPdw072HPhvBvC/qsrOuTMlY1axI9xya1UX9gGRhUK2QHOeKZgKOOU0FCzxqAbzmpoyPAXFHwOtEbjmBGKZcHLcZCd8mTYcXXOClcXUx2xuJrR/loO3EuO84OtOCbe+oF8F+rBMQVSbW6VNAD43iVxd60DGk92owLoTcU8xVje2oN6Vl3rdO8Jay9NlMMxwZBtHvJ3z2E1QDL+K43Hbr/sLyM/MgP9dSwdfuz/UquAYCI5ea1sWAnHs5DBVoGefJD+e2OkMGZZ8CMybAc1UMhV8DFSEOB2+KssWU9pmEPqRWDj4KrF14Vt3IQcMj6+Qv+E4dmpcHnfEPGDM5dup6lFk6TGUoVE9wcpKODRj8+QUHwzTerSf8USjZvvGt5HuJSG0E4Jt421F3G+EGymmRCgeopPT9ccN4GN6MglzUyp6z19OfRj4Bnu4CwTIFEaLTpR8XsRZk55Vq5EPcZ/ot8xmYH4KMnPp6021UQ+B9mUym4HaCuT3cEzgy83KxyQzV55kMVyVoJ+UOTo7p4RHUyYSiFNx5R9SUQSLZsHHiUC068aRJI/Clp0oP0mm/uV3rmliTPwSVyBpb3gaOuXDsDfNGx796N5HrjFInbC3lMhGrGgjDaGfzPh4BZuyg0tnhqrpQMFEhRZs2m8WPFmbn6eH0mcDnol+Fcj5Y/p8oPRTIAqZnIqc6ZCK51biXAXMuYFcfGoPKfoZiQv54ejviABghas6HW7pM4PjBuzpZkTU5sbpop2DiaVdQPalD6WtbHcTxzrS0LpA+xHmvv2HG6QX05BP8S4j+Odp4OtN0mDXvmByyqqMD4F3bsZB7BdnXLBxtHBjFBaN0Zhy2lxD7pC+IaRn75VZoxOCiprJnWDKsUPqLLtievlOPW5VmfDlRgcPigjZDuGcOdWFEXIwifQNqZJk/B26J8fDgahtSJuQ7S+k8uLxCaej5j6T2DC94X3tSaeeMPipWVSA/aU/fMdGfTdO/hD04BkmqbN2XZR/7ianGwQXvEQxJypwXZzx5AeIvVsp0+bfJtMmyUzpp9yC3Ms0+MQOMZLeEHjyOajXJVttBFPiUeKiK26exQ/fQDzbgSH9kCVWVgYCutxozaadChqg2b3M5uH35SbwTUNgeCfD1AbuYRO/tGe8mS0eL7JpLJ779ne8fyRv0jOCf92tDcCvJLJ56fh3SmKX9iEXHYZ4y+jNhNPGLUk1dE36PafgMRCD8EZGnJGMwU9zn17qM+CTk9POs+dkw/WZM7QPRP1eiZZwbGlhgrAtMoQ/wO8Z9wkgQvhAgbjqsUNkGpwxUS7lxA57PHckeVVMfpAeXv1H9zYsrx+/6A+TnJVocumH6Tkbzn/HOzaOZEfIai/ddeC4SeoIfybBbl+VZDvYyi23cIq3EXQ5NLaekiBMOJ3cAVOdjc0RgKn0+TdHDUUnB/38kDoqm6Mipr6Z2lpYUJXk2oQiVX9YnYTmIVUnGrSlnJsY0WIQ9hvC7lxefoYoiQaVRqzLyVSMZmJzTTwAYhcxdjJ76NIbbWL11PyHzExQ48DQrN1i3sjGH77jHe93bfPk5GhDPfgGUwBLWnxsjey4PHGuDy6oWRWskLOhBgNiMk4XwDdywPRYvdwLwl/sOgECcBSF3iJX/eImTtFxSJmlPM8G8OcjW49LDQqIyQ+r13BmijMG+chcAI+Ofdk0lmEBOuQuD6mdZ9qmVn6zfZYX587Mf6EJT51xhqeY8Co9uOXE4FoxafjK8zfa9VoPLxHpamgn8xpxnnYniXldGza+/7J3/C7Y+g3CqNWpLwC/87eO1we/MsESky1rF8xal0AAi1AEv+TKjX+CL9ElS+rfzC4whTFlo8l3h1zzEvxHIojVt/h+BdM+5ucR+4nZRJMEJhWMCMFi1RRUSFXF2ZY4E3hwEV+KAfdvjr4xPoZOfsuAPPbTE5fDtFZTgrd6a556sjNfrqy+AIiD868Ude1dh99QK24aH93QN4c/FY5ivHTjxveff9kP34vrssvev/HSERviqbYRfIXPiMO3P/ODfPDFTaskLoUzOckt5xJUipiRIsB33coEXRZjEV23sj5wdcosdtx6S2wAI9L26+BbafD9aM1WjOF1QmUABXpjlmqBC2XKwuVfgQ0JfMBj6eU2rt5gZVpvJTmJNwN9WyiLv9b5GmD0N2y87LIbR1ii/V9+ZKhoDCvcU4xsM5kmVyCNSmAOGd8jlwrOcRb0e9/7DlzvxSmjGzc+4oqhiygIxP23Oc1Op1K5jphkf+dfrjaDvz7sickTJql0QVWUp2ChHPCiwC/qxl+q/VLTRAmd7zZYaP2TuY4pv3KMvV9Kcx/1DpTkA/CilsEPS9NtkeCktpj4dM4K/mD16a+X8GcqfDMJJc/ecP617z3/UtXQpJVaw0I1iCR3rkaYUOmhLUdjDpSjOb/ssneE670K9I2uGw4YVaH5UO9OSa/gVLwDlrWcVq7iWR9aZQY/7CwlW9NZmtKZwMbvmGYIDh0XakddzMStENqLo/G0O65Cxkb8h9xQDonAgHTGm8BnkbX30Wlj5B76SNnopYfMBvzSHL4zpqyVYAQKtVIpl6BLm2kyRwhjtOgqZwxskeeGgt3/3WvPf2TEI81nCRVNMohmo6MNl4A/ogj/4Q/f+473viPGXFEOmA9tUK45hLdOxuNU2pFdLhODz/jvbsgB/1y5o3E/cYhwJuHExrDaQh58oawfOpC4cLalfTATMvkY2PLo6xqShdQ+mW0cIaAX3aB8YuJefguw7DbMJCn5angYBdMPc20deZJN6m5OWv4hiq9yuVz8tdTesBEs/2Xnb7w0mYjXxLw9OQhXUD0youahI9uoUtCAX/ve92p4A+DXXoaIv38jahZhykcSzmc9G9seEe5tc3JvY1evvG8fkkrHAD6GbrEMtJIAv3RBALvAhOwSjPXVQ9BeCsDnhJK+DIGE+jl5OJiyOTVeP5xdK9asmXvlMxgagsSOQ9BbWh13YcghdjjD76H76byGQ+gaFFmUadeWveGR8y+79tprhcW9Uo0u3yAZFuvKGzdGS407v0ysa+WKtcl78a8C7POl+Ua4XX0U+rT+naftRkvf1VoIaeDrv3tDA/DFqLP4U6q3uJZsCTklq1GGXGHye0Tidyp8UJaWI1s/Xymp5rnUyg9+UUjhKV0wObmp5og8P+pavAbgvwZ6TOvdk8VmT9vvTsa6iL9wmkRMh/Tq6/2S/UdguW74fGgGeXp6Ou+LF1jR57I47t4Br1Jo8A3gg1tHNjnSJ7fZ41B3SMQZLdQ6UJ4FvzK6AsDPXKFy5oeaUuDnci/qvsEY/J+Tk9BQGi/y7CQcai1XDGuw7SHfTsZmOzVOljR1AGhKJ9HWNxbOC+GtW3Eoj+hyVhByf0M++Osl+I7eznF2ckacsAD1ISKydGXHyLYl/ppw9RT42R+Kyvahdn6fahyH6NrDt0BHnUnR1Y+LDt5kBmvy344tpWgyKkm6dY5ZmjVdt64ut9w0mTe1tPf1zu9G3BvAFxn52OTI51ETO1K7RQ4zg818SLRyAZWP5t9uB/w169afe+55cp177vr169b0kPZJeKzh/7OZ7t6Zp8Udc8AH8NL4Ba4lnF9q1K2oyXdhO3CXKNlRC3BIRKVsSAoPECLTkSSZjmTJdIuPgeexpkqol34hbV+NuDeBf6688VAN56imGpY9+ZLoujFF4VSrei2gxndp6+CvWX/e2rWrb1Bv4IYbVq+FllY9BH4qSxY6xc7U4x6n/LjT1UnooVa17CE7rqp1xOhZezoh8wmjS+EVULtLkxQ3ypDpK9mKqmLdejSxX9UpN4G/RmodH2Z/uNLb7E8eQgvmTKDKpzL5Ckz+kMtoy+CvX2v81nWmoyzdNU+fW/EnhoiUVe/WQ5tA2wXuxyc5wzRlYoUDzKFf+jA48zWZL1z8Dl3uVgbLNGdsaX/QDwHya9fesPqGJGoG8LFTvhhJ5k8PubLcPJj0MQ8FpI0tJ+DYrlT5bRj8c1ebv3WPWnyqHWyNnwLjUe1NL0HrQB9MBLg1RQqcGuCM5Lt4BhDpT6rXvqrRGqyuJgXBcfYGA2km8DFbR4j8EsZjRGl+bdwW4EMkRvaHhD9i2L0dpXNed8AnXbD4gvyxUt1uiFCRNl26ZXz8pRrm3TsIflRH6FRxbqStZD6TdTSQuTlAtLumSwvUFgFfnW5hi0YhL9odjR/C1pHQphF2ceHWYTLfpA2l0y3wzfH2Dpj8SpCuUk/15nWmxlHo4C7IoB5Xa2kJgx+CYBjEjuOPyLwfV8zdIANAu8X9li1iFCekpK0qDP4Nkcj3bZlKFYyXMEMHbigl6kOy/s6ic52U+N2SOs0/BdniKAjCDtU5j4Idnw6Q+wAKpWXNiUY+zgMLYEa2PTSBo9t8afArdEBol273FrpFKp7vfnV1cYsvY7cwDC8Aw4V+OegDibdLtlYQH0JPPvyB8Ba5X7POZPCXSuM3dlSYxqdAK7V88qG60B0fh+7gFFsHQloJpP7QuHDCriL5DoodnEoupI4z0Dpdu7lzRBn8PKVjBF+KfNjXg6Ep8F4yH0PwtAbNvrZgIpY43ULfnSHIzGwy0wocS+BZAtfSuUbutWm7S+8ByPT7SIPvBNhLIae6B6ayVaFDLDgBBPfgwhkaiscWwu4Jw22DgGJwF0MkwuRXBia/ezdTZSict7oJ8KXIh/mnfmkacxSqNchXmBovyanEVJ5uhdLhzUn8dehYWrs6f2kD1pf9+mWkD4Oxj5Ba75mPtvYYcD9+CDPQoRMFth0Z0v2VZeQeGnFJf4EzIckfmPyuNhKMU9KKgS9FPoBPA7hPQ2PjtSqzKnsDR3opbFeebqVPhzTjwawHvTT5EL7FPSFc65Yrn8Eg8rGX97Q9ZJxZDUdbaAi+adxBg4+5sqB1dEc9zrsG9IddJH8anf4Vgb49QLSb9zD3aJtj8c9bJ2cjgqwFk18drwWwV9eG1ZBKKm6oM+RY5eaOtusaco+jKc7T9oS1a2U6w7nr16m1VA9Btu00jsMAkz+ETdQyVXjcDtDg48kW/iwSEKG3iT65R4gdSPZBEQQH3Ir0aLoD8rto8K3co20O+GtDrQPHW6c0vqk2C0e7Q8OyvhbkLEZesN1UkznJ61e3vNaqBU9BvBEsldYh4XMAc0um0YsrwtmMetqAvSFh8Lkw+DLxdsSxE8MeaFCawfROIB8+v+xLZ7478Gl2K/JOyJpzb2gOfJmugxnHkFwVjNdqELcNDlV9OxxeCV97CmIxvEmls7ozCx+Ac8/V9wG5F6zpksmPZmM4wRBoHXcC05WgxtCO/l0a/E3D0ECHRIVeAD7TbVAlwARPB47BmMkz5YdhLDpAv0sKf30diWEGXzg0occoaFEXDH6tYtFFmPqjRD7DHkQgTzltKk665rzVnVw3yCdAW+eeK88FHXkGMlUm6CUIxsDkQ6UxmnJQ62HbY8g5Buxrm2w0+FEDlJEE+PA6MVEMXARAPg1lPqyJQepC3duAyf3bKi10j1vzd6ubBV8Uo4giIbdWA/CnLHoIKuiGlGeal0HpQG01a07prF3d3XVDKInkfiC3hJZPx5nGlmjyh4XJH3OlyReSBzsa2dVNtUObSqj9EmVGNGGFeElMu6XwyAiZPyHBr5QtRsjA7JsWtHWZmFjw/QWfNpmrg2fKrzYPvixGoTAcJEDywZtZE0nlqr20aCjLm5T4565ewnWDynQONwO5FTRzQM401cTfgpIt+qQ72BTQxlFJDDM5YNRV9VANfbtyzkpYqEGTt8MV080nGHaZBZ+ZBB9TNukA/BzwZ/1Z+D/8QptUOsSqp/DzwFdd8lHsTAH4VTEGqCpFPiTj40RvMQl5GZVOq8djcUBObwhripl8jMC6aPJ9V4oduwx9YKBuAUtNNvlyX47S39HkE1N3HkhxsoemCOpImJ8Fm3iZDMDPQVh0dAH2afNCp77CyAFfhlDFFDS/tgkaLPhYTSFEPgwqK6Ffo9kJHuvWru61pW8I6zL7ATENRYcqLDT5Uuxgh3C35EwPiyIrJjp2MS+q+7BTIh8S3XwcCepX4DQ8xGEfh8FZmLxz4hl8ygse6UUDuxYSuEkjZb2qbggVa0dp8NIMnG1rwzjFHN4uDwJsK2U32x98/epeXsn9AIXRh+40DR+g1TFQODC3FlI5cJIDBLUw3R7+J2ozKYtLvw1ah6u2VA7OEYZEZph3DsHbfjb4a0yrtbJm43Jm/dYSO9Y1EBh5kS0RvBXDwuBcG7BSDW5tFT35cJthoxe5ms0pnXNX99Va+5frTRbfcqsiigXTyp1p2wEnDS2JbPthhs3VPRxlpTpGCa1j6EuFywaZxCBZzcfSlB4/2kKCVYZlTLqCFddMJ7xr69e0ECLM2xpam4bVELc88EWiGnousC/4cBW7w8D9hYMYTL2EXxna/uaUznmr+2wlMuZi8kvDQ1iH9mbo+A2HVegYKLhHg4+pamNDYqBmdLxNOjRB1sfkE5T8ODiSNOEdC43qOpXR0XVTDnDHnuJwnYvx9bUi78qY5bh+TUdyZ9v4Et9d2yL46niL8XfYoSX41eESBGWEG8KxmzVT69f2G/jJCmBN7JRQ7ICxhpbR1BmW9j5gAvzS+IyNlyaadZSjdcCp6YHFR6HTRLvpNevlofw8ldcBftv1BfxUyjwnXqQ+Jsy25vCKPnZu+J3W5vjM6m+X69vHvq0zcdQ3qmnw/1zYOwxWIfnUr2JCOar7CTRSjttsd/D+M/hmky+6JoxJ8sGp6VYl98PC4BP7UHXcF5NVmVnraF2XwQ3qi1bhxQ3++vPQR7tq1ar04QTlxbqs1pZQK/scme1zEzZbmO21mQXfaFXyG7V+6ZZBnf3dDa2CHzVbwORyhiPNqsj+jF9h2EjDJitb4eebfPiTfwiL7qGZCB1T2EuFDx4wPAlN07C1U1brQL/pcE2A7FEeHdIBh7DmpQ1Xgxzwpbt0S74KyItV9R7asBUGbthllKcu3kde8Z1ykzvRurX9CH7SbsV7cAkPuHYo71Hh+4J7in88NCSKzEOTP50j8n0p8EXrms6qxRuKiJGu+waWk/wi8mJV/YdWkT8FSQphAi7s8HazJeb9afBzVD7m7FSHpmkkc2BRAb6LH8B2+Br4drJBjz5hwm6O+/5Si+0dcNvk/oa2wJcnFKF2pkT/bLyTDsywmWo64LJ+bX+Cv3adeZQ9AwdXKcZ+WLaaooH8m6wyV8fbEWp2aIqDbTOzC/vOH7xc5N9Z6EKtarTTC+OF0yZciDqO+aJfTLNH7n482dY736JrR8MeUEeDb7lVpXtoQuUbQpGK+3IzrrG+U4vLRH6BOr9G4AuTr4yXLdoqDE2p2RPNvZdzV69eceTr3JcSBn84iEw+9mUdSaYtOCU5Uii09xZZsWpxWcgvyH1d8MOMnbj7NKetpJX0r8FPyfyoGYOcdRKCjgOdrbBfmvBtJo63kdZhmJ9CRWpyyREpgE3YkH5Ui8tAflHu64Mv77qoxYomDXWoS2afena0BhYsEvmBqE1kpXgHkDPkPKV1VHNWD66iwxjoRX/WRnvfDPf9aTyWnPw7i3LfAPwwAgdph2Xa4kTbNf16ss0NQoZnXF9pehe7i5DQ4OM+IHtJiSjWtDL5olrdDabgdDs2RoXOWbEenWUjf825X13dEfAje0esloPI6/qae2MQMvTnK9ZhHCQ0VlDCJ8Df5fFWDfYUJp/g4AjI58Z8TkxMKzfj0OnjTXNJyS+scxqD334Erq8FvuESED2KC0J/BoNXjDrRyTbA/2zd5EP1ApbljmEPQlvIe+C+qZzMPt40l5D8ZrhvCH67vc36W+Ab47cp8tG8226k7zGjaWZ4SLUIF6Uqri2wh+IVSM8R3Muh9ite6KgY7roe5L4h+NDbrK03s35t34NvfPbVFHsYmFQdHhsbTnI/E4xJ8BmFAUBjMEwasUf8S1hDR8IZOyeI8ViajLV1TXHfGPy2yF8J3GduXNLmw6gULZiF2AP4M4EtHZpg6WFhrabAHs09Fp6wpmIh/X5KatN4Fp2o1tx7WtXNB7bJh7CfTL5eLWHHjk1B/cxMCZpkQhar4h5KVqjEnqmtgjbTmKVQ6kmvk7+mp8x9MfBblflNP4T9s1dHXcWVYLHRh4+GXmJfgmaBtpyL4g6NIPVDYyH2Uvo3YfBXwCmp20J/TQuHoCKlBq2Na1gh5t5IvmoqqKEPLnqMXGF7TEE+VGnacsSsjQdbcOgQeahttr5oRXDfXaPfkqBe1SWP1Mox9/nx22SdHLEn0O6LBpm4/CGclgTQD5d80WxQzjNnTdbVrV8p5gOM/pouqftWLtGqYu95fZMNutesX7t6Ra1MPIMk5I5iH92VM8KTH3p40JvDYupZs/WkK8l+dAN9KENujbRVxRsUnxdW2q9bt6bBWkkyJ2fXS3Mf8kxEg0AxBNgJZ2bptr45nbOy9s2Oo4/Yt3jyX9Vi/7Fz663zVhr2DV079cbIkRT05MTdN4V4WNOxI+36NkBbtXqwil2o7ElHHxpnXEk733TXjBXIvaiKX9+BuTbY76etqzMAv42sk/CAa2Voj1fro6ZXJveyHRB2OlnXRms3FBXtRTcG4LepUPNsfc4mMOA+xr818rG1WweuzAD8Np3RCarNyseK//HEDIN0MCVgzfoOHSAH4Ldt9JUrsyH4J1g2dyE7sm6N7GWoeizXabcsXrd+fcfMwQD8Fm6WZdX38GDScTQ/KAx0nWjZ3MXkznmi39tazUuouQxVh9q4L1wHN8EB+B3SpgYxH/7W7dTyFXytu9cDcQB+B7vjEb3PYHqMljU41/bSGoDf2Wo6UnjkQR0X9cDeD8A/4epIB9gPwD8B08sxNDO4vAPwT7T08pWWlDYAfyUa/c6jP1A5A/B7f92w9rzODl9bs25g7gfg94ng6WB++cCHOQD/BDzmrhlwPwB/ZeQwNJlcft6A+wH4fZde3jr7Yibn4Ew7AL8/z7mgeM5dHw1KNsybTX5QzZ8VCVjnrR1QPwC//5OqzjMtOYM58YHBtRqAP1iDNQB/sAZrSdb/D4CJTYBv04bsAAAAAElFTkSuQmCC",
  graphite: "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",
  steel: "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",
  blue: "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",
  red: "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"
};

// Which climate mode this app started last (the car only reports "on"), so a cool run can show a blue AC icon.
let KEY_CLIMMODE = "niro_clim_mode";
const COOL_BLUE = "#4aa3ff";
function climModeSet(m) { try { Keychain.set(KEY_CLIMMODE, JSON.stringify({ m: m, t: Date.now() })); } catch (e) {} }
function climLook(d) {
  const on = !!d.climate && ["off", "unknown", "unavailable"].indexOf(d.climate) === -1;
  if (on) {
    try {
      if (Keychain.contains(KEY_CLIMMODE)) { const o = JSON.parse(Keychain.get(KEY_CLIMMODE)); if (o.m === "cool" && Date.now() - o.t < 90 * 60000) return { kind: "cool", color: COOL_BLUE }; }
    } catch (e) {}
  }
  return { kind: "heat", color: P.amber };
}
// ---------- Native table version of the app (no web page, so no Scriptable web view bar) ----------
function tblIcon(kind, color, label, filled, sub) {
  const k = 2, W = 128, H = 84, dc = new DrawContext();
  dc.size = new Size(W * k, H * k);
  dc.opaque = false;
  dc.respectScreenScale = true;
  const R = (x, y, w, h) => new Rect(x * k, y * k, w * k, h * k);
  const Pt = (x, y) => new Point(x * k, y * k);
  const cx = 64, cy = 40, r = 34;
  if (filled) { dc.setFillColor(col(color)); dc.fillEllipse(R(cx - r, cy - r, r * 2, r * 2)); }
  else { dc.setFillColor(col(color, 0.10)); dc.fillEllipse(R(cx - r, cy - r, r * 2, r * 2)); dc.setStrokeColor(col(color)); dc.setLineWidth(2.5 * k); dc.strokeEllipse(R(cx - r, cy - r, r * 2, r * 2)); }
  const g = filled ? new Color("#0b1116") : col(color);
  dc.setStrokeColor(g); dc.setFillColor(g); dc.setLineWidth(3 * k);
  const path = new Path();
  if (kind === "bolt") {
    const pts = [[70, 24], [54, 45], [63, 45], [58, 60], [75, 38], [66, 38]];
    path.move(Pt(pts[0][0], pts[0][1]));
    pts.slice(1).forEach((p) => path.addLine(Pt(p[0], p[1])));
    path.addLine(Pt(pts[0][0], pts[0][1]));
    dc.addPath(path); dc.setLineWidth(2.6 * k); dc.strokePath();
  } else if (kind === "heat") {
    [54, 64, 74].forEach((x) => {
      const w = new Path();
      w.move(Pt(x, 55));
      w.addCurve(Pt(x, 41), Pt(x + 6, 50), Pt(x - 6, 46));
      w.addCurve(Pt(x, 27), Pt(x + 6, 36), Pt(x - 6, 32));
      dc.addPath(w); dc.strokePath();
    });
    const b = new Path(); b.move(Pt(48, 61)); b.addLine(Pt(80, 61)); dc.addPath(b); dc.strokePath();
  } else if (kind === "cool") {
    [0, 60, 120].forEach((deg) => {
      const rad = deg * Math.PI / 180, dx = 15 * Math.cos(rad), dy = 15 * Math.sin(rad), w = new Path();
      w.move(Pt(64 - dx, 40 - dy)); w.addLine(Pt(64 + dx, 40 + dy)); dc.addPath(w); dc.strokePath();
      [-1, 1].forEach((sgn) => {
        const bx = 64 + sgn * dx * 0.62, by = 40 + sgn * dy * 0.62, nx = -Math.sin(rad) * 4.5, ny = Math.cos(rad) * 4.5;
        const v = new Path(); v.move(Pt(bx - nx, by - ny)); v.addLine(Pt(bx + nx, by + ny)); dc.addPath(v); dc.strokePath();
      });
    });
  } else if (kind === "lock") {
    const sh = new Path();
    sh.move(Pt(56, 42)); sh.addLine(Pt(56, 36));
    sh.addCurve(Pt(72, 36), Pt(56, 22), Pt(72, 22));
    sh.addLine(Pt(72, 42));
    dc.addPath(sh); dc.strokePath();
    const body = new Path(); body.addRoundedRect(R(51, 42, 26, 20), 4 * k, 4 * k);
    dc.addPath(body); dc.strokePath();
  } else if (kind === "cal") {
    const cp = new Path(); cp.addRoundedRect(R(48, 28, 32, 30), 5 * k, 5 * k);
    dc.addPath(cp); dc.strokePath();
    const hl = new Path(); hl.move(Pt(48, 38)); hl.addLine(Pt(80, 38)); dc.addPath(hl); dc.strokePath();
    [56, 72].forEach((x) => { const r = new Path(); r.move(Pt(x, 24)); r.addLine(Pt(x, 31)); dc.addPath(r); dc.strokePath(); });
    [[57, 46], [64, 46], [71, 46], [57, 52], [64, 52]].forEach((p) => { dc.fillEllipse(R(p[0] - 1.5, p[1] - 1.5, 3, 3)); });
  } else if (kind === "home") {
    const hp = new Path();
    hp.move(Pt(46, 42)); hp.addLine(Pt(64, 26)); hp.addLine(Pt(82, 42));
    hp.move(Pt(51, 38)); hp.addLine(Pt(51, 60)); hp.addLine(Pt(77, 60)); hp.addLine(Pt(77, 38));
    dc.addPath(hp); dc.strokePath();
  } else if (kind === "unlock") {
    const sh = new Path();
    sh.move(Pt(56, 42)); sh.addLine(Pt(56, 36));
    sh.addCurve(Pt(72, 36), Pt(56, 22), Pt(72, 22));
    sh.addLine(Pt(72, 30));
    dc.addPath(sh); dc.strokePath();
    const body = new Path(); body.addRoundedRect(R(51, 42, 26, 20), 4 * k, 4 * k);
    dc.addPath(body); dc.strokePath();
  }
  dc.setTextAlignedCenter();
  dc.setFont(Font.boldSystemFont(13 * k)); dc.setTextColor(col(color));
  dc.drawTextInRect(label, R(0, 82, W, 18));
  if (sub) { dc.setFont(Font.systemFont(10 * k)); dc.setTextColor(col(P.dim)); dc.drawTextInRect(sub, R(0, 98, W, 14)); }
  return dc.getImage();
}

// ---------- Direct Kia Connect (US) ----------
// Talks to Kia's owner API the way the Kia app does. Login details and tokens stay in the iOS Keychain.
const KIA_BASE = "https://api.owners.kia.com/apigw/v1/";
const KK = { user: "kia_user", pass: "kia_pass", dev: "kia_device", cuuid: "kia_clientuuid", rm: "kia_rmtoken", sid: "kia_sid", vin: "kia_vinkey", vname: "kia_vname", electric: "kia_electric" };
let KIA_CACHE = "kia-direct-cache.json";
const kget = (k) => (Keychain.contains(k) ? Keychain.get(k) : "");
const kset = (k, v) => Keychain.set(k, String(v));
const kdel = (k) => { if (Keychain.contains(k)) Keychain.remove(k); };
const hget = (h, name) => {
  if (!h) return "";
  const n = name.toLowerCase();
  const key = Object.keys(h).find((x) => x.toLowerCase() === n);
  return key ? String(h[key]) : "";
};
const kiaSleep = (ms) => new Promise((r) => Timer.schedule(ms, false, r));
function kiaIds() {
  if (!kget(KK.dev)) kset(KK.dev, UUID.string().toUpperCase());
  if (!kget(KK.cuuid)) kset(KK.cuuid, UUID.string().toLowerCase());
}
function kiaHeaders(extra) {
  kiaIds();
  const h = {
    "content-type": "application/json;charset=utf-8",
    "accept": "application/json",
    "accept-language": "en-US,en;q=0.9",
    "accept-charset": "utf-8",
    "apptype": "L",
    "appversion": "7.22.0",
    "clientid": "SPACL716-APL",
    "clientuuid": kget(KK.cuuid),
    "from": "SPA",
    "language": "0",
    "offset": String(Math.trunc(-new Date().getTimezoneOffset() / 60)),
    "ostype": "iOS",
    "osversion": "15.8.5",
    "phonebrand": "iPhone",
    "secretkey": "sydnat-9kykci-Kuhtep-h5nK",
    "to": "APIGW",
    "tokentype": "A",
    "user-agent": "KIAPrimo_iOS/37 CFNetwork/1335.0.3.4 Darwin/21.6.0",
    "date": new Date().toUTCString(),
    "deviceid": kget(KK.dev)
  };
  return Object.assign(h, extra || {});
}
async function kiaRaw(path, method, body, extra) {
  if (regionalProvider() === "pleos") throw new Error("UK/Europe is read-only. The existing Kia connection is inactive.");
  const req = new Request(KIA_BASE + path);
  req.method = method || "GET";
  req.timeoutInterval = 30;
  req.headers = kiaHeaders(extra);
  if (body !== undefined) req.body = JSON.stringify(body);
  const text = await req.loadString();
  const code = req.response ? req.response.statusCode : 0;
  let json = {};
  try { json = JSON.parse(text); } catch (e) { json = {}; }
  if (!json.status && (code < 200 || code >= 300)) throw new Error("Kia returned " + code);
  return { json, headers: req.response ? req.response.headers : {}, code };
}
const kiaOk = (j) => !j.status || Number(j.status.statusCode) === 0;
const kiaMsg = (j) => (j.status && (j.status.errorMessage || j.status.errorDesc)) || "Kia said no";
const kiaBadSession = (j) => !kiaOk(j) && ((Number(j.status.statusCode) === 1 && Number(j.status.errorType) === 1 && [1003, 1005].indexOf(Number(j.status.errorCode)) >= 0) || /invalid vehicle for current session/i.test(kiaMsg(j)));

const kiaPrompt = async (title, msg, fields, action) => {
  const a = new Alert();
  a.title = title; a.message = msg || "";
  fields.forEach((f) => (f.secure ? a.addSecureTextField(f.ph || "", f.val || "") : a.addTextField(f.ph || "", f.val || "")));
  a.addAction(action || "Continue"); a.addCancelAction("Cancel");
  if ((await a.presentAlert()) !== 0) return null;
  return fields.map((f, i) => a.textFieldValue(i).trim());
};

async function kiaSetupCreds() {
  const r = await kiaPrompt("Kia Connect sign-in", "Use the same email and password as the Kia Access app. You need a US account with Kia Connect turned on. Kia then sends you a one-time code.\n\nYour login is stored in the iOS Keychain on this iPhone.",
    [{ ph: "Email", val: kget(KK.user) }, { ph: "Password", secure: true }], "Sign in");
  if (!r || !r[0] || !r[1]) return false;
  if (!kget(KEY_OWNER) && kget(KK.user)) kset(KEY_OWNER, kget(KK.user).toLowerCase());
  kset(KK.user, r[0]); kset(KK.pass, r[1]);
  kdel(KK.rm); kdel(KK.sid);
  return true;
}

// Kia's vehicle key only works with the session it came from, so a new session drops the old key and kiaCall gets a new one.
const KEY_OWNER = "niro_data_owner"; // the account the saved car data belongs to
const kiaNewSession = (sid) => {
  const who = String(kget(KK.user)).toLowerCase(), had = kget(KEY_OWNER);
  if (had && had !== who) wipeCarData(); // another account, another car
  if (who) kset(KEY_OWNER, who);
  kdel(KK.vin); kdel("kia_vinkey"); carList().forEach((c, i) => kdel("kia_vinkey_" + (i + 1)));
  kset(KK.sid, sid);
};

// Signs in. Uses the saved refresh token first. If Kia wants a one-time code, asks for it (only when interactive).
async function kiaLogin(interactive) {
  const user = kget(KK.user), pass = kget(KK.pass);
  if (!user || !pass) throw new Error("Kia is not signed in. Open More, then Sign in to Kia.");
  const dev = kget(KK.dev) || (kiaIds(), kget(KK.dev));
  const cred = { userId: user, password: pass };
  const rm = kget(KK.rm);
  const first = await kiaRaw("prof/authUser", "POST", { deviceKey: dev, deviceType: 2, userCredential: cred, tncFlag: 1 }, rm ? { rmtoken: rm } : {});
  let sid = hget(first.headers, "sid");
  if (sid) { kiaNewSession(sid); return true; }
  const otpKey = first.json.payload && first.json.payload.otpKey;
  if (!otpKey) throw new Error(kiaMsg(first.json));
  if (!interactive) throw new Error("Kia needs a sign-in code. Open More, then Sign in to Kia.");
  const xid = hget(first.headers, "xid");
  const email = first.json.payload.email || "", phone = first.json.payload.phone || "";
  const opts = [];
  if (phone) opts.push(["SMS", "Text message to " + phone]);
  if (email) opts.push(["EMAIL", "Email to " + email]);
  if (!opts.length) opts.push(["SMS", "Text message"], ["EMAIL", "Email"]);
  const pick = new Alert();
  pick.title = "Kia sends a one-time code"; pick.message = "Where should it go?";
  opts.forEach((o) => pick.addAction(o[1]));
  pick.addCancelAction("Cancel");
  const pi = await pick.presentSheet();
  if (pi < 0 || pi >= opts.length) throw new Error("Sign-in cancelled");
  const send = await kiaRaw("cmm/sendOTP", "POST", {}, { otpkey: otpKey, notifytype: opts[pi][0], xid: xid });
  if (!kiaOk(send.json)) throw new Error(kiaMsg(send.json));
  const code = await kiaPrompt("Enter the code", "Type the code Kia just sent.", [{ ph: "Code" }], "Verify");
  if (!code || !code[0]) throw new Error("Sign-in cancelled");
  const ver = await kiaRaw("cmm/verifyOTP", "POST", { otp: code[0] }, { otpkey: otpKey, xid: xid });
  if (!kiaOk(ver.json)) throw new Error(kiaMsg(ver.json));
  const sid2 = hget(ver.headers, "sid"), rm2 = hget(ver.headers, "rmtoken");
  const fin = await kiaRaw("prof/authUser", "POST", { deviceKey: dev, deviceType: 2, userCredential: cred }, { sid: sid2, rmtoken: rm2 });
  sid = hget(fin.headers, "sid");
  if (!sid) throw new Error(kiaMsg(fin.json));
  kiaNewSession(sid);
  if (rm2) kset(KK.rm, rm2);
  return true;
}

async function kiaVehicle() {
  const r = await kiaRaw("ownr/gvl", "GET", undefined, { sid: kget(KK.sid) });
  if (!kiaOk(r.json)) { const e = new Error(kiaMsg(r.json)); e.badSession = kiaBadSession(r.json); throw e; }
  const list = (r.json.payload && r.json.payload.vehicleSummary) || [];
  if (!list.length) throw new Error("No vehicles found on this Kia account");
  const cars = carList();
  let v;
  if (cars.length) { // never fall back to another car
    const want = cars[SLOT - 1];
    v = want && list.find((x) => carId(x) === want.id);
    if (!v) throw new Error("This car isn't on your Kia account any more. Open More, then Multiple cars.");
  } else v = list.find((x) => Number(x.fuelType) === 4) || list[0];
  kset(KK.vin, v.vehicleKey); kset(KK.vname, v.nickName || v.modelName || "");
  kset(KK.electric, kiaElectric(v) ? "yes" : "no");
  saveModel(v);
}
// Kia lists fully electric cars as fuel type 4. If it gives no fuel type, the model name has to say EV, EV3, EV6 or EV9.
// A name that says hybrid is never treated as electric.
function kiaElectric(v) {
  const name = String(v.modelName || "");
  if (/hybrid|phev/i.test(name)) return false;
  if (v.fuelType === undefined || v.fuelType === null || v.fuelType === "") return /\b(EV[369]?|electric)\b/i.test(name);
  return Number(v.fuelType) === 4;
}
// Starting climate on a hybrid could run the gas engine, so it is refused unless Kia lists the car as electric. A "no" is looked up again each time.
async function kiaNeedElectric() {
  if (kget(KK.electric) === "yes") return;
  try { await kiaVehicle(); } catch (e) {
    if (!e.badSession) throw e;
    kdel(KK.sid); await kiaLogin(false); await kiaVehicle();
  }
  if (kget(KK.electric) === "yes") return;
  const e = new Error("Climate is turned off for this car, because Kia doesn't list it as fully electric. Starting climate could run a gas engine, which is dangerous in a closed garage.");
  e.notElectric = true;
  throw e;
}

// Authenticated call with one automatic re-login. A body that holds the vehicle key must be a function, because signing in again changes the key.
async function kiaCall(path, method, body, again) {
  if (!kget(KK.sid)) await kiaLogin(false);
  if (!kget(KK.vin)) {
    try { await kiaVehicle(); } catch (e) { if (!e.badSession || again) throw e; kdel(KK.sid); await kiaLogin(false); await kiaVehicle(); }
  }
  if (path === "rems/start") await kiaNeedElectric();
  const r = await kiaRaw(path, method, typeof body === "function" ? body() : body, { sid: kget(KK.sid), vinkey: kget(KK.vin) });
  if (kiaBadSession(r.json) && !again) { kdel(KK.sid); await kiaLogin(false); if (!kget(KK.vin)) await kiaVehicle(); return kiaCall(path, method, body, true); }
  if (!kiaOk(r.json)) throw new Error(kiaMsg(r.json));
  return r;
}

// Sends a command, then polls Kia until the car reports the action finished.
let LIVE = 0; // commands being sent or waited for
async function kiaAction(path, method, body, onPhase, maxMs) {
  LIVE++;
  try { return await kiaActionRun(path, method, body, onPhase, maxMs); } finally { LIVE--; }
}
async function kiaActionRun(path, method, body, onPhase, maxMs) {
  const r = await kiaCall(path, method, body);
  const xid = hget(r.headers, "xid");
  if (!xid) return "sent";
  const t0 = Date.now();
  while (Date.now() - t0 < (maxMs || 90000)) {
    await kiaSleep(3000);
    let s;
    try { s = await kiaCall("cmm/gts", "POST", { xid: xid }); } catch (e) { continue; }
    const p = s.json.payload || {};
    const vals = Object.keys(p).map((k) => Number(p[k]));
    if (onPhase) onPhase(Math.round((Date.now() - t0) / 1000));
    if (vals.length && vals.every((v) => v === 0)) return "done";
    if (vals.some((v) => v === 2 || v === 3)) return "failed";
  }
  return "timeout";
}

function kiaIso(s) {
  s = String(s || "");
  if (/^\d{14}$/.test(s)) return s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8) + "T" + s.slice(8, 10) + ":" + s.slice(10, 12) + ":" + s.slice(12, 14) + "Z";
  return s;
}
const g = (o, path) => path.split(".").reduce((a, k) => (a === undefined || a === null ? undefined : a[k]), o);
const nz = (v, f) => (v === undefined || v === null ? f : v);

// Turns Kia's cached status into the same shape the screens already use.
// Testing: things Kia sends that the app doesn't use yet. Only these fields are read, so nothing here identifies the owner or car.

// Read-only API Explorer: captures broad owner-authorized Kia responses for diagnostics.
// It never sends a remote-control command or requests a vehicle wake-up.
function apiDiagSensitiveKey(k) {
  return /(^|_)(vin|vinkey|vehiclekey|vehicleid|vehicleidentifier|deviceid|clientuuid|sid|xid|rmtoken|token|password|pass|pin|email|phone|latitude|longitude|lat|lon|coord|address|cookie|authorization)($|_)/i.test(String(k || ""));
}
function apiDiagRedact(value, key) {
  if (apiDiagSensitiveKey(key)) return "<redacted>";
  if (Array.isArray(value)) return value.map((v) => apiDiagRedact(v, ""));
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach((k) => { out[k] = apiDiagRedact(value[k], k); });
    return out;
  }
  if (typeof value === "string") {
    if (/^[A-HJ-NPR-Z0-9]{17}$/i.test(value)) return "<redacted-vin>";
    if (/^Bearer\s+/i.test(value)) return "<redacted-token>";
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "<redacted-email>";
  }
  return value;
}
function apiDiagFlatten(value, path, rows) {
  path = path || ""; rows = rows || [];
  if (Array.isArray(value)) { if (!value.length) rows.push(path); value.forEach((v, i) => apiDiagFlatten(v, path + "[" + i + "]", rows)); return rows; }
  if (value && typeof value === "object") { const ks = Object.keys(value); if (!ks.length) rows.push(path); ks.forEach((k) => apiDiagFlatten(value[k], path ? path + "." + k : k, rows)); return rows; }
  rows.push(path); return rows;
}
const API_DIAG_KNOWN = ["batteryStatus","drvDistance","rangeByFuel","evModeRange","batteryPlugin","batteryCharge","realTimePower","remainChargeTime","targetSOC","doorStatus","doorLock","climate","airTemp","tirePressure","activeDTC","mileage","nextServiceMile","location","syncDate","maintenance","vehicleDetail","vehicleFeature","remoteFeature","enrollment","washerFluidStatus","breakOilStatus","brakeOilStatus","smartKeyBatteryWarning","windowOpen","windowStatus","batteryPrecondition","heatVentSeat","heatingAccessory"];
const apiDiagKnown = (p) => API_DIAG_KNOWN.some((k) => String(p).toLowerCase().indexOf(k.toLowerCase()) >= 0);
async function apiDiagRead(name, fn) {
  const started = Date.now();
  try { const r = await fn(); return { name: name, ok: true, code: r && r.code !== undefined ? r.code : null, ms: Date.now() - started, body: apiDiagRedact(r && r.json !== undefined ? r.json : r, "") }; }
  catch (e) { return { name: name, ok: false, ms: Date.now() - started, error: String(e && (e.message || e) || "Unknown error") }; }
}
async function kiaApiDiagnostic() {
  if (regionalProvider() === "pleos") throw new Error("This scan is for the existing US/Canada Kia connection. UK/Europe already has its own read-only field explorer.");
  if (!kget(KK.sid)) await kiaLogin(true);
  if (!kget(KK.vin)) await kiaVehicle();
  const scan = { format: "niro-direct-api-explorer", version: "0.1.0", appVersion: APP_VERSION, createdAt: new Date().toISOString(), mode: "read-only-no-wake", reads: [] };
  scan.reads.push(await apiDiagRead("vehicle-list", () => kiaRaw("ownr/gvl", "GET", undefined, { sid: kget(KK.sid) })));
  scan.reads.push(await apiDiagRead("vehicle-info-full", () => kiaCall("cmm/gvi", "POST", () => ({
    vehicleConfigReq: { airTempRange: "1", maintenance: "1", seatHeatCoolOption: "1", vehicle: "1", vehicleFeature: "1" },
    vehicleInfoReq: { drivingActivty: "1", dtc: "1", enrollment: "1", functionalCards: "1", location: "1", vehicleStatus: "1", weather: "1" },
    vinKey: [kget(KK.vin)]
  }))));
  scan.reads.push(await apiDiagRead("charge-targets", () => kiaCall("evc/gts", "GET")));
  const paths = [];
  scan.reads.forEach((r) => { if (r.ok && r.body) apiDiagFlatten(r.body, r.name, paths); });
  const unknown = paths.filter((p) => !apiDiagKnown(p));
  scan.summary = { endpoints: scan.reads.length, successful: scan.reads.filter((r) => r.ok).length, failed: scan.reads.filter((r) => !r.ok).length, fields: paths.length, known: paths.length - unknown.length, unknown: unknown.length, unknownPaths: unknown.slice(0, 500) };
  return scan;
}

async function kiaExtra() {
  const r = await kiaCall("cmm/gvi", "POST", () => ({
    vehicleConfigReq: { airTempRange: "0", maintenance: "1", seatHeatCoolOption: "1", vehicle: "1", vehicleFeature: "1" },
    vehicleInfoReq: { drivingActivty: "0", dtc: "1", enrollment: "1", functionalCards: "0", location: "0", vehicleStatus: "1", weather: "0" },
    vinKey: [kget(KK.vin)]
  }));
  const info = g(r.json, "payload.vehicleInfoList.0") || {};
  const V = g(info, "lastVehicleInfo.vehicleStatusRpt.vehicleStatus") || {};
  const en = g(info, "lastVehicleInfo.enrollment") || info.enrollment || g(info, "vehicleConfig.enrollment") || {};
  const day = (v) => (/^\d{8}/.test(String(v)) ? String(v).slice(4, 6) + "/" + String(v).slice(6, 8) + "/" + String(v).slice(0, 4) : v);
  const flat = (v) => {
    if (v === undefined || v === null || v === "") return "";
    if (typeof v !== "object") return String(day(v));
    return Object.keys(v).map((k) => { const t = flat(v[k]); return t ? k + " " + t : ""; }).filter(Boolean).join(", ");
  };
  const rows = (list) => list.map(([label, v]) => [label, flat(v) || "Not sent by your car"]);
  const raw = g(V, "evStatus.remainChargeTime");
  const times = [].concat(raw || []).filter(Boolean).map((t) => "type " + t.remainChargeType + ": " + (g(t, "timeInterval.value") === undefined ? "?" : g(t, "timeInterval.value")) + " min");
  const sched = g(info, "vehicleConfig.maintenance.maintenanceSchedule");
  // Which car Kia says this is: from the status, and from the account's car list. Only model, year and trim are read.
  const t = g(info, "vehicleConfig.vehicleDetail.vehicle.trim");
  const kind = t && typeof t === "object" ? t : { trimName: t };
  let listed = "";
  try {
    const l = await kiaCall("ownr/gvl", "GET");
    const c = ((l.json.payload || {}).vehicleSummary || []).find((x) => x.vehicleKey === kget(KK.vin));
    if (c) listed = [c.modelName, c.modelYear, c.trimName].filter(Boolean).join(" ");
  } catch (e) { console.log(String(e)); }
  // Equipment Kia lists for the car: what remote climate can switch on.
  const remote = g(info, "vehicleConfig.vehicleFeature.remoteFeature") || {};
  return [
    ["Your car, as Kia sends it", rows([["Model", kind.modelName], ["Year", kind.modelYear], ["Trim", kind.trimName], ["In your car list", listed]]).concat([["The app treats it as", carInfo().name + ", " + packKwh() + " kWh"]])],
    ["Kia Connect", rows([["Ends", en.expirationDate], ["Started", en.registrationDate], ["Free period", en.freeServiceDate], ["Status codes", [en.provStatus, en.enrollmentStatus, en.enrollmentType].some((x) => x !== undefined) ? { provisioned: en.provStatus, enrolled: en.enrollmentStatus, type: en.enrollmentType } : ""], ["Ends at mileage", en.expirationMileage]])],
    ["Charge times", rows([["Each charger type", times.join(", ")]])],
    ["Windows and warnings", rows([["Windows (1 may mean open)", V.windowOpen || V.windowStatus || g(V, "evStatus.windowStatus")], ["Washer fluid low", V.washerFluidStatus], ["Brake fluid low", V.breakOilStatus !== undefined ? V.breakOilStatus : V.brakeOilStatus], ["Key fob battery low", V.smartKeyBatteryWarning]])],
    ["Equipment Kia lists", rows([["Heated steering wheel", remote.heatedSteeringWheel], ["Wheel heat levels (1 is on or off, 2 is low and high)", remote.steeringWheelStepLevel], ["Ventilated seats", remote.ventSeat], ["Seats, by position", g(info, "vehicleConfig.heatVentSeat")], ["All remote features", Object.keys(remote).length ? remote : ""]])],
    ["Climate extras", rows([["Defrost", g(V, "climate.defrost")], ["Heated wheel and mirrors", g(V, "climate.heatingAccessory")], ["Seats", g(V, "climate.heatVentSeat")], ["Battery warming", g(V, "evStatus.batteryPrecondition")]])],
    ["Service", rows([["Schedule (miles)", Array.isArray(sched) ? sched.map(flat).join(", ") : sched]])]
  ];
}

function kiaParse(j, targets) {
  const info = j.payload && j.payload.vehicleInfoList && j.payload.vehicleInfoList[0];
  if (!info) throw new Error("Kia sent no vehicle data");
  const V = g(info, "lastVehicleInfo.vehicleStatusRpt.vehicleStatus") || {};
  const ev = V.evStatus || {};
  const dist = g(ev, "drvDistance.0.rangeByFuel.evModeRange") || {};
  const door = V.doorStatus || {};
  const doorNames = { frontLeft: "Front left", frontRight: "Front right", backLeft: "Rear left", backRight: "Rear right", hood: "Hood", trunk: "Trunk" };
  const open = Object.keys(doorNames).filter((k) => Number(door[k]) === 1).map((k) => doorNames[k]);
  const tp = V.tirePressure || {};
  const tl = Array.isArray(ev.targetSOC) ? ev.targetSOC : (targets || []);
  const tgt = (pt) => { const x = tl.filter((t) => Number(t.plugType) === pt && Number(t.targetSOClevel) > 0).pop(); return x ? x.targetSOClevel : "unknown"; };
  let ct = g(V, "climate.airTemp.value");
  ct = ct === "LOW" || ct === "LO" ? 62 : ct === "HIGH" || ct === "HI" ? 82 : num(ct);
  const air = V.climate && (V.climate.airCtrl === true || V.climate.airCtrl === 1 || V.climate.airCtrl === "1");
  const data = {
    soc: nz(ev.batteryStatus, "unknown"),
    range: nz(dist.value, "unknown"),
    plug: Number(ev.batteryPlugin) > 0 ? "on" : "off",
    cable: nz(ev.batteryPlugin, "unknown"), // 1 is a fast charger, others are home cables
    charging: ev.batteryCharge === true || ev.batteryCharge === 1 || ev.batteryCharge === "1" ? "on" : "off",
    power: nz(ev.realTimePower, "unknown"),
    mins: nz(g(ev, "remainChargeTime.0.timeInterval.value"), "unknown"),
    limit: tgt(1),
    limitDc: tgt(0),
    v12: Number(g(V, "batteryStatus.stateOfCharge")) > 100 ? "unknown" : nz(g(V, "batteryStatus.stateOfCharge"), "unknown"), // 255 means not measured
    lock: V.doorLock === true || V.doorLock === 1 ? "locked" : "unlocked",
    climate: air ? "heat_cool" : "off",
    climateSaid: !!(V.climate && V.climate.airCtrl !== undefined), // false when the report says nothing about climate
    ctemp: ct,
    open: open,
    tires: Number(tp.all) === 1 ? "on" : "off",
    tire: { fl: !!Number(tp.frontLeft), fr: !!Number(tp.frontRight), rl: !!Number(tp.rearLeft), rr: !!Number(tp.rearRight) },
    dtc: nz(g(info, "lastVehicleInfo.activeDTC.dtcActiveCount"), 0),
    odo: nz(g(info, "vehicleConfig.vehicleDetail.vehicle.mileage"), "unknown"),
    service: nz(g(info, "vehicleConfig.maintenance.nextServiceMile"), "unknown"), // miles left, not an odometer reading
    updated: kiaIso(g(V, "syncDate.utc")),
    where: "",
    lat: num(g(info, "lastVehicleInfo.location.coord.lat")),
    lon: num(g(info, "lastVehicleInfo.location.coord.lon")),
    locAt: kiaIso(g(info, "lastVehicleInfo.location.syncDate.utc")),
    auto: {},
    fetchedAt: Date.now(),
    offline: false
  };
  return data;
}

async function kiaStatus() {
  const ask = () => kiaCall("cmm/gvi", "POST", () => ({
    vehicleConfigReq: { airTempRange: "0", maintenance: "1", seatHeatCoolOption: "0", vehicle: "1", vehicleFeature: "0" },
    vehicleInfoReq: { drivingActivty: "0", dtc: "1", enrollment: "1", functionalCards: "0", location: "1", vehicleStatus: "1", weather: "0" },
    vinKey: [kget(KK.vin)]
  }));
  let r = await ask();
  // An empty answer usually means an old vehicle key: get a new one and ask once more.
  if (!g(r.json, "payload.vehicleInfoList.0")) { await kiaVehicle(); r = await ask(); }
  // Year and trim, which decide the battery size, may only be here.
  saveModel(g(r.json, "payload.vehicleInfoList.0.vehicleConfig.vehicleDetail.vehicle.trim"));
  let targets = null;
  const probe = g(r.json, "payload.vehicleInfoList.0.lastVehicleInfo.vehicleStatusRpt.vehicleStatus.evStatus.targetSOC");
  if (!Array.isArray(probe)) {
    try { const t = await kiaCall("evc/gts", "GET"); targets = (t.json.payload && t.json.payload.targetSOClist) || null; } catch (e) { targets = null; }
  }
  return kiaParse(r.json, targets);
}


// The last status saved on this iPhone, or an empty object.
function savedStatus() {
  try { const fm = FileManager.local(); return JSON.parse(fm.readString(fm.joinPath(fm.documentsDirectory(), KIA_CACHE))) || {}; } catch (e) { return {}; }
}
async function loadDirect() {
  const fm = FileManager.local();
  const cp = fm.joinPath(fm.documentsDirectory(), KIA_CACHE);
  const scope = { owner: String(kget(KK.user)).toLowerCase(), vehicle: kget(KK.vin) }, slot = SLOT;
  try {
    const data = await kiaStatus();
    if (scope.owner !== String(kget(KK.user)).toLowerCase() || slot !== SLOT) throw new Error("The account or car changed while refreshing.");
    data.auto = localAuto();
    // A renewed Kia vehicle key gets stamped on the next matching read.
    if (scope.vehicle === kget(KK.vin)) data.cacheScope = scope;
    fm.writeString(cp, JSON.stringify(data));
    logCharge(data);
    logBattery(data);
    await chargeNotice(data);
    return data;
  } catch (err) {
    if (scope.owner !== String(kget(KK.user)).toLowerCase() || slot !== SLOT) return { empty: true, offline: true, error: String(err.message || err) };
    if (fm.fileExists(cp)) {
      const data = JSON.parse(fm.readString(cp));
      const belongs = data.cacheScope ? data.cacheScope.owner === scope.owner && data.cacheScope.vehicle === kget(KK.vin) : kget(KEY_OWNER) === scope.owner && !!scope.vehicle;
      if (!belongs) return { empty: true, offline: true, error: String(err.message || err) };
      data.auto = localAuto();
      data.offline = true; data.error = String(err.message || err);
      return data;
    }
    return { error: String(err.message || err), offline: true, empty: true };
  }
}

function kiaClimateBody(temp, dur) {
  return { remoteClimate: { airTemp: { unit: 1, value: String(temp) }, airCtrl: true, defrost: false, heatingAccessory: { rearWindow: 0, sideMirror: 0, steeringWheel: 0, steeringWheelStep: 0 }, ignitionOnDuration: { unit: 4, value: dur } } };
}


// An iOS Calendar event, shaped for the Schedules screen. "real" = has a street address (not a link or a call).
function calEvent(ev) {
  const loc = String(ev.location || "").trim();
  const t = ev.startDate, allDay = !!ev.isAllDay;
  const real = !allDay && loc.length > 5 && !/^http/i.test(loc) && loc.toLowerCase().indexOf("zoom") === -1;
  const z = (n) => String(n).padStart(2, "0");
  const key = allDay ? null : z(t.getMonth() + 1) + z(t.getDate()) + z(t.getHours()) + z(t.getMinutes()) + String(ev.title || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 6);
  return { title: String(ev.title || "(no title)"), when: t, allDay: allDay, loc: loc, real: real, key: key };
}

// An event's address on one line, for Maps and Shortcuts.
const oneLine = (loc) => String(loc).replace(/\s*[\r\n]+\s*/g, ", ");
// iOS Calendar events from the calendars left on in More. calOff holds the ids of the ones switched off.
async function calendarEvents(from, to, s) {
  const off = s.calOff || [];
  return (await CalendarEvent.between(from, to)).filter((ev) => !(ev.calendar && off.indexOf(ev.calendar.identifier) >= 0));
}

// ---------- Drive time for calendar climate ----------
// Shortcuts gets the drive time from Apple Maps and passes it in, as in "calendar 25 min".
const DRIVE_LOOKAHEAD_MIN = 360; // how far ahead to look for the next event
// Preheat when it is this close to leaving. Matches how far apart the automations are (15 or 30), so one run always lands in it.
const driveWindow = (s) => Math.max(s.run || 10, s.every === 30 ? 30 : 15);
const DRIVE_LATE_MIN = 5;        // still preheat if the time to leave passed this recently
// "25", "25 min", "1 hr 5 min", "1 hour, 5 minutes" or "1:05" to minutes. Null when it is not a time.
function driveMinutes(text) {
  const t = String(text || "").trim().toLowerCase();
  let m = t.match(/^(\d+):(\d\d)(?::\d\d)?$/);
  if (m) return Number(m[1]) * 60 + Number(m[2]);
  if (/^\d+(\.\d+)?$/.test(t)) return Math.ceil(Number(t));
  const h = t.match(/(\d+(?:\.\d+)?)\s*h/), mi = t.match(/(\d+(?:\.\d+)?)\s*m/), sec = t.match(/(\d+(?:\.\d+)?)\s*s/);
  if (!h && !mi && !sec) return null;
  return Math.ceil((h ? Number(h[1]) * 60 : 0) + (mi ? Number(mi[1]) : 0) + (sec ? Number(sec[1]) / 60 : 0));
}
// Minutes until it is time to leave, whether to preheat now, and how long to run (30 at most).
function drivePlan(when, drive, s, now) {
  const leaveIn = (when.getTime() - now.getTime()) / 60000 - drive;
  const base = s.run || 10;
  return { leaveIn: leaveIn, due: leaveIn <= driveWindow(s) && leaveIn >= -DRIVE_LATE_MIN, run: Math.min(30, Math.max(base, Math.ceil(leaveIn))) };
}
// The suggested preheat window: from when an automation may start the car until it is time to leave.
function preheatWindow(when, drive, s) {
  const leave = new Date(when.getTime() - drive * 60000);
  return { from: new Date(leave.getTime() - driveWindow(s) * 60000), leave: leave };
}
const clock = (t) => (t.getHours() % 12 || 12) + ":" + String(t.getMinutes()).padStart(2, "0") + (t.getHours() >= 12 ? " PM" : " AM");
// Last drive time from Shortcuts for each event, by event key, for the Schedules screen. Holds minutes only, no addresses.
let KEY_DRIVES = "niro_drives", KEY_DONE = "niro_last_event";
const savedDrives = () => { try { return JSON.parse(kcGet(KEY_DRIVES) || "{}"); } catch (e) { return {}; } };
function saveDrive(key, drive) {
  const o = savedDrives(), keep = {};
  delete o[key];
  Object.keys(o).slice(-9).forEach((k) => { keep[k] = o[k]; });
  keep[key] = drive;
  kset(KEY_DRIVES, JSON.stringify(keep));
}
// Events already preheated: the last few keys, separated by commas.
const doneEvents = () => kcGet(KEY_DONE).split(",").filter(Boolean);
const unmarkDone = (key) => kset(KEY_DONE, doneEvents().filter((k) => k !== key).join(","));
const markDone = (key) => kset(KEY_DONE, doneEvents().filter((k) => k !== key).concat(key).slice(-5).join(","));
// The next event with an address that is not skipped and not already preheated.
async function nextEvent(s, minutes, now, upcomingOnly) {
  const list = (await calendarEvents(now, new Date(now.getTime() + minutes * 60000), s)).map((ev) => calEvent(ev)).filter((e) => e.real && !e.allDay && (!upcomingOnly || e.when > now)).sort((a, b) => a.when - b.when);
  const no = String(s.skipped || "").split(",").filter(Boolean).concat(doneEvents());
  return list.find((x) => no.indexOf(x.key) < 0);
}

// ---------- Auto climate, on this iPhone ----------
// Picks heat or cool from the outside temperature (free Open-Meteo forecast at the car's location), then sends the
// settings from the Accessories list and the Auto settings. Nothing runs in the background: the app, a widget tap
// or a Shortcuts automation has to start it.
// Coordinates are rounded to about half a mile before they are sent.
async function outsideF(d) {
  let lat = d && d.lat, lon = d && d.lon;
  if (typeof lat !== "number" || typeof lon !== "number" || !isFinite(lat) || !isFinite(lon) || (lat === 0 && lon === 0)) { const l = await Location.current(); lat = l.latitude; lon = l.longitude; }
  const r = new Request("https://api.open-meteo.com/v1/forecast?latitude=" + lat.toFixed(2) + "&longitude=" + lon.toFixed(2) + "&current=temperature_2m&temperature_unit=fahrenheit");
  r.timeoutInterval = 15;
  const j = await r.loadJSON();
  const t = j && j.current && j.current.temperature_2m;
  if (typeof t !== "number") throw new Error("No outside temperature");
  return t;
}
function climateBodyFor(mode, s) {
  const heat = mode === "heat";
  const temp = heat ? s.heatTemp : s.coolTemp;
  const body = kiaClimateBody(temp, s.run || 10);
  const rc = body.remoteClimate;
  if (heat) {
    rc.defrost = !!s.hDef;
    rc.heatingAccessory = { rearWindow: s.hRear ? 1 : 0, sideMirror: s.hAcc ? 1 : 0, steeringWheel: s.hAcc ? 1 : 0, steeringWheelStep: s.hAcc ? 1 : 0 };
  }
  const seat = (on, type) => ({ heatVentType: on ? type : 0, heatVentLevel: on ? 4 : 1, heatVentStep: 1 });
  const dOn = heat ? s.hDrv : s.cDrv, pOn = heat ? s.hPas : s.cPas;
  if (dOn || pOn) {
    rc.heatVentSeat = { driverSeat: seat(dOn, heat ? 1 : 2), passengerSeat: seat(pOn, heat ? 1 : 2) };
    if (!isNiro()) {
      const off = () => ({ heatVentType: 0, heatVentLevel: 1, heatVentStep: 0 });
      if (!dOn) rc.heatVentSeat.driverSeat = off();
      if (!pOn) rc.heatVentSeat.passengerSeat = off();
      rc.heatVentSeat.rearLeftSeat = off();
      rc.heatVentSeat.rearRightSeat = off();
    }
  }
  return { body: body, temp: temp };
}
// What a climate preset keeps, besides its name and mode.
const PRESET_KEYS = ["heatTemp", "coolTemp", "run", "hDef", "hRear", "hAcc", "hDrv", "hPas", "cDrv", "cPas"];
const presetList = () => { const p = getSet().presets; return Array.isArray(p) ? p : []; };
function makePreset(name, mode) { const s = getSet(), o = { name: name, mode: mode }; PRESET_KEYS.forEach((k) => { o[k] = s[k]; }); return o; }
function presetText(p) {
  const m = p.mode === "heat" ? "Heat " + tempText(p.heatTemp) : p.mode === "cool" ? "Cool " + tempText(p.coolTemp) : "Auto, " + tempText(p.heatTemp) + " or " + tempText(p.coolTemp);
  return m + " · " + p.run + " min";
}
// What a climate start will do, for the question before it. s holds the settings or preset that will be sent.
function climateSummary(mode, s) {
  const list = (a) => { const t = a.filter(Boolean).join(", "); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ""; };
  const heat = list([s.hDef && "defrost", s.hRear && "rear defrost", s.hAcc && "heated wheel and mirrors", s.hDrv && "driver seat heat", s.hPas && "passenger seat heat"]);
  const cool = list([s.cDrv && "driver seat cooling", s.cPas && "passenger seat cooling"]);
  const head = mode === "heat" ? "Heat " + tempText(s.heatTemp) : mode === "cool" ? "Cool " + tempText(s.coolTemp) : "Heat " + tempText(s.heatTemp) + " or cool " + tempText(s.coolTemp) + ", picked from the weather";
  const lines = [head + " for " + (s.run || 10) + " minutes."];
  if (mode === "heat" && heat) lines.push("With: " + heat);
  if (mode === "cool" && cool) lines.push("With: " + cool);
  if (mode !== "heat" && mode !== "cool") { if (heat) lines.push("If heating, with: " + heat); if (cool) lines.push("If cooling, with: " + cool); }
  return lines.join("\n");
}
// mode: "heat", "cool" or "auto". preset, if given, is used in place of the saved settings.
// Returns { result, mode, temp, outside, v12 }.
// With skipMild (automations only), result is "mild" and nothing is sent when it is mild outside and that setting is on.
async function autoClimate(mode, cb, status, run, skipMild, preset) {
  const s = getSet();
  if (preset) PRESET_KEYS.forEach((k) => { if (preset[k] !== undefined) s[k] = preset[k]; });
  if (run) s.run = run;
  let m = mode, outside = null, v12 = null;
  if (m === "auto") {
    // Only the car's location is needed here, for the weather, so a failed status must not stop the start.
    let d0 = status;
    if (!d0) { try { d0 = await kiaStatus(); } catch (e) { d0 = savedStatus(); } }
    v12 = d0 ? d0.v12 : null;
    outside = await outsideF(d0);
    const o = Math.round(outside);
    if (skipMild && s.mild && o >= s.mildLo && o <= s.mildHi) return { result: "mild", mode: m, temp: null, outside: outside };
    m = outside < 59 + (s.edge || 0) ? "heat" : "cool";
  }
  const cb2 = climateBodyFor(m, s);
  climModeSet(m);
  const res = await kiaAction("rems/start", "POST", cb2.body, cb, 40000);
  return { result: res, mode: m, temp: cb2.temp, outside: outside, v12: v12 };
}
let START_TAB = "";
// A look around without a login. It only draws: it never contacts Kia and saves nothing.
// Returns true if the person wants to sign in.
async function demoApp() {
  const car = { soc: 73, range: 217, plug: "off", charging: "off", cable: 0, power: "unknown", mins: "unknown", limit: 80, limitDc: 80, v12: 81, lock: "locked", climate: "off", open: [], tires: "off", tire: {}, dtc: 0, odo: 20140, updated: new Date().toISOString(), where: "", auto: {}, fetchedAt: Date.now(), offline: false };
  let signIn = false;
  const table = new UITable();
  table.showSeparators = false;
  const add = (r) => { r.dismissOnSelect = false; r.backgroundColor = col(IS_LIGHT ? "#f2f2f7" : "#1c1c1e"); table.addRow(r); };
  const say = async (t, m) => { const a = new Alert(); a.title = t; a.message = m; a.addAction("OK"); await a.presentAlert(); };
  const item = (title, sub, color, onTap, h) => {
    const r = new UITableRow(); r.height = h || 60;
    const c = r.addText(title, sub); c.titleFont = Font.semiboldSystemFont(17); c.titleColor = color || col(P.text); c.subtitleFont = Font.systemFont(13); c.subtitleColor = col(P.dim);
    r.onSelect = onTap; add(r);
  };
  const about = (what) => () => say("Made-up car", what + " Nothing is sent from this screen.");
  item("MADE-UP CAR", "Not a real car. Nothing here reaches Kia.", col(P.amber));
  const hr = new UITableRow(); hr.height = 180;
  hr.addImage(stageImage(car, 360, 176, { fs: 8, ph: 11, rs: 13, soc: 54, v12: true, title: "Made-up car", subtitle: "Sample data", pills: true })).centerAligned();
  add(hr);
  const bar = solidBar(car, 340, undefined, "Sample data"), br = new UITableRow();
  br.height = bar.h + 20; br.addImage(bar.img).centerAligned(); add(br);
  item("Charge", "Unplugged", null, about("Signed in, you can start and stop charging, set charge limits and see charging history."));
  item("Climate", "Off", null, about("Signed in, you can heat or cool the car, save presets and start climate before calendar events."));
  item("Lock", "Locked", col(P.green), about("Signed in, you can lock and unlock. The app asks before unlocking."));
  item("Widgets and Shortcuts", "Battery, range and lock at a glance", null, about("Signed in, you can add Home Screen and Lock Screen widgets and run commands from Shortcuts."));
  item("Sign in to Kia", "Uses your own Kia Connect account", col(P.cyan), async () => { signIn = true; await say("Sign in", "Close this screen (top left), and the sign-in appears."); });
  await table.present(false);
  return signIn;
}
async function tableApp() {
  if (await regionalSetupRoute()) return;
  const note = async (t, m) => { const a = new Alert(); a.title = t; a.message = m; a.addAction("OK"); await a.presentAlert(); };
  const firstRun = !kget(KK.user) && !kcGet(KEY_NAME); // never set up on this iPhone
  if (!kget(KK.user) || !kget(KK.pass)) {
    if (!kget(KK.user)) {
      const a = new Alert(); a.title = "Niro Direct"; a.message = "Sign in to see your car, or look around first with a made-up one.";
      a.addAction("Sign in to Kia"); a.addAction("Look around without a login"); a.addCancelAction("Cancel");
      const i = await a.presentAlert();
      if (i < 0 || (i === 1 && !(await demoApp()))) return;
    }
    if (!(await kiaSetupCreds())) return;
  }
  if (!kget(KK.sid)) {
    try { await kiaLogin(true); await kiaVehicle(); } catch (e) { await note("Kia sign-in failed", String(e && e.message || e)); }
  }
  if (!kcGet(KEY_NAME) && kget(KK.vin)) {
    const r = await kiaPrompt("Name your car", "This shows at the top of the app and on the widgets.", [{ ph: "Name", val: kget(KK.vname) || "My Niro" }], "Save");
    kset(KEY_NAME, (r && r[0]) || kget(KK.vname) || "My Niro");
    CAR_NAME = kcGet(KEY_NAME);
  }
  const startupSaved = appCachedStatus();
  let d = startupSaved || await loadDirect();
  let startupPending = !!startupSaved, appClosed = false;
  let tab = START_TAB || (firstRun && !d.empty ? "setup" : "home"), status = startupSaved ? "Showing saved data · refreshing…" : "", pendingTemp = null, pendLim = null, events = null, eventsErr = "", eventsBusy = false, busy = !!startupSaved, cals = null, calsErr = "";
  const table = new UITable();
  table.showSeparators = false;
  const sleep = (ms) => new Promise((r) => Timer.schedule(ms, false, r));
  const TBG = IS_LIGHT ? "#f2f2f7" : "#1c1c1e";
  const drawingCache = appImageCache();
  const stageImage = (...args) => drawingCache.get('stageImage', args);
  const solidBar = (...args) => drawingCache.get('solidBar', args);
  const percentChart = (...args) => drawingCache.get('percentChart', args);
  const sessionChart = (...args) => drawingCache.get('sessionChart', args);
  const redraw = NiroUI.scheduler(build, (fn) => Timer.schedule(16, false, fn));
  const bg = (row) => { row.backgroundColor = col(TBG); return row; };
  let folded = false; // while true, new rows are left out (closed sections)
  let lined = false; // true when a screen ends with a closed section, which already has a line under it
  const openSecs = {}; // sections opened or closed by hand on this screen
  const add = (row) => { row.dismissOnSelect = false; if (!folded) table.addRow(bg(row)); return row; };
  const setStatus = (m) => { status = m; redraw.request(); };
  toastRef = (m) => setStatus(m);

  // Reads the data Kia already has. Never wakes the car.
  const refresh = async () => {
    const same = pendLim && pendLim.ac === num(d.limit) && pendLim.dc === num(d.limitDc);
    busy = true; setStatus("Getting Kia's latest data…");
    d = await loadDirect();
    if (appClosed) return;
    if (!d.offline && !d.empty) startupPending = false;
    busy = false; status = ""; events = null; eventsErr = ""; effKey = "";
    if (same) pendLim = null; // keep limits picked but not saved yet
    build();
    if (tab === "sched") loadEvents();
  };
  let asking = false; // true while a question is on screen
  const confirm = async (title, msg, label, destructive) => {
    const a = new Alert();
    a.title = multiCars() && !/^(Sign out|Use one car|Use more than|Use a different|Turn on beta|Version |Go back|Start the car list)/.test(title) ? CAR_NAME + ": " + title : title; a.message = msg;
    if (destructive) a.addDestructiveAction(label); else a.addAction(label);
    a.addCancelAction("Cancel");
    const car = SLOT; asking = true;
    try { return (await a.presentAlert()) === 0 && car === SLOT; } finally { asking = false; }
  };
  const fail = async (e) => { const a = new Alert(); a.title = "Failed"; a.message = String(e && e.message || e); a.addAction("OK"); await a.presentAlert(); };
  const WAKE = " Kia can take 10 to 30 seconds to act.";
  const ASK = ["unlock", "chargeStart"];
  const KCMD = {
    lock: (cb) => kiaAction("rems/door/lock", "GET", undefined, cb),
    unlock: (cb) => kiaAction("rems/door/unlock", "GET", undefined, cb),
    chargeStart: (cb) => kiaAction("evc/charge", "POST", { chargeRatio: 100 }, cb),
    chargeStop: (cb) => kiaAction("evc/cancel", "GET", undefined, cb),
    climateOff: (cb) => kiaAction("rems/stop", "GET", undefined, cb)
  };
  const runKiaRun = async (verb, label, send, want) => {
    try {
      const sentAt = Date.now();
      setStatus("⏳ " + verb + "…");
      const res = await send((sec) => setStatus("⏳ " + verb + "… waiting for the car (" + sec + " s)"));
      if (res === "failed") { setStatus("✕ Kia reported that the car did not do it. " + v12Warning(d.v12)); return; }
      if (res === "timeout" || res === "sent") setStatus("The car has not answered yet. Checking what Kia has…");
      else setStatus("✓ The car confirmed. Updating…");
      await sleep(4000); await refresh();
      if (want && !want()) { setStatus("Kia's data has not caught up. Checking again…"); await sleep(15000); await refresh(); }
      setStatus(want && !want() ? "No change in Kia's data yet. The car may still be working." : res !== "done" && !reportedSince(d, sentAt) ? "Sent. The car has not answered yet." : "✓ Done: " + label);
      await sleep(6000); if (/^(✓ Done|No change)/.test(status)) { status = ""; build(); }
    } catch (e) { await fail(e); }
  };
  const doCmdRun = async (key) => {
    let c = COMMANDS[key];
    const ls = getSet();
    if (key === "chargeStart" && ls.lowOn && !inLow(new Date(), ls)) c = Object.assign({}, c, { warn: "Your low rate starts at " + minClock(ls.lowFrom) + ", so this costs more now. " + c.warn });
    if (ASK.indexOf(key) >= 0 && !(await confirm(c.label + "?", c.warn + WAKE, c.label, c.destructive))) return;
    if (key === "climateOff") return stopClimate();
    const verb = { lock: "Locking", unlock: "Unlocking", chargeStart: "Starting charge", chargeStop: "Stopping charge" }[key];
    const want = { lock: () => d.lock === "locked", unlock: () => d.lock !== "locked", chargeStart: () => d.charging === "on", chargeStop: () => d.charging !== "on", climateOff: () => !d.climate || d.climate === "off" }[key];
    await runKia(verb, c.label, KCMD[key], want);
  };
  const stopClimate = async () => {
    const waiting = (what) => (sec) => setStatus("⏳ " + what + "… waiting for the car (" + sec + " s)");
    const tryAction = async (run) => { try { return await run(); } catch (e) { console.log(String(e)); return "error"; } };
    try {
      const sentAt = Date.now();
      setStatus("⏳ Stopping climate…");
      const res = await tryAction(() => KCMD.climateOff(waiting("Stopping climate")));
      if (res === "done") {
        setStatus("✓ The car confirmed. Updating…");
        await sleep(4000); await refresh();
        if (climateOnNow(d)) { setStatus("Kia's data has not caught up. Checking again…"); await sleep(15000); await refresh(); }
        setStatus(climateOnNow(d) ? "✓ Sent: Stop climate. No change in Kia's data yet." : "✓ Done: Stop climate");
      } else {
        // Kia's saved report may be old, so this once the car itself is asked. It is the only time Stop wakes it again.
        setStatus("⏳ Stop wasn't confirmed. Asking the car…");
        const woke = await tryAction(() => kiaAction("rems/rvs", "POST", { requestType: 0 }, waiting("Asking the car")));
        await sleep(4000); await refresh();
        const fresh = woke === "done" && reportedSince(d, sentAt); // an older report can't pass as the car's answer
        setStatus(!fresh ? "✕ Couldn't confirm. The car didn't answer with newer data, so climate may be on or off."
          : d.climateSaid === false ? "✕ The car answered, but didn't say whether climate is on."
          : climateOnNow(d) ? "✕ The car says climate is still on. " + v12Warning(d.v12) : "✓ Climate is off. The car just said so.");
      }
      await sleep(8000); if (/^[✓✕]/.test(status)) { status = ""; build(); }
    } catch (e) { await fail(e); }
  };
  const startClimateRun = async (temp, label, skipAsk, mode) => {
    if (mode) climModeSet(mode);
    if (!skipAsk && !(await confirm("Start climate at " + tempText(temp) + "?", "This runs climate from the high-voltage battery for " + RUN() + " minutes." + WAKE, "Start", false))) return;
    const sentAt = Date.now();
    await runKia("Starting climate at " + tempText(temp), label, (cb) => kiaAction("rems/start", "POST", kiaClimateBody(temp, RUN()), cb), () => climateOnNow(d) && reportedSince(d, sentAt));
  };
  const RUN = () => getSet().run || 10;
  const doKiaRun = async (name, q, title, msg, ask) => {
    if (ask) {
      const s = getSet(), p = q && q.preset;
      if (p) PRESET_KEYS.forEach((k) => { if (p[k] !== undefined) s[k] = p[k]; });
      const what = q && q.mode ? climateSummary(q.mode, s) + "\n\n" : "";
      if (!(await confirm(title + "?", what + (what ? "This runs climate from the high-voltage battery." : msg || "This wakes the car.") + WAKE, title, false))) return;
    }
    try {
      setStatus("⏳ " + title + "…");
      let info = null;
      const res = await autoClimate(q && q.mode || "auto", (sec) => setStatus("⏳ " + title + "… waiting for the car (" + sec + " s)"), null, null, false, q && q.preset).then((r) => { info = r; return r.result; });
      if (res === "failed") { setStatus("✕ Kia reported that the car did not start. " + v12Warning(d.v12)); return; }
      if (res === "timeout" || res === "sent") { setStatus("Sent. The car has not answered yet."); return; }
      setStatus("✓ Started " + info.mode + " at " + tempText(info.temp) + (info.outside !== null ? " (" + tempText(info.outside) + " outside). Updating…" : ". Updating…"));
      await sleep(4000); await refresh();
      setStatus("✓ Done: " + title + " (" + info.mode + ")"); await sleep(6000); if (/^✓ Done/.test(status)) { status = ""; build(); }
    } catch (e) { await fail(e); }
  };
  let working = 0; // a command from tap to finish
  const guard = (fn) => async (...x) => { if (startupPending) { await note("Refresh needed", "Wait for the saved status to refresh successfully before sending an action. You can retry Refresh if Kia could not be reached."); return; } working++; try { return await fn(...x); } finally { working--; } };
  const doCmd = guard(doCmdRun), startClimate = guard(startClimateRun), doKia = guard(doKiaRun), runKia = guard(runKiaRun);
  const askText = async (title, msg, fields) => {
    const a = new Alert();
    a.title = title; a.message = msg || "";
    fields.forEach((f) => a.addTextField(f.ph || "", String(f.val === undefined || f.val === null ? "" : f.val)));
    a.addAction("Save"); a.addCancelAction("Cancel");
    if ((await a.presentAlert()) !== 0) return null;
    return fields.map((f, i) => a.textFieldValue(i).trim());
  };
  const choose = async (title, msg, options) => {
    const a = new Alert();
    a.title = title; a.message = msg || "";
    options.forEach((o) => a.addAction(o));
    a.addCancelAction("Cancel");
    const i = await a.presentSheet();
    return i >= 0 && i < options.length ? i : -1;
  };
  // Confirm a temperature in a popup (also the confirmation for the start). Returns it in °F, or null if cancelled.
  const askTemp = async (title, msg, val, okLabel) => {
    const a = new Alert();
    a.title = (multiCars() ? CAR_NAME + ": " : "") + title; a.message = msg || "";
    const lim = unitRange(62, 82), was = String(toUnit(val));
    a.addTextField(lim[0] + " to " + lim[1] + " " + tempUnit(), was);
    a.addAction(okLabel || "Start"); a.addCancelAction("Cancel");
    const car = SLOT;
    if ((await a.presentAlert()) !== 0 || car !== SLOT) return null;
    const typed = a.textFieldValue(0).trim();
    if (typed === was) return val; // unchanged, so no rounding through °C
    const t = isC() ? parseFloat(typed.replace(",", ".")) : parseInt(typed, 10);
    if (!(t >= lim[0] && t <= lim[1])) { await fail(new Error("Temperature must be " + lim[0] + " to " + lim[1] + " " + tempUnit())); return null; }
    return fromUnit(t);
  };
  const ACC = [["hDef", "Heat: defrost"], ["hRear", "Heat: rear defrost"], ["hAcc", "Heat: accessories"], ["hDrv", "Heat: driver seat"], ["hPas", "Heat: passenger seat"], ["cDrv", "Cool: driver seat"], ["cPas", "Cool: passenger seat"]];
  const accSummary = () => { const a = autoView(d.auto); if (!a) return ""; const on = ACC.filter((x) => a[x[0]]).length; return on ? on + " on" : "All off"; };
  // Popup list: tap an item to switch it on or off, it is saved right away, tap Done to close.
  const accessoriesPopup = async () => {
    for (;;) {
      const a = autoView(d.auto); if (!a) return;
      const al = new Alert();
      al.title = "Accessories"; al.message = "Tap one to switch it on or off. These are used when " + "you start auto climate.";
      ACC.forEach((x) => al.addAction(x[1] + ": " + (a[x[0]] ? "On" : "Off")));
      al.addCancelAction("Done");
      const i = await al.presentAlert();
      if (i < 0 || i >= ACC.length) break;
      const k = ACC[i][0], nv = !a[k];
      d.auto = Object.assign({}, d.auto); d.auto[k] = nv ? "on" : "off";
      try { await autoSet(k, nv ? "1" : "0"); } catch (e) { d.auto[k] = nv ? "off" : "on"; await fail(e); break; }
    }
    build();
  };

  // ---- pieces ----
  const tabsRow = () => {
    const row = new UITableRow(); row.height = 44;
    [["home", "Home"], ["charge", "Charge"], ["pre", "Climate"], ["lock", "Lock"], ["more", "More"]].forEach((t) => {
      const c = row.addButton(t[1]);
      c.titleColor = tab === t[0] ? col(P.cyan) : col(P.dim);
      c.centerAligned();
      c.onTap = () => { tab = t[0]; build(); };
    });
    add(row);
  };
  // Shows another car. Refused while anything is still being sent or loaded, so a command can't change cars on the way.
  const showCar = async (n) => {
    useCar(n); pendingTemp = null; pendLim = null; events = null; eventsErr = ""; effKey = ""; carMissing = false;
    d = { empty: true, auto: localAuto() };
    await refresh(); fetchCar();
  };
  const idle = async () => {
    if (!(working || LIVE || busy)) return true;
    await note("One moment", "Wait for the current command or refresh to finish, then try again.");
    return false;
  };
  const switchCar = async () => {
    if (!(await idle())) return;
    const names = carList().map((c, i) => kcGet("niro_car_name" + (i ? "_" + (i + 1) : "")) || c.name);
    const i = await choose("Which car?", "", names);
    if (i >= 0 && i + 1 !== SLOT && (await idle())) { await showCar(i + 1); await askPack(); }
  };
  const MULTI_HELP = "Switch cars at the top of Home. Commands, charging history and notifications are per car. Climate settings, schedules and prices are shared.\n\nWidgets: touch and hold, Edit Widget, and set Parameter to @2 (or classic @2) for car 2.\n\nShortcuts, links and walk-away lock act on car 1 unless you add @2, as in: lock @2";
  // The account's cars, needing only the sign-in, so it still works when a saved car has left the account.
  const accountCars = async () => {
    if (!kget(KK.sid)) await kiaLogin(true);
    let r = await kiaRaw("ownr/gvl", "GET", undefined, { sid: kget(KK.sid) });
    if (kiaBadSession(r.json)) { kdel(KK.sid); await kiaLogin(true); r = await kiaRaw("ownr/gvl", "GET", undefined, { sid: kget(KK.sid) }); }
    if (!kiaOk(r.json)) throw new Error(kiaMsg(r.json));
    return (r.json.payload && r.json.payload.vehicleSummary) || [];
  };
  const setupCars = async () => {
    if (!(await idle())) return;
    const turnOff = async () => {
      if (!(await confirm("Use one car again?", "The app goes back to car 1. Nothing is deleted, and you can turn this on again.", "Use one car", false))) return;
      if (!(await idle())) return;
      dropAllChargeNotices();
      const s = getSet(); s.multiCar = false; putSet(s);
      await showCar(1);
    };
    let list;
    try { list = await accountCars(); } catch (e) { if (multiCars()) await turnOff(); else await fail(e); return; }
    if (!(await idle())) return;
    let saved = carList();
    const ids = list.map(carId), gone = saved.some((c) => ids.indexOf(c.id) < 0);
    if (gone) {
      if (!(await confirm("Start the car list over?", "A car saved here is no longer on your Kia account. This clears the saved data, names, charging history and imported trips for every car on this iPhone. Your login stays.", "Start over", true))) return;
      if (!(await idle())) return;
      wipeCarData(); saved = [];
      kset(KEY_OWNER, String(kget(KK.user)).toLowerCase());
      if (list.length < 2) { await showCar(1); return; }
    } else if (multiCars()) { await turnOff(); return; }
    if (list.length < 2) { await note("Only one car", "Kia lists one car on this account."); return; }
    if (ids.some((x) => !x) || new Set(ids).size !== ids.length) { await note("Can't tell the cars apart", "Kia didn't give each car its own ID, so multiple cars stays off."); return; }
    // With no list yet, car 1 is the one the app has been using: the first electric car, else the first.
    const first = list.find((x) => Number(x.fuelType) === 4) || list[0];
    const order = saved.length ? saved.map((c) => list[ids.indexOf(c.id)]) : [first];
    const cars = order.concat(list.filter((v) => order.indexOf(v) < 0)).map((v) => ({ id: carId(v), name: v.nickName || v.modelName || "Car" }));
    kset(KEY_CARS, JSON.stringify(cars));
    const s = getSet(); s.multiCar = true; putSet(s);
    cars.forEach((c, i) => { const k = i ? "_" + (i + 1) : ""; kdel("kia_vinkey" + k); kdel("kia_electric" + k); if (!kcGet("niro_car_name" + k)) kset("niro_car_name" + k, c.name); });
    await showCar(1);
    await note(cars.length + " cars ready", "Car 1 is " + (kcGet("niro_car_name") || cars[0].name) + ", the one you were using.\n\n" + MULTI_HELP);
  };
  const carRow = () => { if (multiCars()) setting("Car " + SLOT + ": " + CAR_NAME, "Tap to switch cars", col(P.cyan), switchCar); };
  const carsRow = () => setting("Multiple cars: " + (multiCars() ? "on" : "off"), multiCars() ? "Tap to go back to one car" : "For accounts with more than one Kia", null, setupCars);
  const goBack = () => { tab = chargeBackTab(tab, sessionFrom) || (tab === "carcolor" || tab === "calpick" || tab === "setup" || tab === "whatsnew" || tab === "extra" || tab === "apiexplorer" ? "more" : "home"); build(); };
  // Scriptable tables can't keep a row in place while scrolling, so each screen also ends with a Back button.
  const bottomBack = () => {
    const r = new UITableRow(); r.height = 52;
    const bk = r.addButton("‹ Back"); bk.titleFont = Font.semiboldSystemFont(17); bk.titleColor = col(P.cyan); bk.leftAligned();
    bk.onTap = goBack; add(r);
  };
  const refreshRow = () => {
    if (!lined) { const gap = new UITableRow(); gap.height = 20; add(gap); line(); }
    btn(busy ? "Refreshing…" : "Refresh", d.offline ? "Could not reach Kia. Showing saved data." : "Gets Kia's saved data. Does not wake the car. Updated " + ago(d.updated, d.fetchedAt) + ".", col(P.cyan), () => { if (!busy) return refresh(); });
  };
  // Worked out once per reading, because Home is redrawn often.
  let effKey = "", effVal = null;
  const eff = () => {
    const k = String(d.updated) + d.fetchedAt;
    if (k !== effKey) { effKey = k; effVal = battEff(readBattery(), packKwh(), Date.now()); }
    return effVal;
  };
  // More shows the logo instead of the car.
  const logoRows = () => {
    const bk0 = new UITableRow(); bk0.height = 34;
    const bk = bk0.addButton("‹ Back"); bk.titleFont = Font.semiboldSystemFont(17); bk.titleColor = col(P.cyan); bk.leftAligned && bk.leftAligned();
    bk.onTap = goBack;
    add(bk0);
    const r = new UITableRow(); r.height = 112;
    try { r.addImage(Image.fromData(Data.fromBase64String(LOGO_B64))).centerAligned(); } catch (e) { r.addText("Niro Direct"); }
    add(r);
  };
  const heroRows = () => {
    if (tab === "more") return logoRows();
    const chargeTitles = { chargelimits: "Charge limits", chargesettings: "Charging settings", chargeprices: "Electricity plan & prices", chargelow: "Low-rate hours", batteryeff: "Batteries and efficiency", chargegraphs: "Charging graphs" };
    if (!d.empty && (chargeTitles[tab] || tab === "charge" && d.charging === "on")) {
      const bk0 = new UITableRow(); bk0.height = 34;
      const bk = bk0.addButton("‹ Back"); bk.titleFont = Font.semiboldSystemFont(17); bk.titleColor = col(P.cyan); bk.leftAligned && bk.leftAligned(); bk.onTap = goBack; add(bk0);
      const nm0 = new UITableRow(); nm0.height = 58;
      const title = nm0.addText(chargeTitles[tab] || CAR_NAME, "Updated " + ago(d.updated, d.fetchedAt) + (d.offline ? " · offline" : ""));
      title.titleFont = Font.boldSystemFont(24); title.titleColor = col(P.text); title.subtitleFont = Font.systemFont(12); title.subtitleColor = col(P.dim); add(nm0);
      if (tab === "charge") {
        d.eta = hm(calcMins(d)) || "";
        const hr0 = new UITableRow(); hr0.height = 92;
        hr0.addImage(stageImage(d, 360, 86, { fs: 8, rs: 13, soc: 54, bare: true, summaryOnly: true })).centerAligned(); add(hr0);
        const b0 = solidBar(d, 340), br0 = new UITableRow(); br0.height = b0.h + 20;
        br0.addImage(b0.img).centerAligned(); add(br0);
      }
      return;
    }
    const nm = new UITableRow(); nm.height = 46;
    const inImg = !d.empty, isHome = tab === "home";
    if (inImg) {
      d.eta = hm(calcMins(d)) || "";
      if (!isHome) {
        const bk0 = new UITableRow(); bk0.height = 34;
        const bk = bk0.addButton("‹ Back"); bk.titleFont = Font.semiboldSystemFont(17); bk.titleColor = col(P.cyan); bk.leftAligned && bk.leftAligned();
        bk.onTap = goBack;
        add(bk0);
      }
    } else {
    if (tab === "home") nm.addText("").widthWeight = 22;
    else {
      const bk = nm.addButton("‹ Back"); bk.titleFont = Font.semiboldSystemFont(17); bk.titleColor = col(P.cyan); bk.widthWeight = 22;
      bk.onTap = goBack;
    }
    const c = nm.addText(CAR_NAME, (d.empty ? (d.error || "No data") : (d.where === "home" ? "At home" : d.where === "not_home" ? "Away" : "Kia") + " · updated " + ago(d.updated, d.fetchedAt)) + (d.offline ? " · offline" : ""));
    c.titleFont = Font.boldSystemFont(24); c.titleColor = col(P.text);
    c.subtitleFont = Font.systemFont(12); c.subtitleColor = col(P.dim);
    c.rightAligned(); c.widthWeight = 78;
    add(nm);
    }
    if (d.empty) return;
    d.eta = hm(calcMins(d)) || "";
    const hr = new UITableRow(); hr.height = 180;
    const subT = (d.where === "home" ? "At home" : d.where === "not_home" ? "Away" : "Kia") + " · updated " + ago(d.updated, d.fetchedAt) + (d.offline ? " · offline" : "");
    const ic = hr.addImage(stageImage(d, 360, 176, { fs: 8, ph: 11, rs: 13, soc: 54, v12: true, title: inImg ? CAR_NAME : "", subtitle: subT, pills: isHome, leaf: isHome && eff() && eff().eff > carInfo().leaf ? eff().eff.toFixed(1) + " mi/kWh" : "" }));
    ic.centerAligned();
    add(hr);
    const b = solidBar(d, 340, undefined, inImg ? "Updated " + ago(d.updated, d.fetchedAt) + (d.offline ? " · offline" : "") : "");
    const br = new UITableRow(); br.height = b.h + 20; // with less room some iPhones shrink the whole bar
    br.addImage(b.img).centerAligned();
    add(br);
  };
  const statusRow = () => {
    if (!status) return;
    const r = new UITableRow(); r.height = 40;
    const c = r.addText(status); c.titleFont = Font.semiboldSystemFont(15); c.titleColor = /^✓/.test(status) ? col(P.green) : col(P.amber); c.centerAligned();
    add(r);
  };
  const kv = (label, value, color, onTap) => {
    const r = new UITableRow(); r.height = 42;
    const a = r.addText(label); a.titleFont = Font.systemFont(15); a.titleColor = col(P.dim); a.widthWeight = 45;
    const b = r.addText(value); b.titleFont = Font.semiboldSystemFont(15); b.titleColor = color || col(P.text); b.rightAligned(); b.widthWeight = 55;
    if (onTap) r.onSelect = onTap;
    add(r);
  };
  // Bold section title with a thin line under it. s is an optional note.
  const section = (t, s) => {
    const r = new UITableRow(); r.height = s ? 74 : 58;
    const c = r.addText(t, s || ""); c.titleFont = Font.boldSystemFont(21); c.titleColor = col(P.text);
    c.subtitleFont = Font.systemFont(11); c.subtitleColor = col(P.dim);
    add(r); line();
  };
  // A section title that opens and closes the rows under it when tapped. Closed until opened, unless openFirst is set.
  // note is shown under the title. Everything added after this belongs to it until endFold() or the next foldSection().
  const foldSection = (t, note, noteColor, openFirst) => {
    const open = openSecs[t] === undefined ? !!openFirst : openSecs[t];
    folded = false;
    const r = new UITableRow(); r.height = note ? 66 : 58;
    const c = r.addText(t, note || ""); c.titleFont = Font.boldSystemFont(21); c.titleColor = col(P.text); c.widthWeight = 88;
    c.subtitleFont = Font.systemFont(13); c.subtitleColor = noteColor || col(P.dim);
    const v = r.addText(open ? "▾" : "▸"); v.titleFont = Font.systemFont(20); v.titleColor = col(P.dim); v.rightAligned(); v.widthWeight = 12;
    r.onSelect = () => { openSecs[t] = !open; build(); };
    add(r); line();
    folded = !open;
  };
  const endFold = () => { const open = !folded; folded = false; return open; };
  const line = () => { const r = new UITableRow(); r.height = 1; add(r); r.backgroundColor = col(IS_LIGHT ? "#c6c6c8" : "#48484a"); };
  const setting = (title, sub, color, onTap) => btn(title, sub, color, onTap, true);
  const btn = (title, sub, color, onTap, plain) => {
    const r = new UITableRow(); r.height = sub ? 58 : 48;
    const c = r.addText(title, sub || ""); c.titleFont = plain ? Font.systemFont(16) : Font.semiboldSystemFont(16); c.titleColor = color || col(P.text);
    c.subtitleFont = Font.systemFont(12); c.subtitleColor = col(P.dim);
    r.onSelect = onTap; add(r);
  };

  const stepper = (label, value, unit, step, lo, hi, apply, sub, plain) => {
    const r = new UITableRow(); r.height = sub ? 58 : 50;
    const t = r.addText(label, sub || ""); t.titleFont = Font.systemFont(plain ? 16 : 15); t.titleColor = col(plain ? P.text : P.dim); t.subtitleFont = Font.systemFont(11); t.subtitleColor = col(P.dim); t.widthWeight = 50;
    const m = r.addButton("−"); m.titleColor = col(P.cyan); m.centerAligned(); m.widthWeight = 14;
    const v = r.addText(String(value) + unit); v.titleFont = Font.semiboldSystemFont(16); v.titleColor = col(P.text); v.centerAligned(); v.widthWeight = 22;
    const pl = r.addButton("+"); pl.titleColor = col(P.cyan); pl.centerAligned(); pl.widthWeight = 14;
    m.onTap = () => { if (value - step >= lo) apply(value - step); };
    pl.onTap = () => { if (value + step <= hi) apply(value + step); };
    add(r);
  };
  const act = (kind, color, filled, title, sub, fn, bLabel, bFn, bColor, bWeight) => {
    const r = new UITableRow(); r.height = 64;
    const im = r.addImage(tblIcon(kind, color, "", filled)); im.widthWeight = 24; im.centerAligned();
    const t = r.addText(title, sub || ""); t.widthWeight = bLabel ? 76 - (bWeight || 26) : 76;
    if (bLabel) { const b = r.addButton(bLabel); b.titleColor = col(P.cyan); b.rightAligned(); b.widthWeight = bWeight || 26; b.onTap = bFn; }
    t.titleFont = Font.semiboldSystemFont(17); t.titleColor = col(P.text); t.subtitleFont = Font.systemFont(13); t.subtitleColor = col(P.dim);
    r.onSelect = fn;
    add(r);
  };
  const applyTemp = async (k) => {
    if (pendingTemp === null) return;
    await autoSet(k, String(pendingTemp));
    d.auto = Object.assign({}, d.auto); d.auto[k] = String(pendingTemp);
  };
  const homeBtn = () => {}; // the Back button now lives in the top row
  const homeTab = () => {
    const climOn = !!d.climate && ["off", "unknown", "unavailable"].indexOf(d.climate) === -1;
    const locked = d.lock === "locked";
    const chIc = d.charging === "on" ? { color: P.cyan, filled: true } : { color: P.cyan, filled: false };
    const nav = (kind, color, filled, title, sub, to, bl, bf) => act(kind, color, filled, title, sub, () => { tab = to; build(); }, bl, bf);
    const chOn = d.charging === "on";
    const low12 = num(d.v12);
    if (low12 !== null && low12 < V12_RED) {
      const r = new UITableRow(); r.height = 92;
      const c = r.addText("Low 12V battery (" + Math.round(low12) + "%)", "The car may ignore commands until it has been driven. If it keeps getting low, have the battery checked.");
      c.titleFont = Font.semiboldSystemFont(16); c.titleColor = col(P.red); c.subtitleFont = Font.systemFont(13); c.subtitleColor = col(P.text);
      add(r); r.backgroundColor = col(P.red, 0.18);
    }
    nav("bolt", chIc.color, chIc.filled, "Charge", chargeText(d), "charge", chOn ? "Stop" : "Start", () => doCmd(chOn ? "chargeStop" : "chargeStart"));
    nav(climLook(d).kind, climLook(d).color, climOn && !climateStale(d), "Climate", climateText(d) + outsideText(), "pre", climOn ? "Stop" : "Start", () => climOn ? doCmd("climateOff") : doKia("auto", { mode: "auto" }, "Start auto climate", "This runs climate from the high-voltage battery.", true));
    nav(locked ? "lock" : "unlock", locked ? P.green : P.red, !locked, "Lock", locked ? "Locked" : "Unlocked", "lock", locked ? "Unlock" : "Lock", () => doCmd(locked ? "unlock" : "lock"));
    loadOutside();
    const calOn = !!d.auto && d.auto.calOn === "on";
    if (calOn && events === null && !eventsErr && !eventsBusy) loadEvents();
    act("cal", P.yellow, false, "Schedules", calOn ? nextEventText() : "Calendar climate off", goSched, calOn ? "On" : "Off", () => flip("calOn", "Calendar climate"), null, 14);
    // Under the main buttons, so they do not move when this appears.
    if (update) btn("Version " + verText(update.v) + " is available", "Tap to see what's new and install it", col(P.green), checkUpdates);
    const v = num(d.v12), codes = num(d.dtc) || 0;
    const bad = [d.tires === "on" ? "Tires low" : "", v !== null && v < V12_AMBER ? "12V battery " + Math.round(v) + "%" : "", codes > 0 ? codes + (codes === 1 ? " fault code" : " fault codes") : ""].filter(Boolean);
    const red = d.tires === "on" || codes > 0 || (v !== null && v < V12_RED);
    foldSection("Car status", bad.length ? bad.join(" · ") : "No problems reported", bad.length ? col(red ? P.red : P.amber) : null, bad.length > 0); // opens by itself when something is wrong
    kv("Tires", tiresText(d), d.tires === "on" ? col(P.red) : null);
    kv("Cable", d.charging === "on" ? chargingText(d) : d.plug === "on" ? "Plugged in" : "Unplugged", d.charging === "on" ? col(P.cyan) : null);
    kv("12V battery", v !== null ? Math.round(v) + "%" : "?", v === null ? null : v < V12_RED ? col(P.red) : v < V12_AMBER ? col(P.amber) : null);
    kv("Fault codes", String(d.dtc));
    const odo = num(d.odo) !== null ? Math.round(num(d.odo)).toLocaleString() + " mi" : "?", sv = num(d.service);
    const svText = sv === null ? "" : (sv < 0 ? "Overdue by " : "In ") + Math.round(Math.abs(sv)).toLocaleString() + " mi", late = sv !== null && sv < 0 ? col(P.amber) : null;
    foldSection("Mileage and service", odo + (svText ? " · service " + svText.charAt(0).toLowerCase() + svText.slice(1) : ""), late);
    kv("Odometer", odo);
    if (svText) kv("Next service", svText, late);
    if (eff()) kv("Recent efficiency", "About " + eff().eff.toFixed(1) + " mi/kWh", eff().eff > carInfo().leaf ? col(P.green) : null);
    if (endFold()) line();
    drivingRows();
    btn("More", "Settings, calendars, Kia account", null, () => { tab = "more"; build(); });
  };
  // Show the window before waiting on Kia's network/login page.
  let tripsOpening = false;
  const getTrips = async () => {
    if (tripsOpening) return;
    tripsOpening = true;
    working++;
    try {
      const which = multiCars() ? " On the site, pick this car first." : "";
      if (!(await confirm("Get trips?", "Kia's website opens. Sign in if it asks, open My Trips and choose your dates. Scroll to the last trip, then tap X at the top left." + which, "Open Kia", false))) return;
      const car = SLOT;
      const page = await readKiaTripsPage();
      setStatus("Reading your trips…");
      const text = page.text;
      const msg = car !== SLOT ? "The car changed. Nothing was imported." : isTripText(String(text)) ? importTrips(String(text)) : !isTripText(String(text)) && page.loadFailed ? "Kia's page did not finish loading. Try Get trips again, or open My Trips in Safari, copy the list and use Import trips." : "No trips on the page. Open My Trips and wait for them to show before tapping X.";
      setStatus("");
      await note(msg.charAt(0) === "✓" ? "Trips imported" : "No trips imported", msg);
    } catch (e) {
      setStatus("✕ My Trips could not be opened or read.");
      await note("My Trips could not be opened", "Try Get trips again. You can also open My Trips on owners.kia.com in Safari, copy the trip list, then use Driving → Import trips.");
    } finally { working--; tripsOpening = false; }
  };
  let tripRange = null; // the period whose trips are being looked at
  const tripDetail = (x) => {
    const t = new Date(x.a), kwh = (v) => (v / 1000).toFixed(2) + " kWh";
    note((t.getMonth() + 1) + "/" + t.getDate() + " · " + clock(t) + " to " + clock(new Date(x.b)), [
      x.mi + " mi in " + x.mins + " min, " + x.mph + " mph average", x.wh ? (x.mi / (x.wh / 1000)).toFixed(1) + " mi/kWh" : "",
      "", "Electricity used: " + kwh(x.wh), "Driving: " + kwh(x.drive), "Climate: " + kwh(x.climate), "Accessories: " + kwh(x.acc), x.care ? "Battery care: " + kwh(x.care) : "",
      x.regen !== null ? "Won back braking: " + kwh(x.regen) : ""].filter((v, i) => v || i === 2).join("\n"));
  };
  const tripsTab = () => {
    homeBtn();
    const list = readTrips().filter((x) => tripRange && x.a >= tripRange.from && x.a < tripRange.to).reverse();
    const t = tripTotals(list, 0, 8.64e15), kwh = (v) => (v / 1000).toFixed(1) + " kWh", mi = (v) => (v < 100 ? Math.round(v * 10) / 10 : Math.round(v)) + " mi";
    section(tripRange ? tripRange.label : "Trips", t.n + (t.n === 1 ? " trip" : " trips") + ". Tap one for its energy.");
    if (!t.n) return;
    const mins = list.reduce((a, x) => a + x.mins, 0);
    kv("Distance", mi(t.mi));
    kv("Time driving", hm(mins));
    kv("Average trip", mi(t.mi / t.n) + " · " + Math.round(mins / t.n) + " min");
    if (t.wh) {
      const part = (v) => kwh(v) + " · " + Math.round(v / t.wh * 100) + "%";
      kv("Efficiency", (t.mi / (t.wh / 1000)).toFixed(1) + " mi/kWh");
      kv("Electricity used", kwh(t.wh));
      kv("Driving", part(t.drive));
      kv("Climate", part(t.climate));
      kv("Accessories", part(t.acc));
      if (t.care) kv("Battery care", part(t.care));
      if (t.regen) kv("Won back braking", kwh(t.regen), col(P.green));
      const price = getSet().price;
      if (price && t.mi) kv("Cost at home", "$" + (price * CHARGE_LOSS * t.wh / 1000).toFixed(2) + " · " + (price * CHARGE_LOSS * t.wh / 1000 / t.mi * 100).toFixed(1) + "¢ a mile");
    }
    const key = (x) => new Date(x.a).toDateString();
    let day = "";
    list.forEach((x) => {
      if (key(x) !== day) { day = key(x); const d0 = tripTotals(list.filter((y) => key(y) === day), 0, 8.64e15); const dt = new Date(x.a); section(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][dt.getDay()] + " " + (dt.getMonth() + 1) + "/" + dt.getDate(), tripShort(d0) + tripCount(d0)); }
      kv(clock(new Date(x.a)) + " · " + x.mins + " min ›", mi(x.mi) + (x.wh ? " · " + (x.mi / (x.wh / 1000)).toFixed(1) + " mi/kWh" : ""), null, () => tripDetail(x));
    });
  };
  const drivingRows = () => {
    const list = readTrips(), now = new Date(), day = (y, m, dd) => new Date(y, m, dd).getTime(), far = 8.64e15;
    const week = day(now.getFullYear(), now.getMonth(), now.getDate() - 6), month = day(now.getFullYear(), now.getMonth(), 1), last = day(now.getFullYear(), now.getMonth() - 1, 1);
    const thisMonth = tripTotals(list, month, far);
    foldSection("Driving", list.length ? "This month: " + tripLine(thisMonth) : "Import your trips from Kia's website");
    if (list.length) {
      [["7 days", week, far], ["This month", month, far], ["Last month", last, month]].forEach(([label, from, to]) => { const t = tripTotals(list, from, to); kv(label + tripCount(t) + (t.n ? " ›" : ""), tripShort(t), null, t.n ? () => { tripRange = { label: label, from: from, to: to }; tab = "trips"; build(); } : undefined); });
      const e = tripTotals(list, month, far).n ? thisMonth : tripTotals(list, last, month);
      if (e.wh) {
        const pct = (v) => Math.round(v / e.wh * 100) + "%";
        kv(thisMonth.n ? "Energy this month" : "Energy last month", (e.wh / 1000).toFixed(1) + " kWh");
        kv("Driving · climate · other", pct(e.drive) + " · " + pct(e.climate) + " · " + pct(e.acc + e.care));
        if (e.regen) kv("Regenerated", (e.regen / 1000).toFixed(1) + " kWh", col(P.green));
      }
      list.slice(-5).reverse().forEach((x) => { const t = new Date(x.a); kv((t.getMonth() + 1) + "/" + t.getDate() + " " + clock(t) + " · " + x.mins + " min", x.mi + " mi" + (x.wh ? " · " + (x.mi / (x.wh / 1000)).toFixed(1) + " mi/kWh" : "")); });
    }
    setting("Get trips", "Opens Kia's website; scroll to the last trip, then X", col(P.cyan), getTrips);
    setting("Import trips", "Paste what you copied from My Trips", null, async () => {
      if (!(await confirm("Import trips?", "Reads what you last copied. Use text from owners.kia.com, My Trips.", "Import", false))) return;
      const msg = importTrips(Pasteboard.paste());
      setStatus(msg.charAt(0) === "✓" ? msg : "✕ " + msg);
    });
    setting("How to get your trips", "From Kia's website; the app doesn't read or save that login", null, () => note("Import trips", "Get trips is the easy way: sign in on Kia's page, open My Trips, choose your dates, scroll to the last trip and tap X.\n\nOr by hand: in Safari, open My Trips on owners.kia.com, select the list, tap Copy, then tap Import trips here.\n\nSaved the page as a PDF instead? A shortcut with Get Text from Input, then Scriptable's Run Script (Niro Direct) with that text as the parameter, imports it.\n\nImporting a trip twice doesn't add it twice. Kia's distances look rounded to whole kilometres, so short trips are rough. Trips stay on this iPhone."));
    if (list.length) setting("Clear trips", "Deletes the imported trips from this iPhone", col(P.red), async () => {
      if (!(await confirm("Clear trips?", "This cannot be undone.", "Clear", true))) return;
      try { const fm = FileManager.local(); fm.remove(tripLogPath(fm)); } catch (e) {}
      setStatus("✓ Trips cleared");
    });
    if (endFold()) line();
  };
  const openChargePage = (name) => { tab = name; build(); };
  const chargeTab = () => {
    homeBtn();
    const on = d.charging === "on", current = activeCharge(readCharges(), d);
    if (on) {
      const fast = fastNow(d) || current && current.fast, target = limitNow(d);
      kv(fast ? "Fast charging" : "AC charging", target !== null ? "Target " + target + "%" : "Target not reported");
      if (current) {
        const cost = sessionCost(current, getSet().price);
        const home = !current.fast && current.brand === "home" && current.brandSource === "home-gps";
        const hint = current.pricing ? "Entered session rate. Tap for details." : home ? "Home electricity rate · matched Home GPS · 12% loss allowance" : "From Kia's latest reading. Tap for details.";
        btn(validChargeAmount(current.paid) ? "Receipt total: " + money(cost) : cost === null ? (home ? "Set home electricity price" : "Enter charging price") : "Estimated cost so far: " + money(cost), hint, col(P.cyan),
          () => home && cost === null ? openChargePage("chargeprices") : openCharge(current));
        kv("Estimated energy added", current.kwh.toFixed(1) + " kWh");
        const power = num(d.power);
        kv("Reported charging power", power !== null && power >= 0.5 && Number.isFinite(power) ? power.toFixed(1) + " kW" : "Not reported");
        const goal = fastGoalCost(current, d);
        if (goal !== null) kv("Estimate at charge limit", money(goal));
      } else setting("Session not recorded yet", "Refresh to record this charge and enter its price", null, refresh);
      act("bolt", P.cyan, true, COMMANDS.chargeStop.label, chargeText(d), () => doCmd("chargeStop"));
      if (current) setting("Session details & rate", "Charger, graphs and final receipt", null, () => openCharge(current));
      setting("Charge limits", "AC " + (num(d.limit) !== null ? d.limit + "%" : "?") + " · DC " + (num(d.limitDc) !== null ? d.limitDc + "%" : "?") + (pendLim && (pendLim.ac !== num(d.limit) || pendLim.dc !== num(d.limitDc)) ? " · unsaved changes" : ""), null, () => openChargePage("chargelimits"));
    } else {
      chargeLimitsRows();
      if (d.plug === "on") act("bolt", P.cyan, false, COMMANDS.chargeStart.label, chargeText(d), () => doCmd("chargeStart"));
      else kv("Charging", "Plug in to charge");
      const l1 = level1Mins(d);
      if (l1 !== null) kv("Level 1 to " + (num(d.limit) !== null ? num(d.limit) : 100) + "%", "about " + (l1 >= 600 ? Math.round(l1 / 60) + " h" : hm(Math.max(5, Math.round(l1 / 5) * 5))));
    }
    btn("Find a charger", "Open Google Maps or PlugShare", col(P.cyan), findCharger);
    section("Recent sessions");
    const all = readCharges().list, recent = chargeHistoryList(all, "newest", "all").filter((c) => !current || chargeKey(c) !== chargeKey(current)).slice(0, 2);
    if (!recent.length) kv("History", "No completed sessions recorded");
    recent.forEach(chargeRecordRow);
    if (all.length) btn("View all sessions", all.length + " recorded. Sort or filter by charger brand.", null, () => openChargePage("charges"));
    setting("Batteries and efficiency", "Battery logs, graphs and estimates", null, () => openChargePage("batteryeff"));
    setting("Charging settings", "Home GPS · prices · low-rate hours", null, () => openChargePage("chargesettings"));
  };
  // The original controls, fonts, colors, notched bars and save action are reused.
  const chargeLimitsRows = () => {
    section("Charge limits");
    const LSTEPS = [50, 60, 70, 80, 90, 100];
    const curAC = num(d.limit), curDC = num(d.limitDc);
    if (pendLim === null) pendLim = { ac: curAC !== null ? curAC : 80, dc: curDC !== null ? curDC : 100 };
    // Moves to the next 10% step, even if the car reports a value in between.
    const limRow = (label, key, cur, sub) => {
      const val = pendLim[key], changed = val !== cur;
      stepper(label, val, "%", 1, LSTEPS[0], LSTEPS[LSTEPS.length - 1], (v) => {
        pendLim[key] = v > val ? LSTEPS.find((x) => x > val) : LSTEPS.slice().reverse().find((x) => x < val);
        build();
      }, changed ? "Not saved yet. The car has " + (cur !== null ? cur + "%" : "no limit reported") : sub, true);
      // Solid bar from 0 to 100%, a notch every 10%, amber until saved.
      const BW = 720, BH = 26, dcx = new DrawContext();
      dcx.size = new Size(BW, BH); dcx.opaque = false; dcx.respectScreenScale = false;
      const trk = new Path(); trk.addRoundedRect(new Rect(0, 0, BW, BH), 8, 8);
      dcx.addPath(trk); dcx.setFillColor(new Color(FGH, 0.14)); dcx.fillPath();
      const fillW = BW * Math.max(0, Math.min(100, val)) / 100;
      const fp = new Path(); fp.addRoundedRect(new Rect(0, 0, fillW, BH), 8, 8);
      dcx.addPath(fp); dcx.setFillColor(col(val !== cur ? P.amber : P.cyan)); dcx.fillPath();
      for (let k = 1; k < 10; k++) {
        const x = Math.round(BW * k / 10), np = new Path();
        np.move(new Point(x, 0)); np.addLine(new Point(x, BH));
        dcx.addPath(np); dcx.setLineWidth(4); dcx.setStrokeColor(col(TBG)); dcx.strokePath();
      }
      const br = new UITableRow(); br.height = 34; // with less room some iPhones shrink the bar
      const bi = br.addImage(dcx.getImage()); bi.widthWeight = 100; bi.centerAligned();
      add(br);
    };
    limRow("Home charger (AC)", "ac", curAC, "Level 1 and 2 charging");
    limRow("Fast charger (DC)", "dc", curDC, "Public DC fast charging");
    if (pendLim.ac !== curAC || pendLim.dc !== curDC) {
      btn("Save limits: AC " + pendLim.ac + "% · DC " + pendLim.dc + "%", "Sends the new limits to the car", col(P.cyan), async () => {
        const ac = pendLim.ac, dc = pendLim.dc;
        await runKia("Saving charge limits", "Charge limits", (cb) => kiaAction("evc/sts", "POST", { targetSOClist: [{ plugType: 0, targetSOClevel: dc }, { plugType: 1, targetSOClevel: ac }] }, cb), () => num(d.limit) === ac && num(d.limitDc) === dc);
        pendLim = null;
      });
    }
  };
  const chargingSettingsTab = () => {
    const s = getSet(), h = s.homeCharger;
    setting("Home charger location", h ? (h.enabled === false ? "Off" : "On") + " · " + (h.radius || 100) + " m radius · home rates for matching AC sessions" : "Save a location to label and price Home AC sessions", null, homeChargerSettings);
    setting("Electricity plan & prices", s.plan ? s.plan.n : s.price > 0 ? centsText(s.price) + " per kWh at home" : "Set your home electricity rate", null, () => openChargePage("chargeprices"));
    setting("Low-rate hours", s.lowOn ? minClock(s.lowFrom) + " to " + minClock(s.lowTo) : "Off", null, () => openChargePage("chargelow"));
  };
  const chargingPricesTab = () => {
    const s = getSet();
    setting(s.plan ? "Plan: " + s.plan.n : "Find my plan", s.plan ? s.plan.u + ". Prices from " + s.plan.d + ". Tap to change" : "Choose a power company or enter your rates below", null, findPlan);
    priceRow("price", s.lowOn ? "Regular price" : "Electricity price", "For Home AC sessions. Adds 12% for charging losses.");
    if (s.lowOn) priceRow("lowPrice", "Low-rate price", "Used during your configured low-rate hours");
    setting("Low-rate hours", s.lowOn ? minClock(s.lowFrom) + " to " + minClock(s.lowTo) : "Off", null, () => openChargePage("chargelow"));
  };
  // Time to reach the home limit, and whether that fits in one low-rate period.
  const lowRate = (openFirst) => {
    const s = getSet(), hrs = minClock(s.lowFrom) + " to " + minClock(s.lowTo), now = inLow(new Date(), s);
    const put = (o, msg) => { const x = getSet(); Object.assign(x, o); putSet(x); setStatus(msg); };
    foldSection("Low-rate hours", !s.lowOn ? "For plans with cheaper hours. Off." : hrs + (now ? " · low rate now" : ""), s.lowOn && now ? col(P.green) : null, openFirst);
    setting("Low-rate hours: " + (s.lowOn ? "On" : "Off"), "Warns before charging at the regular rate, and prices your charging history", s.lowOn ? col(P.green) : null, () => put({ lowOn: !s.lowOn }, "✓ Low-rate hours: " + (s.lowOn ? "off" : "on")));
    setting(s.plan ? "Plan: " + s.plan.n : "Find my plan", s.plan ? s.plan.u + ". Prices from " + s.plan.d + ". Tap to change" : "Fills in the hours and prices for many US power companies", null, findPlan);
    if (s.lowOn) {
      const pick = async (k, title) => {
        const i = await choose(title, "", Array.from({ length: 24 }, (x, h) => minClock(h * 60)));
        if (i < 0) return;
        if (i * 60 === s[k === "lowFrom" ? "lowTo" : "lowFrom"]) { await note("Not saved", "The start and end cannot be the same."); return; }
        put({ [k]: i * 60, plan: null }, "✓ " + title + ": " + minClock(i * 60));
      };
      setting("Starts: " + minClock(s.lowFrom), "Tap to change", null, () => pick("lowFrom", "Low rate starts"));
      setting("Ends: " + minClock(s.lowTo), "Tap to change", null, () => pick("lowTo", "Low rate ends"));
      priceRow("lowPrice", "Low-rate price", "Include fuel and other charges per kWh if your bill lists them");
      const soc = num(d.soc), lim = num(d.limit);
      if (soc !== null && lim !== null && soc < lim) {
        const mins = (lim - soc) / 100 * packKwh() / homeKw(s) * 60, fits = mins <= lowMinutes(s);
        kv("Charge to " + lim + "%", "About " + (mins < 60 ? Math.ceil(mins / 5) * 5 + " min" : Math.round(mins / 30) / 2 + " hours") + (fits ? ", fits" : ", too long"), fits ? null : col(P.amber));
      }
      setting("Make the car wait", "How to charge only in these hours", null, () => note("Make the car wait", "This app cannot hold off charging by itself. Set the same hours in the car, so it waits after you plug in.\n\nOn the car's screen, open EV, then the scheduled charging settings. Set the off-peak hours to " + hrs + ". Menu names vary by model year.\n\nChoosing off-peak only keeps charging inside these hours, but the car may not reach its limit. Prioritizing off-peak can also charge outside them."));
    }
    endFold();
  };
  // The plan list is a small file in the GitHub repository. The search happens on this iPhone.
  const findPlan = async () => {
    const a = new Alert();
    a.title = "Find my plan"; a.message = "Type part of your power company's name, as on your bill. Leave it empty to see them all.";
    a.addTextField("Power company", ""); a.addAction("Search"); a.addCancelAction("Cancel");
    if ((await a.presentAlert()) !== 0) return;
    const q = a.textFieldValue(0).toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
    let list;
    setStatus("⏳ Getting the plan list…");
    try { list = JSON.parse(await updateGet("rates.json")).list; if (!Array.isArray(list)) throw new Error("no list"); }
    catch (e) { setStatus(""); await note("Could not get the plan list", "Check your connection and try again, or enter your hours and prices by hand."); return; }
    setStatus("");
    const hit = list.filter((x) => q.split(/\s+/).every((w) => x.u.toLowerCase().replace(/[^a-z0-9 ]/g, "").indexOf(w) >= 0));
    if (!hit.length) { await note("Not in the list", "The list only has companies with a recent plan that has cheaper hours. You can enter your hours and prices by hand from your bill."); return; }
    const i = hit.length === 1 ? 0 : await choose("Power company", "", hit.map((x) => x.u));
    if (i < 0) return;
    const c = hit[i], j = await choose(c.u, "Choose the plan named on your bill", c.p.map((x) => x.n));
    if (j < 0) return;
    const x = c.p[j], pl = { u: c.u, n: x.n, d: monthName(x.d), v: x.v, m: x.m }, r = planRates({ plan: pl }, new Date());
    const extra = [
      x.v.length > 1 ? "The hours or prices change by season, and the app follows that." : "",
      x.we ? "Weekends have different hours, which the app does not follow." : "",
      x.hi > x.v[Number(x.m[new Date().getMonth()])][3] + 0.5 ? "Some hours cost up to " + x.hi + "¢ at peak. The app does not count that." : "",
      x.t ? "The price goes up when you use more. This is the lowest step." : ""
    ].filter(Boolean).join(" ");
    if (!(await confirm("Use this plan?", x.n + "\n\nLow rate: " + minClock(r.lowFrom) + " to " + minClock(r.lowTo) + ", " + centsText(r.lowPrice) + "\nRegular: " + centsText(r.price) + "\n\nThese prices are from " + pl.d + " and may leave out taxes or fees, so compare them with your bill." + (extra ? "\n\n" + extra : ""), "Use this plan", false))) return;
    const o = getSet(); o.plan = pl; o.lowOn = true; putSet(o); setStatus("✓ Plan saved");
  };
  const monthName = (ym) => ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][Number(ym.slice(5)) - 1] + " " + ym.slice(0, 4);
  const priceRow = (key, label, sub) => {
    const cur = num(getSet()[key]) || 0;
    setting(label + ": " + (cur > 0 ? centsText(cur) + " per kWh" : "not set"), sub, null, async () => {
      const r = await askText(label, "Cents per kWh, from your power bill. For example 14", [{ ph: "14", val: cur > 0 ? Math.round(cur * 10000) / 100 : "" }]);
      if (!r) return;
      const n = parseFloat(r[0].replace(",", ".")), s = getSet();
      if (r[0] !== "" && !(n >= 1 && n <= 200)) { await note("Not saved", "Enter cents per kWh, such as 14 or 5.7."); return; }
      s[key] = r[0] === "" ? 0 : n / 100; s.plan = null; putSet(s); setStatus("✓ " + label + " saved");
    });
  };
  const centsText = (n) => String(Math.round(n * 10000) / 100) + "¢";
  let useDays = 7;
  const batteryUse = (openFirst) => {
    const e = eff(), pack = packKwh();
    foldSection("Batteries and efficiency", e ? "About " + e.eff.toFixed(1) + " mi/kWh over the last " + Math.round(e.miles) + " miles" : "Efficiency shows after about 30 miles of driving", e && e.eff > carInfo().leaf ? col(P.green) : null, openFirst);
    if (!folded) {
      const list = readBattery(), now = Date.now(), from = now - useDays * 86400000, u = battUse(list, pack, from, Infinity);
      const t = tripTotals(readTrips(), from, 8.64e15);
      if (t.wh) {
        const kwh = (v) => (v / 1000).toFixed(1) + " kWh", part = (v) => kwh(v) + " · " + Math.round(v / t.wh * 100) + "%";
        kv("Where it went · " + t.n + (t.n === 1 ? " trip" : " trips"), kwh(t.wh));
        kv("Driving", part(t.drive));
        kv("Climate", part(t.climate));
        kv("Accessories", part(t.acc));
        if (t.care) kv("Battery care", part(t.care));
        if (t.regen) kv("Won back braking", kwh(t.regen), col(P.green));
        const price = getSet().price;
        if (price && t.mi) kv("Cost per mile at home", (price * CHARGE_LOSS * t.wh / 1000 / t.mi * 100).toFixed(1) + "¢");
      }
      const chart = (title, k, value, color) => {
        const pts = list.filter((r) => r[0] >= from && r[k] !== null).map((r) => [r[0], r[k]]), lo = Math.min.apply(null, pts.map((q) => q[1]));
        kv(title, value !== null ? Math.round(value) + "% now" + (pts.length > 1 ? " · low " + Math.round(lo) + "%" : "") : "?");
        if (pts.length < 2) { kv("", "Needs more readings"); return; }
        const r = new UITableRow(); r.height = 122;
        const im = r.addImage(percentChart(pts, from, now, color)); im.widthWeight = 100; im.centerAligned(); add(r);
      };
      chart("Main battery", 1, num(d.soc), P.cyan);
      chart("12V battery", 2, num(d.v12), P.cyan);
      kv("Driven", Math.round(u.miles) + " mi · about " + Math.max(0, u.kwh).toFixed(1) + " kWh");
      setting("Showing: last " + useDays + " days", "Tap for " + (useDays === 7 ? 30 : 7) + " days", null, () => { useDays = useDays === 7 ? 30 : 7; build(); });
      setting("Save as a text file", list.length + (list.length === 1 ? " reading" : " readings") + ". You choose where it goes.", null, async () => {
        if (!list.length) { await note("Nothing to save yet", "The log starts with the next reading from Kia."); return; }
        try { const r = await DocumentPicker.exportString(batteryText(list, pack, new Date()), "Niro battery log.txt"); setStatus(r && r.length ? "✓ Battery log saved" : ""); }
        catch (err) { setStatus("The battery log was not saved."); }
      });
      setting("How this works", "What the numbers mean", null, () => note("Batteries and efficiency", "Each time the app or a widget gets a new reading from Kia, it notes both battery levels, the odometer and the range. Readings only come when the car reports to Kia, so there can be gaps.\n\nEfficiency is miles driven divided by battery used, over about the last 100 miles. It assumes a " + pack + " kWh battery and includes climate and energy lost while parked, so it can be lower than the car's own number. Stretches where the car may have charged are left out.\n\nHome shows a leaf above " + carInfo().leaf + " mi/kWh. The 12V number is a charge level, not volts. Nothing leaves this iPhone unless you save the file."));
      if (list.length) setting("Clear battery log", "Deletes these readings from this iPhone", col(P.red), async () => {
        if (!(await confirm("Clear the battery log?", "This cannot be undone.", "Clear", true))) return;
        writeBattery([]); effKey = ""; setStatus("✓ Battery log cleared");
      });
    }
    lined = !endFold();
  };
  let selectedCharge = null, chargeSort = "newest", chargeFilter = "all", sessionFrom = "charge";
  const openCharge = (c) => { sessionFrom = typeof tab === "string" && tab === "charges" ? "charges" : "charge"; selectedCharge = chargeKey(c); tab = "session"; build(); };
  const updateCharge = (key, changes) => {
    const log = readCharges(), c = log.list.find((x) => chargeKey(x) === key);
    if (!c) { setStatus("This session is no longer in the history."); return false; }
    Object.keys(changes).forEach((k) => { if (changes[k] === undefined) delete c[k]; else c[k] = changes[k]; });
    writeCharges(log); setStatus("✓ Session saved"); return true;
  };
  const editChargePrice = guard(async (c) => {
    const car = SLOT, key = chargeKey(c), old = c.pricing || {};
    const unit = await choose("Charging rate", "You can enter this after charging. It applies only to this session and keeps any receipt total you entered.", ["Dollars per kWh", "Dollars per minute", "Remove the session rate"]);
    if (unit < 0 || car !== SLOT) return;
    if (unit === 2) { updateCharge(key, { pricing: undefined }); return; }
    const u = unit === 0 ? "kwh" : "minute";
    const r = await askText("Charging rate", "Enter dollars, for example 0.48. Zero means free. The optional fee is charged once. With a final total, its difference from the rate subtotal is listed as Taxes and other fees (estimated). Losses and unobserved charging can also affect this difference.", [
      { ph: u === "kwh" ? "Dollars per kWh" : "Dollars per minute", val: old.unit === u ? old.rate : "" },
      { ph: "Session fee in dollars (optional)", val: old.fee || "" },
      { ph: u === "kwh" ? "Billed kWh from receipt (optional)" : "Billed minutes from receipt (optional)", val: old.unit === u && validChargeAmount(old.quantity) ? old.quantity : "" }
    ]);
    if (!r || car !== SLOT) return;
    const rate = chargeAmount(r[0]), fee = r[1] === "" ? 0 : chargeAmount(r[1]);
    const quantity = !r[2] ? undefined : chargeAmount(r[2]);
    if (rate === null || fee === null || quantity === null) { await note("Price not saved", "Use a number from 0 to 100000, with up to four decimal places. Leave out dollar signs."); return; }
    updateCharge(key, { pricing: { unit: u, rate: rate, fee: fee, quantity: quantity } });
  });
  const editChargeReceipt = guard(async (c) => {
    const car = SLOT, key = chargeKey(c);
    const r = await askText("Final receipt total", "Enter the actual total in dollars, including fees and taxes. This replaces the estimate for this session. Leave empty to use the estimate again.", [{ ph: "Total dollars", val: validChargeAmount(c.paid) ? c.paid : "" }]);
    if (!r || car !== SLOT) return;
    const paid = r[0] === "" ? undefined : chargeAmount(r[0]);
    if (paid === null) { await note("Total not saved", "Use a number from 0 to 100000, with up to four decimal places."); return; }
    updateCharge(key, { paid: paid });
  });
  const editChargeBrand = guard(async (c) => {
    const car = SLOT, key = chargeKey(c);
    const i = await choose("Charger brand", "Ten common networks listed on PlugShare, plus Home and Other. Choose the brand yourself; this does not identify the station automatically.", ["Home"].concat(CHARGE_BRANDS.map((x) => x[1]), ["Other", "Unspecified"]));
    if (i < 0 || car !== SLOT) return;
    let brand = i === 0 ? "home" : i <= CHARGE_BRANDS.length ? CHARGE_BRANDS[i - 1][0] : i === CHARGE_BRANDS.length + 1 ? "other" : undefined;
    let name;
    if (brand === "other") {
      const r = await askText("Other charger", "Optional: enter a brand or site name.", [{ ph: "Charger name", val: c.chargerName || "" }]);
      if (!r || car !== SLOT) return;
      name = r[0].slice(0, 48);
    }
    updateCharge(key, { brand: brand, chargerName: name, brandSource: "manual" });
  });
  const chargeSessionTab = () => {
    const c = readCharges().list.find((x) => chargeKey(x) === selectedCharge);
    if (!c) { section("Session unavailable", "It may have been cleared or belong to another car."); return; }
    const cost = sessionCost(c, getSet().price), span = Math.max(0, c.t1 - c.t0) / 60000;
    const stamp = (t) => new Date(t).toLocaleDateString() + " " + clock(new Date(t));
    section("Charging session", c.observed ? "Times and energy are based on readings received from Kia." : "Earlier record: its time window may include time before or after charging.");
    kv("Charging type", c.fast ? "DC fast charging" : "AC / inferred charging");
    btn("Charger: " + chargeBrand(c), c.brandSource === "home-gps" ? "Matched saved Home location. Tap to change." : "Tap to select Home, a network or Other", col(P.cyan), () => editChargeBrand(c));
    kv("First observation", stamp(c.t0));
    kv("Latest observation", stamp(c.t1));
    kv("Observed window", Math.round(span) + " min" + (c.open ? " · ongoing at last report" : ""));
    kv("Battery", Math.round(c.from) + "% → " + Math.round(c.to) + "%");
    kv("Estimated energy added", c.kwh.toFixed(1) + " kWh");
    if (c.pack) kv("Battery size used", c.pack + " kWh");
    if (c.odo !== null && c.odo !== undefined) kv("Odometer", Math.round(c.odo).toLocaleString() + " mi");
    section("Cost", "Rates and the final total can be entered after charging.");
    kv(validChargeAmount(c.paid) ? "Receipt total" : "Estimated cost", cost === null ? "Price not set" : money(cost));
    const p = c.pricing, breakdown = sessionBreakdown(c, getSet().price);
    if (p) kv("Entered rate", "$" + p.rate + (p.unit === "minute" ? " / min" : " / kWh"));
    const billed = p && validChargeAmount(p.quantity);
    if (billed) kv(p.unit === "minute" ? "Billed time" : "Billed energy", p.quantity + (p.unit === "minute" ? " min" : " kWh"));
    if (breakdown.subtotal !== null) kv(billed ? "Charging subtotal" : "Estimated charging subtotal", money(breakdown.subtotal));
    if (breakdown.difference !== null) {
      if (breakdown.difference < 0) kv("Discount / adjustment", "−" + money(-breakdown.difference));
      else kv("Taxes and other fees", money(breakdown.difference));
      setting("About this difference", "Calculated from the final total and charging subtotal", null, () => note("Taxes and other fees", "This is the final total minus the rate-based charging subtotal. It includes any one-time fee, so that fee is not added again. It is a calculated difference, not an itemized tax calculation. Enter the billed kWh or minutes from your receipt for a more accurate subtotal. Otherwise charger losses and missing readings can affect it too. A lower final total is shown as a discount or adjustment."));
    } else if (p && p.fee) kv("Entered session fee", money(p.fee));
    btn(p ? "Edit charging rate" : "Add charging rate", "Per kWh or minute, before or after charging", col(P.cyan), () => editChargePrice(c));
    if (!p && !c.fast && (!c.brand || c.brand === "home")) {
      kv("Home pricing", validChargeAmount(c.homeRate) ? "Saved with this session" : "Uses current home settings");
      kv("Charging losses", "12% allowance");
    }
    btn(validChargeAmount(c.paid) ? "Edit receipt total" : "Enter final receipt total", "Saves what you actually paid, including fees", null, () => editChargeReceipt(c));
    setting("Charging graphs", "Battery, calculated energy and reported power", null, () => { tab = "chargegraphs"; build(); });
    setting("About these estimates", "What the car cannot tell us", null, () => note("Charging estimates", "Energy comes from battery-percentage changes and the battery size, not the charger's meter. Charging losses and battery heating can make billed energy higher. Times are the first and latest observations, not exact plug-in or billing times. A gap between readings can hide a stop or a drive. Per-minute estimates can include parked time. Idle fees, taxes and tiered tariffs are not calculated. Enter the receipt total for the final cost.\n\nEarlier records may combine separate charges at the same odometer reading. New records separate stops that the app observes. Nothing in this history leaves this iPhone."));
  };
  const chargeGraphsTab = () => {
    const c = readCharges().list.find((x) => chargeKey(x) === selectedCharge);
    if (!c) { section("Session unavailable", "It may have been cleared or belong to another car."); return; }
    const series = sessionSeries(c, readBattery());
    const graph = (label, points, unit, color, calculated) => {
      if (!points.length) { kv(label, "Not available"); return; }
      kv(label, calculated ? "Calculated" : "Reported by Kia");
      const r = new UITableRow(); r.height = 145;
      const image = r.addImage(sessionChart(points, c, unit, color, calculated)); image.widthWeight = 100; image.centerAligned(); add(r);
    };
    graph("Battery level", series.soc, "%", P.cyan, false);
    graph("Energy added", series.energy, "kWh", P.green, true);
    graph("Reported charging power", series.power, "kW", P.green, false);
    setting("How to read these graphs", "", col(P.cyan), () => note("How to read these graphs", "Large filled dots: readings reported by Kia.\n\nSolid lines: connect reported readings.\n\nHollow dots and dotted lines: calculated estimates. Energy is estimated from battery-percentage change and the battery size saved with the session; it is not the charger's billed energy.\n\nGaps: no data available. Readings more than 20 minutes apart are not joined.\n\nReported readings are not independently verified against the charger. Lines do not confirm every moment between readings. Power is shown only when Kia reports it."));
  };
  const chargeRecordRow = (c) => {
    const t = new Date(c.t1), cost = sessionCost(c, getSet().price);
    btn((t.getMonth() + 1) + "/" + t.getDate() + " · " + chargeBrand(c) + " ›", Math.round(c.from) + " to " + Math.round(c.to) + "% · " + c.kwh.toFixed(1) + " kWh" + (c.fast ? " · fast" : "") + (cost !== null ? " · " + money(cost) : ""), null, () => openCharge(c), true);
  };
  const allChargesTab = () => {
    const all = readCharges().list, list = chargeHistoryList(all, chargeSort, chargeFilter);
    section("All charging sessions", list.length + " of " + all.length + " sessions. Tap one for details.");
    kv("This month", monthText(all, 0, getSet().price, new Date()));
    kv("Last month", monthText(all, 1, getSet().price, new Date()));
    setting("Sort: " + (chargeSort === "brand" ? "Charger brand (A–Z)" : chargeSort === "oldest" ? "Oldest first" : "Newest first"), "Tap to change", col(P.cyan), guard(async () => {
      const i = await choose("Sort charging history", "Within a brand, newest sessions appear first.", ["Newest first", "Oldest first", "Charger brand (A–Z)"]);
      if (i >= 0) { chargeSort = ["newest", "oldest", "brand"][i]; build(); }
    }));
    const filters = [["all", "All chargers"], ["home", "Home"]].concat(CHARGE_BRANDS, [["other", "Other"], ["unspecified", "Unspecified"]]);
    setting("Show: " + (filters.find((x) => x[0] === chargeFilter) || filters[0])[1], "Filter by Home or charging network", null, guard(async () => {
      const i = await choose("Show charging sessions", "Older records stay Unspecified until you label them.", filters.map((x) => x[1]));
      if (i >= 0) { chargeFilter = filters[i][0]; build(); }
    }));
    if (!list.length) kv("History", all.length ? "No matching sessions" : "None recorded");
    list.forEach(chargeRecordRow);
    chargeHistoryTools();
  };
  const homeChargerSettings = guard(async () => {
    const car = SLOT, home = getSet().homeCharger;
    const options = ["Use car's reported location", "Use my phone's current location"];
    if (home) options.push(home.enabled === false ? "Enable automatic Home labels" : "Disable automatic Home labels", "Change matching radius", "Remove saved Home location");
    const i = await choose("Home charger location", "Park at your home charger before saving. Car locations must be less than 10 minutes old; phone GPS accuracy must be within 50 metres. New AC sessions near this point can default to Home. The saved location stays on this iPhone and is shared by your cars.", options);
    if (i < 0 || car !== SLOT) return;
    const save = (value, message) => { const s = getSet(); if (value) s.homeCharger = value; else delete s.homeCharger; putSet(s); setStatus(message); };
    if (i === 2 && home) { save(Object.assign({}, home, { enabled: home.enabled === false }), "✓ Automatic Home labels " + (home.enabled === false ? "enabled" : "disabled")); return; }
    if (i === 3 && home) {
      const radii = [50, 100, 150, 250], j = await choose("Home matching radius", "Choose a smaller radius if public chargers are close to home. GPS can drift indoors.", radii.map((r) => r + " metres"));
      if (j >= 0 && car === SLOT) save(Object.assign({}, home, { radius: radii[j] }), "✓ Home radius: " + radii[j] + " m");
      return;
    }
    if (i === 4 && home) {
      if ((await confirm("Remove Home location?", "Future sessions will not be labeled Home automatically. Existing session labels stay.", "Remove", true)) && car === SLOT) save(null, "✓ Saved Home location removed");
      return;
    }
    let spot;
    if (i === 0) {
      if (!recentChargeLocation(d, Date.now())) { await note("Recent car location needed", "Kia's car location must be less than 10 minutes old. Refresh from the car while parked at home, or use your phone's location."); return; }
      spot = { lat: Number(d.lat), lon: Number(d.lon) };
    } else {
      try {
        const p = await Location.current();
        if (!validChargeLocation(p.latitude, p.longitude) || !Number.isFinite(p.horizontalAccuracy) || p.horizontalAccuracy < 0 || p.horizontalAccuracy > 50) {
          await note("GPS accuracy is low", "Try again near the home charger, or use a recent car location. The phone must report accuracy within 50 metres."); return;
        }
        spot = { lat: p.latitude, lon: p.longitude };
      } catch (e) { await note("Location unavailable", "Allow Scriptable to use your location, or save the car's recent location instead."); return; }
    }
    if (car === SLOT) save({ lat: spot.lat, lon: spot.lon, radius: home && home.radius || 100, enabled: true }, "✓ Home charger location saved");
  });
  const findCharger = guard(async () => {
    const car = SLOT;
    const service = await choose("Find a charger", "Search opens outside Niro Direct. The location you choose is shared with that service. Check connector compatibility and station availability there.", ["Google Maps", "PlugShare"]);
    if (service < 0 || car !== SLOT) return;
    const spot = hasSpot(), which = await choose("Search near", "Kia's last reported car location may be old.", spot ? ["Car's last reported location", "My phone", "Open the service without a location"] : ["My phone", "Open the service without a location"]);
    if (which < 0 || car !== SLOT) return;
    let lat = null, lon = null;
    if (spot && which === 0) { lat = Number(d.lat); lon = Number(d.lon); }
    else if (which === (spot ? 1 : 0)) {
      try { const here = await Location.current(); lat = here.latitude; lon = here.longitude; }
      catch (e) { await note("Location unavailable", "Allow Scriptable to use your location, or search near the car's last location."); return; }
    }
    if (car === SLOT) Safari.open(chargerSearchUrl(service === 0 ? "google" : "plugshare", lat, lon));
  });
  const chargeHistoryTools = () => {
    const list = readCharges().list;
    setting("How this works", "What it counts and what it can miss", null, () => note("Charging history", "The app records battery changes when it or a widget reads Kia's data. These are estimates, not a meter. Charging between missed readings may be incomplete.\n\nTap a session for details. Fast charges use the price you enter for that session; they never use your home rate. A receipt total replaces its estimate. Monthly costs include priced sessions and flag unpriced ones. Older home records use current settings; new home records save their prices. With low-rate hours on, energy counts as low rate if it could have fit in those hours. Nothing in this history leaves this iPhone."));
    if (list.length) setting("Clear history", "Deletes the recorded charges from this iPhone", col(P.red), async () => {
      if (!(await confirm("Clear charging history?", "This cannot be undone.", "Clear", true))) return;
      writeCharges({ last: readCharges().last, list: [] }); setStatus("✓ Charging history cleared");
    });
  };
  const savePresets = (list, msg) => { const s = getSet(); s.presets = list; putSet(s); setStatus(msg); };
  const newPreset = async () => {
    const r = await askText("New preset", "Saves the current temperatures, run time and accessories. Change those first if you need to.", [{ ph: "Name, such as Winter" }]);
    const name = r ? r[0].slice(0, 24) : "";
    if (!name) return;
    const list = presetList();
    if (list.some((p) => p.name.toLowerCase() === name.toLowerCase())) { await note("Name already used", "Pick another name, or update that preset under Edit presets."); return; }
    const m = await choose(name, "What should it do?", ["Heat", "Cool", "Auto (from the weather)"]);
    if (m < 0) return;
    savePresets(list.concat(makePreset(name, ["heat", "cool", "auto"][m])), "✓ Saved " + name);
  };
  const editPresets = async () => {
    const list = presetList(), i = await choose("Edit presets", "", list.map((p) => p.name));
    if (i < 0) return;
    const p = list[i], what = await choose(p.name, presetText(p), ["Rename", "Update to the current settings", "Delete"]);
    if (what === 0) {
      const r = await askText("Rename", "", [{ ph: "Name", val: p.name }]), name = r ? r[0].slice(0, 24) : "";
      if (!name) return;
      if (list.some((x, k) => k !== i && x.name.toLowerCase() === name.toLowerCase())) { await note("Name already used", "Pick another name."); return; }
      p.name = name; savePresets(list, "✓ Renamed to " + name);
    } else if (what === 1) { list[i] = makePreset(p.name, p.mode); savePresets(list, "✓ Updated " + p.name); }
    else if (what === 2) savePresets(list.filter((x, k) => k !== i), "✓ Deleted " + p.name);
  };
  const presetRows = () => {
    const list = presetList();
    foldSection("Presets", list.length ? "" : "Save a set of climate settings under a name", null, list.length > 0);
    list.forEach((p) => btn(p.name, presetText(p), p.mode === "heat" ? col(P.amber) : p.mode === "cool" ? col(P.cyan) : null,
      () => { climModeSet(p.mode); return doKia("auto", { mode: p.mode, preset: p }, "Start " + p.name, presetText(p) + ". This runs climate from the high-voltage battery.", true); }));
    if (list.length < 8) btn("New preset", "Saves the current settings under a name", null, newPreset, true);
    if (list.length) btn("Edit presets", "Rename, update or delete", null, editPresets, true);
    if (endFold()) line();
  };
  const preTab = () => {
    const climOn = !!d.climate && ["off", "unknown", "unavailable"].indexOf(d.climate) === -1;
    const a = autoView(d.auto);
    homeBtn();
    if (climOn) act(climLook(d).kind, climLook(d).color, !climateStale(d), "Stop climate", climateText(d), () => doCmd("climateOff"));
    if (!climOn || climateStale(d)) {
      if (!climOn) act("heat", P.amber, false, d.climateSaid === false ? "Climate unknown" : "Climate is off", "Choose how to start it below", () => {});
      const a0 = a || {};
      btn("Start heat", "Runs " + RUN() + " minutes", col(P.amber), async () => {
        const t = await askTemp("Start heat", "Confirm the temperature. Runs " + RUN() + " minutes from the high-voltage battery. No defrost or seat heat. Start auto and presets add them." + WAKE, a0.heatTemp || 72);
        if (t !== null) await startClimate(t, "Start heat", true, "heat");
      });
      btn("Start cool", "Runs " + RUN() + " minutes", col(P.cyan), async () => {
        const t = await askTemp("Start cool", "Confirm the temperature. Runs " + RUN() + " minutes from the high-voltage battery. No seat cooling. Start auto and presets add it." + WAKE, a0.coolTemp || 70);
        if (t !== null) await startClimate(t, "Start cool", true, "cool");
      });
      btn("Start auto", "Picks heat or cool from the weather", null, () => { climModeSet("auto"); return doKia("auto", { mode: "auto" }, "Start auto climate", "This runs climate from the high-voltage battery.", true); });
    }
    if (!a) return;
    const num2 = async (k, label, lo, hi, unit) => {
      const r = await askText(label, lo + " to " + hi + (unit || ""), [{ ph: label, val: a[k] }]);
      if (r) { await autoSet(k, r[0]); await refresh(); }
    };
    const save = async (k, label, stored, shown) => {
      d.auto = Object.assign({}, d.auto); d.auto[k] = String(stored);
      setStatus("⏳ Saving " + label + ": " + shown + "…");
      try { await autoSet(k, String(stored)); setStatus("✓ " + label + " set to " + shown); }
      catch (e) { await fail(e); }
    };
    // lo and hi are in °F. base is added to the saved number (the heat threshold is saved as an offset from 59).
    const at = (k, label, lo, hi, base) => {
      const lim = unitRange(lo, hi), b = base || 0;
      stepper(label, toUnit(b + a[k]), tempUnit(), 1, lim[0], lim[1], (v) => save(k, label, fromUnit(v) - b, v + tempUnit()));
    };
    if (!climOn || climateStale(d)) presetRows();
    stepper("Run time", a.run, " min", 1, 1, 30, (v) => save("run", "Run time", v, v + " min"));
    foldSection("Auto settings", "Heat " + tempText(a.heatTemp) + " · Cool " + tempText(a.coolTemp));
    at("heatTemp", "Heat temperature", 62, 82);
    at("coolTemp", "Cool temperature", 62, 82);
    at("edge", "Heat below about (outside)", 49, 69, 59);
    btn("Accessories", accSummary(), null, accessoriesPopup);
    foldSection("Mild weather", a.mild ? "Skips climate from " + tempText(a.mildLo) + " to " + tempText(a.mildHi) : "Skip is off");
    btn("Skip when mild: " + (a.mild ? "On" : "Off"), "Automations and calendar climate don't start the car when it's mild outside. Start auto here always runs.", a.mild ? col(P.green) : null, () => flip("mild", "Skip when mild"));
    if (a.mild) {
      at("mildLo", "Skip from (outside)", 30, Math.min(85, a.mildHi));
      at("mildHi", "Skip up to (outside)", Math.max(30, a.mildLo), 95);
    }
    lined = !endFold();
  };
  // Directions to an event and Find my car. iOS has no default maps app in the US, so the app keeps its own choice.
  const MAP_APPS = [["apple", "Apple Maps"], ["google", "Google Maps"], ["waze", "Waze"], ["abrp", "ABRP"]];
  const mapApp = () => MAP_APPS.find((m) => m[0] === getSet().maps) || MAP_APPS[0];
  // ABRP (A Better Routeplanner) plans charging stops for a trip, so it is only used for directions.
  const spotApp = () => (mapApp()[0] === "abrp" ? MAP_APPS[0] : mapApp());
  const hasSpot = () => d.lat !== null && d.lon !== null && isFinite(Number(d.lat)) && isFinite(Number(d.lon)) && !(Number(d.lat) === 0 && Number(d.lon) === 0);
  const directionsUrl = (address) => {
    const to = encodeURIComponent(oneLine(address)), app = mapApp()[0];
    if (app === "google") return "https://www.google.com/maps/dir/?api=1&destination=" + to + "&travelmode=driving";
    if (app === "waze") return "https://waze.com/ul?q=" + to + "&navigate=yes";
    // This link makes ABRP look the address up and start from the phone. Its "destinations" link needs coordinates, or the plan fails.
    if (app === "abrp") return "https://abetterrouteplanner.com/?navigate=1&mode=d&name=" + to;
    return "http://maps.apple.com/?daddr=" + to + "&dirflg=d";
  };
  const spotUrl = (lat, lon, name) => {
    const at = lat + "," + lon, app = spotApp()[0];
    if (app === "google") return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(at);
    if (app === "waze") return "https://waze.com/ul?ll=" + encodeURIComponent(at);
    return "http://maps.apple.com/?ll=" + at + "&q=" + encodeURIComponent(name);
  };
  // Opens the chosen maps app at the car's last reported spot (from Kia's own data).
  const findCar = async () => {
    const lat = Number(d.lat), lon = Number(d.lon);
    if (!hasSpot()) { await note("No location", "Kia has no position for the car right now. Try Refresh from the car under More."); return; }
    Safari.open(spotUrl(lat, lon, CAR_NAME));
  };
  const lockExtras = () => {
    section("Location");
    btn("Find my car", "Opens " + spotApp()[1] + (d.locAt ? ". Location last updated " + ago(d.locAt) : " at the car's last reported location"), col(P.cyan), findCar);
    section("Doors, hood and trunk");
    const op = d.open || [], doors = op.filter((x) => x !== "Hood" && x !== "Trunk");
    const part = (label, isOpen, text) => kv(label, isOpen ? text : "Closed", isOpen ? col(P.amber) : null);
    part("Doors", doors.length > 0, doors.length > 2 ? doors.length + " open" : doors.join(", ") + " open");
    part("Hood", op.indexOf("Hood") >= 0, "Open");
    part("Trunk", op.indexOf("Trunk") >= 0, "Open");
  };
  const lockTab = () => {
    const locked = d.lock === "locked";
    homeBtn();
    act(locked ? "lock" : "unlock", locked ? P.green : P.red, !locked, locked ? COMMANDS.unlock.label : COMMANDS.lock.label, locked ? "Locked. Tap to unlock." : "Unlocked. Tap to lock.", () => doCmd(locked ? "unlock" : "lock"));
    lockExtras();
  };

  // ---- Schedules (iOS Calendar) ----
  const DAYN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const z2 = (n) => String(n).padStart(2, "0");
  const evKey = (t, summary) => z2(t.getMonth() + 1) + z2(t.getDate()) + z2(t.getHours()) + z2(t.getMinutes()) + String(summary || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 6);
  const skipList = () => { const v = d.auto && d.auto.skipped; return v ? String(v).split(",").filter(Boolean) : []; };
  const timeText = (e) => {
    const t = e.when, h = t.getHours(), ap = h >= 12 ? "PM" : "AM", h12 = h % 12 === 0 ? 12 : h % 12;
    return DAYN[t.getDay()] + " " + (t.getMonth() + 1) + "/" + t.getDate() + (e.allDay ? " · all day" : " · " + h12 + ":" + z2(t.getMinutes()) + " " + ap);
  };
  // Swaps plain letters for Unicode's bold ones, for text whose font can't be set.
  const bold = (t) => t.replace(/[A-Za-z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c < "a" ? 0x1D5D4 - 65 : 0x1D5EE - 97)));
  // The Schedules line on Home: the next event with an address, marked if it is skipped. Once Shortcuts has sent a drive time,
  // it shows when the car can start and when to leave, from the latest one.
  const nextEventText = () => {
    if (eventsErr) return "Could not load events";
    if (events === null) return "Loading events…";
    const sk = skipList(), now = new Date();
    const e = events.find((x) => x.real && x.when > now);
    if (!e) return "No upcoming events with an address";
    const day = e.when.toDateString() === now.toDateString() ? "" : DAYN[e.when.getDay()] + " ";
    const short = (n) => (e.title.length > n ? e.title.slice(0, n - 1).trim() + "…" : e.title);
    if (sk.indexOf(e.key) >= 0) return short(20) + " · " + day + clock(e.when) + "\n" + bold("Skipped");
    const drive = savedDrives()[e.key];
    if (drive === undefined) return short(20) + " · " + day + clock(e.when);
    const w = preheatWindow(e.when, drive, getSet()), from = clock(w.from), leave = clock(w.leave);
    return short(30) + "\nStart " + (from.slice(-2) === leave.slice(-2) ? from.slice(0, -3) : from) + ", leave " + leave;
  };
  // Outside temperature where the car last was, for Home. Kia does not send a cabin temperature.
  // Kia has a field for the outside temperature too, but sends "--". Asks the weather service at most every 15 minutes.
  // Only uses the car's own location, so opening the app never asks for the phone's.
  let outside = { at: 0, spot: "", f: null };
  const loadOutside = async () => {
    const lat = num(d.lat), lon = num(d.lon), spot = lat + "," + lon;
    if (lat === null || lon === null || (lat === 0 && lon === 0)) { outside = { at: 0, spot: "", f: null }; return; }
    if (outside.spot === spot && Date.now() - outside.at < 15 * 60000) return;
    const mine = outside = { at: Date.now(), spot: spot, f: outside.spot === spot ? outside.f : null };
    try { mine.f = await outsideF({ lat: lat, lon: lon }); } catch (e) { mine.f = null; }
    if (mine === outside && tab === "home") build();
  };
  const outsideText = () => (outside.f === null ? "" : " · " + toUnit(outside.f) + "° outside");
  const loadEvents = async () => {
    eventsBusy = true;
    try {
      const now = new Date(), end = new Date(now.getTime() + 72 * 3600 * 1000);
      const list = await calendarEvents(now, end, getSet());
      events = list.map((ev) => calEvent(ev)).sort((x, y) => x.when - y.when).slice(0, 25); eventsErr = "";
    } catch (err) { eventsErr = String(err && err.message || err) + " (Allow Calendars for Scriptable in iOS Settings.)"; }
    eventsBusy = false;
    build();
  };
  const loadCals = async () => {
    try { cals = (await Calendar.forEvents()).map((c) => ({ id: c.identifier, title: String(c.title || "(no name)") })).sort((x, y) => x.title.localeCompare(y.title)); calsErr = ""; }
    catch (err) { calsErr = String(err && err.message || err) + " (Allow Calendars for Scriptable in iOS Settings.)"; }
    build();
  };
  const goSched = () => { tab = "sched"; events = null; eventsErr = ""; build(); loadEvents(); };
  const flip = async (k, label) => {
    const cur = d.auto && d.auto[k] === "on";
    d.auto = Object.assign({}, d.auto); d.auto[k] = cur ? "off" : "on";
    await autoSet(k, cur ? "0" : "1"); setStatus("✓ " + label + ": " + (cur ? "off" : "on"));
  };
  const toggleEvent = async (e) => {
    const cur = skipList(), isSkipped = cur.indexOf(e.key) >= 0;
    let next = cur.filter((k) => k !== e.key);
    if (!isSkipped) next.push(e.key);
    const live = {}; (events || []).forEach((x) => { if (x.key) live[x.key] = 1; });
    // Forget skipped events that are over, but not ones hidden because their calendar is switched off.
    if (!(getSet().calOff || []).length) next = next.filter((k) => live[k]);
    const val = next.join(",");
    d.auto = Object.assign({}, d.auto); d.auto.skipped = val;
    await autoSet("skipped", val);
    setStatus("✓ " + (isSkipped ? "Climate on for " : "Climate skipped for ") + e.title);
  };
  const schedTab = () => {
    homeBtn();
    const au = d.auto || {};
    const calOn = au.calOn === "on", cr = new UITableRow(); cr.height = 74;
    const ct = cr.addText("Calendar climate", "Starts climate before events that have an address. Needs a Shortcuts automation. See the README."); ct.titleFont = Font.boldSystemFont(21); ct.titleColor = col(P.text); ct.subtitleFont = Font.systemFont(11); ct.subtitleColor = col(P.dim); ct.widthWeight = 80;
    const cv = cr.addText(calOn ? "On" : "Off"); cv.titleFont = Font.semiboldSystemFont(16); cv.titleColor = calOn ? col(P.green) : col(P.dim); cv.rightAligned(); cv.widthWeight = 20;
    cr.onSelect = () => flip("calOn", "Calendar climate"); add(cr); line();
    section("Next 3 days", "Tap an event for directions in " + mapApp()[1] + ". Tap Active or Skipped to switch it.");
    if (eventsErr) { const r = new UITableRow(); r.height = 70; const c = r.addText("Could not load events", eventsErr); c.titleFont = Font.semiboldSystemFont(15); c.titleColor = col(P.amber); c.subtitleFont = Font.systemFont(11); c.subtitleColor = col(P.dim); add(r); }
    else if (events === null) { const r = new UITableRow(); r.height = 44; const c = r.addText("Loading events…"); c.titleFont = Font.systemFont(14); c.titleColor = col(P.dim); add(r); }
    else if (!events.length) { const r = new UITableRow(); r.height = 44; const c = r.addText("No events in the next 3 days"); c.titleFont = Font.systemFont(14); c.titleColor = col(P.dim); add(r); }
    else {
      const sk = skipList(), drives = savedDrives(), nowT = new Date();
      events.forEach((e) => {
        const skipped = e.key && sk.indexOf(e.key) >= 0;
        const drive = e.real && !skipped && e.when > nowT ? drives[e.key] : undefined;
        const w = drive === undefined ? null : preheatWindow(e.when, drive, getSet());
        const far = drive === undefined ? "" : rangeWarning(d.range, drive);
        const r = new UITableRow(); r.height = far ? 106 : w ? 78 : 62;
        const sub = timeText(e) + (e.real ? " · " + e.loc.split(",")[0].slice(0, 34) : (e.allDay ? "" : " · no address")) +
          (w ? "\n" + drive + " min drive · start climate " + clock(w.from) + " to " + clock(w.leave) : "") + (far ? "\n⚠️ " + far : "");
        const t = r.addText(e.title, sub); t.titleFont = Font.semiboldSystemFont(15); t.titleColor = e.real && !skipped ? col(P.text) : col(P.dim); t.subtitleFont = Font.systemFont(11); t.subtitleColor = col(P.dim); t.widthWeight = 66;
        // Scriptable ignores the color and font set on a button, so a dot shows the status and bold() makes the word bold.
        const v = e.real ? r.addButton(skipped ? "🟠 " + bold("Skipped") : "🟢 " + bold("Active")) : r.addText("Inactive"); v.titleFont = Font.semiboldSystemFont(13); v.titleColor = !e.real ? col(P.dim) : skipped ? col(P.amber) : col(P.green); v.rightAligned(); v.widthWeight = 34;
        if (e.real) {
          v.onTap = () => toggleEvent(e);
          r.onSelect = () => Safari.open(directionsUrl(e.loc));
        }
        add(r);
      });
      const r = new UITableRow(); r.height = 40; const c = r.addButton("Reload events"); c.titleColor = col(P.cyan); c.centerAligned(); c.onTap = () => { events = null; build(); loadEvents(); }; add(r);
    }
    foldSection("Fixed departure times");
    btn("Use a Shortcuts automation", "Set a time of day and run climate. See the README.", null, () => {}, true);
    lined = !endFold();
  };
  const calPickTab = () => {
    homeBtn();
    btn("← Back to settings", "", null, () => { tab = "more"; build(); });
    section("Calendars", "Events in calendars that are off are hidden in Schedules and never start climate. New calendars start on.");
    const info = (text, sub, c) => { const r = new UITableRow(); r.height = sub ? 70 : 44; const x = r.addText(text, sub || ""); x.titleFont = Font.systemFont(14); x.titleColor = col(c); x.subtitleFont = Font.systemFont(11); x.subtitleColor = col(P.dim); add(r); };
    if (calsErr) { info("Could not load calendars", calsErr, P.amber); return; }
    if (cals === null) { info("Loading calendars…", "", P.dim); return; }
    if (!cals.length) { info("No calendars found", "", P.dim); return; }
    const off = getSet().calOff || [];
    cals.forEach((c) => {
      const on = off.indexOf(c.id) < 0;
      const r = new UITableRow(); r.height = 46;
      const t = r.addText(c.title); t.titleFont = Font.semiboldSystemFont(16); t.titleColor = col(on ? P.text : P.dim); t.widthWeight = 78;
      const v = r.addText(on ? "On" : "Off"); v.titleFont = Font.semiboldSystemFont(16); v.titleColor = on ? col(P.green) : col(P.dim); v.rightAligned(); v.widthWeight = 22;
      r.onSelect = () => {
        const s = getSet(), live = cals.map((x) => x.id), cur = (s.calOff || []).filter((id) => live.indexOf(id) >= 0);
        s.calOff = on ? cur.concat(c.id) : cur.filter((id) => id !== c.id);
        putSet(s); events = null; setStatus("✓ " + c.title + ": " + (on ? "off" : "on"));
      };
      add(r);
    });
  };
  // The picture can be missing on a new iPhone, because settings move over but files may not. Fetched in the background, so nothing waits for it.
  let carMissing = false;
  const fetchCar = async () => {
    if (DOWNLOADED.indexOf(carModelId()) === -1 || savedCar(carColorId())) return;
    try { await getCar(carColorId()); sideCache = null; drawingCache.clear(); carMissing = false; } catch (e) { carMissing = true; }
    build();
  };
  // color is only saved when it was picked, so changing the model keeps it.
  const pickCarRun = async (model, picked, done) => {
    try {
      const color = picked || carColorId(model);
      if (model === "2023" && !savedCar(color, model)) { setStatus("Getting the car picture…"); await getCar(color, model); }
      const s = getSet(); s["carModel" + SX] = model; putSet(s);
      if (picked) Keychain.set(KEY_CARCOLOR, picked);
      sideCache = null; carMissing = false; setStatus(done);
      drawingCache.clear();
    } catch (e) { setStatus(""); await fail(e); }
  };
  const pickCar = guard(pickCarRun);
  const pickModel = async () => {
    if (!isNiro()) return pickPack();
    const i = await choose("Car model", "This only changes the picture. The 2023 one is downloaded from this app's GitHub page once, then kept on this iPhone.", CAR_MODELS.map((m) => m[1]));
    if (i >= 0) await pickCar(CAR_MODELS[i][0], null, "✓ Car model: " + CAR_MODELS[i][1]);
  };
  // Kia's data doesn't name the battery, so the guess from the trim can be changed.
  const pickPack = async () => {
    const id = savedModel().id, guess = guessPack(savedModel()), sizes = carInfo().packs.slice().sort((a, b) => a - b);
    const i = await choose((multiCars() ? CAR_NAME + ": " : "") + carInfo().name + " battery size", "Used for charging time, energy and efficiency. Check the window sticker if unsure. You can change this later under More, Car and display.",
      sizes.map((k) => k + " kWh (" + PACK_LABELS[id][k] + ")" + (k === guess ? " - app's guess" : "")));
    if (i < 0) return;
    const s = getSet(); s["pack" + SX] = sizes[i]; putSet(s);
    setStatus("✓ Battery: " + sizes[i] + " kWh");
  };
  // Asked once for each EV3, EV6 or EV9, at first setup or the first time the app reads which car it is.
  const askPack = async () => {
    if (d.empty || isNiro()) return;
    const s = getSet(), id = savedModel().id;
    if (s["pack" + SX] || s["packAsked" + SX] === id) return;
    s["packAsked" + SX] = id; putSet(s);
    await pickPack();
    build();
  };
  const swatch = (hex) => {
    const dc = new DrawContext(); dc.size = new Size(240, 117); dc.opaque = false; dc.respectScreenScale = false;
    dc.setFillColor(new Color(hex)); dc.fillEllipse(new Rect(82, 20, 77, 77));
    dc.setStrokeColor(col(P.dim, 0.6)); dc.setLineWidth(2); dc.strokeEllipse(new Rect(82, 20, 77, 77));
    return dc.getImage();
  };
  const carColorTab = () => {
    homeBtn();
    btn("← Back to settings", "", null, () => { tab = "more"; build(); });
    section("Car color", "Shown in this app and on the widgets. Widgets update the next time iOS redraws them.");
    const cur = carColorId();
    carColors(carModelId()).forEach((c) => {
      const r = new UITableRow(); r.height = 70;
      try { const im = carModelId() === "2023" ? savedCar(c[0]) || swatch(c[2]) : Image.fromData(Data.fromBase64String(CAR_B64S[c[0]])); const ic = r.addImage(im); ic.widthWeight = 38; ic.leftAligned(); } catch (e) { const ic = r.addText(""); ic.widthWeight = 38; }
      const nm = r.addText(c[1], c[0] === "white" ? "Default" : ""); nm.titleFont = Font.semiboldSystemFont(16); nm.titleColor = col(P.text); nm.subtitleFont = Font.systemFont(12); nm.subtitleColor = col(P.dim); nm.widthWeight = 50;
      const ck = r.addText(c[0] === cur ? "✓" : ""); ck.titleFont = Font.boldSystemFont(20); ck.titleColor = col(P.cyan); ck.rightAligned(); ck.widthWeight = 12;
      r.onSelect = () => pickCar(carModelId(), c[0], "");
      add(r);
    });
  };
  // The same blue button as on the GitHub pages. Only at the bottom of More and What's new, never in anything that pops up by itself.
  const donateRow = () => {
    // Drawn on a strip as wide as the other pictures, so iOS doesn't enlarge the button to fill the row.
    const W = 152, H = 36, k = 2, x = (360 - W) / 2 * k, dc = new DrawContext();
    dc.size = new Size(360 * k, H * k); dc.opaque = false; dc.respectScreenScale = true;
    const b = new Path(); b.addRoundedRect(new Rect(x, 0, W * k, H * k), H / 2 * k, H / 2 * k);
    dc.addPath(b); dc.setFillColor(new Color("#1f6feb")); dc.fillPath();
    dc.setFont(Font.boldSystemFont(14 * k)); dc.setTextColor(Color.white()); dc.setTextAlignedCenter();
    dc.drawTextInRect("Buy me a Ko-fi 🙂", new Rect(x, 9.5 * k, W * k, 20 * k));
    const img = dc.getImage(), r = new UITableRow(); r.height = 56;
    const c = r.addImage(img); c.centerAligned();
    r.onSelect = () => Safari.open(DONATE_URL); add(r);
  };
  const whatsNewTab = () => {
    section("What's new in " + verText(APP_VERSION));
    WHATS_NEW.forEach((x) => {
      const r = new UITableRow(); r.height = Math.ceil(x.length / 40) * 20 + 18; // a table row doesn't grow with its text, so leave enough room
      const big = x.indexOf("NEW:") === 0;
      const c = r.addText(x); c.titleFont = big ? Font.boldSystemFont(16) : Font.systemFont(15); c.titleColor = col(big ? P.cyan : P.text); if (big) r.height += 20; add(r);
    });
    if (/beta/.test(APP_VERSION)) {
      section("Testers: please check", "Try what applies to you. Test with the car parked outdoors.");
      TEST_LIST.forEach((x) => {
        const r = new UITableRow(); r.height = Math.ceil(x.length / 40) * 20 + 18;
        const c = r.addText("☐ " + x); c.titleFont = Font.systemFont(15); c.titleColor = col(P.text); add(r);
      });
    }
    donateRow();
  };
  // The optional extras in one place. Nothing here is needed to use the app.
  const setupTab = () => {
    section("Setup guide", "You're signed in and ready to go. Everything below is optional, and you can come back here from More.");
    const goMore = (sec) => { openSecs[sec] = true; tab = "more"; build(); };
    carsRow();
    if (multiCars()) setting("How multiple cars work", "Widgets and Shortcuts", null, () => note("Multiple cars", MULTI_HELP));
    setting(isNiro() ? "Pick your car model" : "Check your battery size", isNiro() ? "Now: " + carModelName() : carInfo().name + ", " + packKwh() + " kWh", null, pickModel);
    if (isNiro()) setting("Pick your car color", "Now: " + carColorName(), null, () => { tab = "carcolor"; build(); });
    setting("Add a widget", "Battery, range and lock on your Home Screen or Lock Screen", null, () => note("Add a widget", "Home Screen:\n1. Touch and hold an empty spot, then tap Edit and Add Widget.\n2. Find Scriptable, pick a size and add it.\n3. Touch and hold the new widget and tap Edit Widget. For Script, choose " + TAB_APP + ".\n\nLock Screen:\n1. Touch and hold the Lock Screen, tap Customize, then Lock Screen.\n2. Tap the widget area and add Scriptable.\n3. Tap the new widget and choose " + TAB_APP + ".\n\nIf a Lock Screen widget still looks old after an update, remove it and add it again.\n\nLock Screen looks: with the widget still being edited, set Parameter to charge, climate, lock or calendar for one that shows just that and opens its screen. For just a symbol in the circle, type lock icon or climate icon. Leave it empty for the battery."));
    setting("Warm or cool the car before events", "Calendar climate is " + (getSet().calOn ? "on" : "off") + ". It needs two shortcuts.", null, () => goMore("Calendar climate"));
    setting("Lock when you walk away", "Uses a Shortcuts automation", null, () => goMore("Walk-away lock"));
    setting("Require Face ID", "Uses the iPhone's own app lock", null, () => note("Require Face ID", "Anyone holding your unlocked iPhone can open this app and unlock the car. To prevent that, use the iPhone's own app lock (iOS 18 or later):\n\n1. Go to your Home Screen.\n2. Touch and hold the Scriptable icon.\n3. Tap Require Face ID.\n\nThis locks all of Scriptable. Afterward, check that your widgets and automations still work."));
  };
  // Looks for a new version once each time the app opens. Says nothing if there is none or GitHub cannot be reached.
  let update = null;
  const quietCheck = async () => {
    let list;
    try { list = await findUpdates(!!getSet().beta); } catch (e) { return; }
    update = list[0] || null;
    if (!update) return;
    if (tab === "home" || tab === "more") build();
    // A new first number (1.x to 2.0) also pops up, once. Not while something else is going on; then it waits for the next opening.
    const major = (v) => parseInt(v, 10), key = major(update.v) + (isBeta(update.v) ? "b" : "");
    if (major(update.v) <= major(APP_VERSION) || getSet().majorSeen === key || tab !== "home" || busy || status || asking) return;
    const st = getSet(); st.majorSeen = key; putSet(st);
    try { await offerUpdate(list); } catch (e) { setStatus(""); await fail(e); }
  };
  const offerUpdate = async (list) => {
    const x = list[0];
    if (await confirm("Version " + verText(x.v) + " is available", list.map((u) => verText(u.v) + ": " + u.text).join("\n\n") + "\n\nYour Kia login and settings stay. Any changes you made to the script are replaced.", "Install", false)) await doInstall(x);
  };
  const checkUpdates = async () => {
    setStatus("Checking for updates…");
    try {
      const list = await findUpdates(!!getSet().beta);
      update = list[0] || null;
      setStatus("");
      if (!list.length) { await note("You're up to date!", "Version " + verText(APP_VERSION) + " is the latest" + (getSet().beta ? ", including betas." : ".")); return; }
      await offerUpdate(list);
    } catch (e) { setStatus(""); await fail(e); }
  };
  const doInstall = async (x) => {
    setStatus("Installing version " + verText(x.v) + "…");
    await installUpdate(x);
    update = null;
    setStatus("✓ Version " + verText(x.v) + " installed. Close and reopen the app.");
    await note("Version " + verText(x.v) + " installed", "Close Niro Direct and open it again to use it.");
  };
  let extra = null, extraSeq = 0; // { car, list } from the last look
  const openExtra = async () => {
    const n = ++extraSeq, car = SLOT;
    tab = "extra"; extra = null; setStatus("Asking Kia…");
    working++; // no switching cars while this is out
    let list, err;
    try { list = await kiaExtra(); } catch (e) { err = e; } finally { working--; }
    if (n !== extraSeq || car !== SLOT || tab !== "extra") return; // a late answer, for a screen that has been left
    if (err) setStatus("✕ " + String(err && err.message || err)); else { extra = { car: car, list: list }; setStatus(""); }
  };
  const extraTab = () => {
    homeBtn();
    btn("← Back to settings", "", null, () => { tab = "more"; status = ""; build(); });
    if (!extra || extra.car !== SLOT) return;
    extra.list.forEach(([title, rows]) => {
      section(title);
      rows.forEach(([label, v]) => {
        const r = new UITableRow(); r.height = Math.ceil(v.length / 44) * 18 + 34;
        const c = r.addText(label, v); c.titleFont = Font.semiboldSystemFont(15); c.titleColor = col(P.text); c.subtitleFont = Font.systemFont(14); c.subtitleColor = col(P.dim); add(r);
      });
    });
    btn("Copy these results", "No login, VIN or location in them", col(P.cyan), () => {
      Pasteboard.copy(["Extra data, " + verText(APP_VERSION)].concat(...extra.list.map(([t, rows]) => ["", t].concat(rows.map(([l, v]) => l + ": " + v)))).join("\n"));
      setStatus("✓ Copied");
    });
  };
  let apiScan = null, apiScanSeq = 0;
  const openApiExplorer = async () => {
    const n = ++apiScanSeq, car = SLOT;
    tab = "apiexplorer"; apiScan = null; setStatus("Running read-only scan…");
    working++;
    let scan, err;
    try { scan = await kiaApiDiagnostic(); } catch (e) { err = e; } finally { working--; }
    if (n !== apiScanSeq || car !== SLOT || tab !== "apiexplorer") return;
    if (err) setStatus("✕ " + String(err && err.message || err)); else { apiScan = { car: car, scan: scan }; setStatus(""); build(); }
  };
  const apiExplorerTab = () => {
    homeBtn();
    btn("← Back to settings", "", null, () => { tab = "more"; status = ""; build(); });
    section("API Explorer");
    const info = new UITableRow(); info.height = 72;
    const ic = info.addText("Read-only diagnostic", "Reads Kia's saved owner-authorized data. It does not send lock, climate, charging or wake commands.");
    ic.titleFont = Font.semiboldSystemFont(16); ic.titleColor = col(P.text); ic.subtitleFont = Font.systemFont(13); ic.subtitleColor = col(P.dim); add(info);
    if (!apiScan || apiScan.car !== SLOT) return;
    const s = apiScan.scan.summary;
    setting("Endpoints", s.successful + " successful · " + s.failed + " unavailable", null, null);
    setting("Fields found", String(s.fields), null, null);
    setting("Unexplained paths", String(s.unknown), "Candidates for investigation; not automatically new features", s.unknown ? col(P.amber) : null, null);
    section("Reads");
    apiScan.scan.reads.forEach((r) => setting(r.name, r.ok ? "HTTP " + (r.code || "OK") + " · " + r.ms + " ms" : r.error, r.ok ? col(P.green) : col(P.amber), null));
    btn("Copy redacted diagnostic", "VIN, account identifiers, tokens, coordinates and credentials are removed", col(P.cyan), () => {
      Pasteboard.copy(JSON.stringify(apiDiagRedact(apiScan.scan, ""), null, 2));
      setStatus("✓ Redacted diagnostic copied");
    });
    if (s.unknownPaths.length) btn("Copy unexplained field paths", "Names only; no values or identifiers", col(P.cyan), () => {
      Pasteboard.copy(s.unknownPaths.join("\n")); setStatus("✓ Field paths copied");
    });
  };
  const moreTab = () => {
    if (!d.empty) homeBtn();
    const account = () => {
      foldSection("Kia account", "", null, d.empty);
      setting("Account region / connection", "Existing Kia sign-in · tap to try UK/Europe read-only", null, async () => {
        if (working || busy || asking) { await note("Wait for this action", "Finish the current action before changing connections."); return; }
        if (await queueRegionalSwitch()) await note("Connection selected", "Close this screen with X to finish switching. Your existing account, settings and history stay saved.");
      });
      setting("Sign in to Kia", "Email, password and one-time code", null, async () => {
        if (!(await idle())) return;
        const keys = [KK.user, KK.pass, KK.rm, KK.sid], old = keys.map(kget);
        if (!(await kiaSetupCreds())) return;
        const owner = kget(KEY_OWNER) || String(old[0]).toLowerCase();
        if (owner && owner !== kget(KK.user).toLowerCase() && !(await confirm("Use a different account?", "Signing in to another account clears the car names, charging history and battery log saved on this iPhone.", "Use it", true))) {
          keys.forEach((k, i) => (old[i] ? kset(k, old[i]) : kdel(k)));
          return;
        }
        try { await kiaLogin(true); } catch (e) {
          // Put the working login back, so a typo isn't sent to Kia again by every refresh.
          if (old[0] && old[1]) keys.forEach((k, i) => (old[i] ? kset(k, old[i]) : kdel(k)));
          await fail(e); return;
        }
        if (old[0] && old[0].toLowerCase() !== kget(KK.user).toLowerCase()) { d = { empty: true, auto: localAuto() }; events = null; pendLim = null; } // drop the other car from the screen
        try { await kiaVehicle(); CAR_NAME = kcGet(KEY_NAME) || kget(KK.vname) || "My Niro"; await refresh(); await askPack(); } catch (e) { await fail(e); }
      });
      setting("Check connection", "Shows what is saved, never the password", null, async () => {
        const L = ["Email: " + (kget(KK.user) ? "saved" : "none"), "Password: " + (kget(KK.pass) ? "saved" : "none"), "Session: " + (kget(KK.sid) ? "yes" : "no"), "Refresh token: " + (kget(KK.rm) ? "yes" : "no"), "Vehicle: " + (kget(KK.vname) || "not found")];
        try { await kiaCall("ownr/gvl", "GET"); L.push("Kia check: OK"); } catch (e) { L.push("Kia check: " + String(e.message || e)); }
        await note("Connection check", L.join("\n"));
      });
      setting("Sign out of Kia", "Removes the saved email, password and tokens from this iPhone", col(P.red), async () => {
        if (!(await idle())) return;
        if (!(await confirm("Sign out?", "This deletes your Kia login and, for every car, the saved data, charging history, battery log and imported trips from this iPhone.", "Sign out", true))) return;
        [KK.user, KK.pass, KK.rm, KK.sid, KK.vin, KK.vname, KK.dev, KK.cuuid].forEach(kdel);
        wipeCarData();
        await note("Signed out", "Open the app again to sign in.");
      });
    };
    if (d.empty) account(); // signing in comes first until it is done
    foldSection("Car and display");
    carsRow();
    setting("Car name: " + CAR_NAME, "Shown at the top of the app and on the widgets", null, async () => {
      const r = await askText("Car name", "What should the app call your car?", [{ ph: "Name", val: CAR_NAME }]);
      if (r && r[0]) { kset(KEY_NAME, r[0]); CAR_NAME = r[0]; if (multiCars()) NAME = r[0]; build(); }
    });
    setting(isNiro() ? "Car model: " + carModelName() : "Battery: " + packKwh() + " kWh", !isNiro() ? carInfo().name + ", as Kia lists it. Tap to change the battery size." : carMissing ? "The 2023 picture could not be downloaded, so the built-in car is shown. The app tries again when you open it." : "Changes the car picture in this app and the widgets", carMissing ? col(P.amber) : null, pickModel);
    if (isNiro()) setting("Car color: " + carColorName(), "Used in this app and the widgets", null, () => { tab = "carcolor"; build(); });
    setting("Widget theme: " + themePref(), "This screen follows your iPhone. Widgets use this setting.", null, async () => {
      const i = await choose("Theme", "", ["Auto", "Light", "Dark"]);
      if (i >= 0) { Keychain.set(KEY_THEME, ["auto", "light", "dark"][i]); setStatus("Widget theme saved. Widgets update the next time iOS redraws them."); }
    });
    setting("Temperature: " + tempUnit(), "Used in this app, the widgets and notifications", null, async () => {
      const i = await choose("Temperature", "", ["Fahrenheit (°F)", "Celsius (°C)"]);
      if (i >= 0) { const s = getSet(); s.units = i === 1 ? "C" : "F"; putSet(s); setStatus("✓ Temperature: " + tempUnit()); }
    });
    setting("Maps app: " + mapApp()[1], mapApp()[0] === "abrp" ? "Plans charging stops for event directions. Find my car uses Apple Maps." : "Used for event directions and Find my car", null, async () => {
      const i = await choose("Maps app", "Pick one that is installed on this iPhone.", MAP_APPS.map((m) => m[1]));
      if (i >= 0) { const s = getSet(); s.maps = MAP_APPS[i][0]; putSet(s); setStatus("✓ Maps app: " + mapApp()[1]); }
    });
    setting("Picture credits", "Who took the car photos", null, async () => {
      const a = new Alert(); a.title = "Picture credits";
      a.message = "The 2023 and later car is based on a photo by Harvey Bold, from Wikimedia Commons, used under the CC BY 4.0 license.\n\nIt was cut out, flipped, recolored and made smaller, its license plates were removed and its windows darkened.\n\nThe EV3 and EV6 are based on photos by Alexander Migl and the EV9 on one by Kevauto, all from Wikimedia Commons under the CC BY-SA 4.0 license. They were cut out, repainted or brightened, and made smaller, with plates removed and windows darkened; the changed pictures are under the same license.";
      a.addAction("See the photo"); a.addAction("See the license"); a.addCancelAction("Close");
      const i = await a.presentAlert();
      if (i === 0) Safari.open("https://commons.wikimedia.org/wiki/File:2023_KIA_Niro_3_EV_-_68kWh_(201PS)_Electric_-_Infra_Red_-_04-2024,_Front.jpg"); else if (i === 1) Safari.open("https://creativecommons.org/licenses/by/4.0/");
    });
    foldSection("Calendar climate");
    const offN = (getSet().calOff || []).length;
    setting("Calendars: " + (offN ? offN + " off" : "all on"), "Choose which calendars can start climate", null, () => { tab = "calpick"; cals = null; calsErr = ""; build(); loadCals(); });
    const a = autoView(d.auto);
    if (a) stepper("Start before the event", a.lead, " min", 5, 10, 90, async (v) => { d.auto = Object.assign({}, d.auto); d.auto.lead = String(v); await autoSet("lead", String(v)); setStatus("✓ Lead time: " + v + " min"); }, "", true);
    const ev30 = getSet().every === 30;
    setting("Automations run every: " + (ev30 ? "30" : "15") + " min", "For drive-time starts. Match how far apart yours are. Tap to change.", null, () => {
      const s = getSet(); s.every = ev30 ? 15 : 30; putSet(s); setStatus("✓ Automations run every " + s.every + " min");
    });
    setting("Get the climate shortcut", "Step 1. Adds Niro Auto Climate to Shortcuts", null, () => Safari.open(SHORTCUT_CLIMATE));
    setting("Get the 15-minute timer", "Step 2. Then turn on the times around when you leave", null, () => Safari.open(SHORTCUT_TIMER));
    setting("Open Shortcuts", "Set up or run your climate shortcut and automations", col(P.cyan), () => Safari.open("shortcuts://"));
    foldSection("Walk-away lock");
    setting("Set up walk-away lock", "Locks the car after your iPhone disconnects from it", null, async () => {
      const a = new Alert(); a.title = "Walk-away lock";
      a.message = "In Shortcuts, tap Automation, then +.\n\n1. Choose CarPlay or Bluetooth (pick your car).\n2. Turn on Is Disconnected, turn off Is Connected, and choose Run Immediately.\n3. Add a Wait action: 60 seconds.\n4. Add Run Script (Scriptable). Pick Niro Direct, with the text: lock\n\nThis can lock your keys in the car. Kia does not check where they are, so take them with you. It also locks if someone is still inside.";
      a.addAction("Open Shortcuts"); a.addCancelAction("Close");
      if ((await a.presentAlert()) === 0) Safari.open("shortcuts://");
    });
    foldSection("Charging");
    const cn = getSet().chargeNote, NOTES = [["fast", "Fast charging only"], ["all", "All charging"], ["off", "Off"]];
    setting("Charging notification: " + (NOTES.find((x) => x[0] === cn) || NOTES[2])[1], "Tells you when charging should be about done", cn === "fast" || cn === "all" ? col(P.green) : null, async () => {
      const i = await choose("Charging notification", "It uses the car's estimate from the last time the app or a widget read Kia's data. Open the app after you plug in, so it knows. The real time can differ, because charging slows down.", NOTES.map((x) => x[1]));
      if (i < 0) return;
      const s = getSet(); s.chargeNote = NOTES[i][0]; putSet(s);
      if (s.chargeNote === "off") dropAllChargeNotices(); else if (!d.offline) await chargeNotice(d);
      const at = Number(kcGet(KEY_NOTE));
      setStatus("✓ Charging notification: " + NOTES[i][1] + (at ? ". Next at " + clock(new Date(at)) : ""));
    });
    setting("Home charger: " + (getSet().chargerKw >= 5 ? "Level 2" : "Level 1") + " (" + getSet().chargerKw + " kW)", "Used for the 'time to charge' estimate when the car reports no power", null, async () => {
      const i = await choose("Home charger", "Pick what you charge with at home.", ["Level 1 (about 1.2 kW)", "Level 2 (about " + carInfo().ac + " kW)", "Type my own kW"]);
      if (i < 0) return;
      const s = getSet();
      if (i === 0) s.chargerKw = 1.2; else if (i === 1) s.chargerKw = carInfo().ac;
      else { const r = await askText("Charger power", "kW into the battery. A Level 1 outlet is about 1.0 to 1.4.", [{ ph: "kW", val: s.chargerKw }]); const n = r ? parseFloat(r[0]) : NaN; if (!(n > 0.3 && n < 20)) return; s.chargerKw = n; }
      putSet(s); build();
    });
    foldSection("Update car data");
    if (/beta/.test(APP_VERSION) && !d.empty) {
      setting("Extra data (testing)", "What else Kia sends about your car. Does not wake it.", null, openExtra);
      setting("API Explorer (read-only)", "Inventories raw Kia fields, redacts identifiers, and does not wake the car.", null, openApiExplorer);
    }
    setting("Refresh", "Reads Kia's saved data. Does not wake the car.", null, refresh);
    setting("Refresh from the car", "Asks the car for fresh data. Wakes it and uses a little 12V battery.", col(P.amber), async () => {
      if (!(await confirm("Refresh from the car?", "This wakes the car and uses a little 12V battery. Do not use it often." + WAKE, "Refresh", false))) return;
      await runKia("Asking the car for fresh data", "Refresh", (cb) => kiaAction("rems/rvs", "POST", { requestType: 0 }, cb), null);
    });
    if (!d.empty) account();
    if (endFold()) line(); // the rest is always shown
    setting("Setup guide", "Widgets, calendar climate, walk-away lock and Face ID", null, () => { tab = "setup"; build(); });
    if (update) setting("Version " + verText(update.v) + " is available", "Tap to see what's new and install it", col(P.green), checkUpdates);
    else setting("Check for updates", "Gets new versions of this app from GitHub", null, checkUpdates);
    setting("What's new", "Changes in version " + verText(APP_VERSION), null, () => { tab = "whatsnew"; build(); });
    const beta = !!getSet().beta;
    setting("Beta updates: " + (beta ? "On" : "Off"), beta ? "Check for updates also finds test versions" : "Try new features before everyone else", beta ? col(P.green) : null, async () => {
      const save = (on) => { const s = getSet(); s.beta = on; putSet(s); setStatus("✓ Beta updates: " + (on ? "on" : "off")); };
      if (!beta) {
        if (!(await confirm("Turn on beta updates?", "Betas get less testing, so something may not work, including climate starting by itself. You can turn this off and go back to the regular version here at any time.", "Turn on", false))) return;
        save(true);
        await checkUpdates();
        return;
      }
      if (update && isBeta(update.v)) update = null;
      save(false);
      if (!isBeta(APP_VERSION)) return;
      try {
        const x = (await listVersions(""))[0];
        if (await confirm("Go back to version " + verText(x.v) + "?", "Beta updates are off, but this is still " + verText(APP_VERSION) + ". Go back now, or tap Cancel to keep it until the next regular version comes out.", "Go back to " + verText(x.v), false)) await doInstall(x);
      } catch (e) { setStatus(""); await fail(e); }
    });
    const vr = new UITableRow(); vr.height = 40;
    const vt = vr.addText("Niro Direct version " + verText(APP_VERSION)); vt.titleFont = Font.systemFont(13); vt.titleColor = col(P.dim); add(vr);
    donateRow();
  };

  // Scriptable cannot scroll a table. On a new screen, only the short top part is shown for a moment, which makes
  // iOS go back to the top. The rest is added right after. Staying on the same screen keeps its position.
  let shownTab = null, topping = false, stale = false;
  function build() {
    if (appClosed) return;
    redraw.cancel();
    return NiroUI.frame(() => {
    if (topping) { stale = true; return; } // drawn when the new screen fills in
    const moved = shownTab !== null && shownTab !== tab;
    // A new screen starts with its sections closed. The calendar and color lists and the setup guide belong to More, so its open section stays open.
    const picker = (t) => t === "calpick" || t === "carcolor" || t === "setup" || t === "whatsnew" || t === "extra" || t === "trips" || t === "session" || t === "charges" || ["chargelimits", "chargesettings", "chargeprices", "chargelow", "batteryeff", "chargegraphs"].indexOf(t) >= 0;
    if (moved && !picker(shownTab) && !picker(tab)) Object.keys(openSecs).forEach((k) => { delete openSecs[k]; });
    shownTab = tab;
    folded = false; lined = false;
    table.removeAllRows();
    statusRow();
    heroRows();
    if (!moved) { buildRest(); return; }
    topping = true; stale = false;
    table.reload();
    sleep(60).then(() => { topping = false; if (stale) { shownTab = tab; build(); } else buildRest(); });
    });
  }
  function buildRest() {
    if (appClosed) return;
    return NiroUI.frame(() => {
    if (!d.empty) { if (tab === "home") { carRow(); homeTab(); } else if (tab === "charge") chargeTab(); else if (tab === "chargelimits") chargeLimitsRows(); else if (tab === "chargesettings") chargingSettingsTab(); else if (tab === "chargeprices") chargingPricesTab(); else if (tab === "chargelow") lowRate(true); else if (tab === "batteryeff") batteryUse(true); else if (tab === "pre") preTab(); else if (tab === "sched") schedTab(); else if (tab === "calpick") calPickTab(); else if (tab === "lock") lockTab(); else if (tab === "trips") tripsTab(); else if (tab === "session") chargeSessionTab(); else if (tab === "chargegraphs") chargeGraphsTab(); else if (tab === "charges") allChargesTab(); else if (tab === "carcolor") carColorTab(); else if (tab === "setup") setupTab(); else if (tab === "whatsnew") whatsNewTab(); else if (tab === "extra") extraTab(); else if (tab === "apiexplorer") apiExplorerTab(); else moreTab(); }
    else if (tab === "whatsnew") whatsNewTab(); else { carRow(); moreTab(); }
    if (!d.empty && ["home", "charge", "chargelimits", "pre", "lock", "sched", "session", "chargegraphs"].indexOf(tab) >= 0) refreshRow(); // More has its own
    if (!d.empty && tab !== "home") bottomBack();
    const f = new UITableRow(); f.height = 600; add(f);
    table.reload();
    });
  }
  if (tab === "sched") loadEvents();
  build();
  if (firstRun && !d.empty && !multiCars()) {
    try {
      const n = (((await kiaCall("ownr/gvl", "GET")).json.payload || {}).vehicleSummary || []).length;
      if (n > 1 && (await confirm("Use more than one car?", "Your Kia account has " + n + " cars. The app uses one unless you turn on multiple cars. You can change this later under More.", "Set up multiple cars", false))) await setupCars();
    } catch (e) { console.log(String(e)); }
  }
  await askPack();
  quietCheck();
  fetchCar();
  if (startupSaved) refresh().catch((e) => { if (!appClosed) { busy = false; status = "Refresh failed: " + String(e.message || e); build(); } });
  try { await table.present(false); } finally { appClosed = true; redraw.close(); drawingCache.clear(); }
  if (applyPendingRegionalSwitch()) await tableApp();
}



// ---------- Warnings: 12V battery and range ----------
// Climate is still sent when the 12V battery is low: running it charges that battery. This only explains a possible refusal.
function v12Warning(v) {
  const n = num(v);
  return n !== null && n < V12_RED ? "The 12V battery is low (" + Math.round(n) + "%), so the car may ignore remote commands until it has been driven." : "";
}
// Only the drive time is known, so this assumes a mile a minute each way plus 15 miles spare. That is on the high side for most trips.
function rangeWarning(range, drive) {
  const r = num(range), need = Math.round(drive * 2);
  return r !== null && drive > 0 && r < need + 15 ? "Range may be short: " + Math.round(r) + " mi left, up to about " + need + " mi there and back." : "";
}

// ---------- Trips ----------
// The initial network load must not prevent the browser window from appearing.
// The website keeps its own login; only visible trip text is read after closing.
async function readKiaTripsPage() {
  const url = "https://owners.kia.com/us/en/locations.html?page=my-trips";
  const w = new WebView();
  await w.loadHTML('<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><title>My Trips</title><body style="font:18px -apple-system;padding:24px"><h2>Opening Kia My Trips…</h2><p>Sign in, choose My Trips and your dates, then scroll to the last trip. Tap X when ready to import.</p><p>If the page does not open, <a href="' + url + '">tap here to open Kia</a>, or close this window and use Import trips with text copied from Safari.</p></body>');
  const request = new Request(url);
  request.timeoutInterval = 25;
  let loadFailed = false;
  // Handle rejection immediately, but do not wait for the network before present().
  w.loadRequest(request).catch(() => { loadFailed = true; });
  await w.present(true);
  const read = function () {
    if (location.protocol !== "https:" || !/(^|\.)kia\.com$/i.test(location.hostname)) return "";
    return document.body ? document.body.innerText : "";
  };
  const text = await w.evaluateJavaScript("(" + read.toString() + ")()");
  return { text: typeof text === "string" ? text : "", loadFailed: loadFailed };
}
const isTripText = (t) => /AVG\s+SPEED/i.test(t) && /Electricity\s+Used/i.test(t);
// Reads text copied from the My Trips page, or taken from a PDF of it. The two put the lines in different orders, so each kind of
// line is matched by its place among its own kind. If anything doesn't add up, nothing is taken: a wrong trip is worse than none.
function parseTrips(text) {
  const t = String(text || "").replace(/\s+/g, " "), n = (x) => Number(String(x).replace(/,/g, ""));
  const all = (re) => { const out = []; let m; while ((m = re.exec(t))) out.push(m); return out; };
  const stamp = (x) => {
    const m = x.match(/(\d+)\/(\d+)\/(\d{4}) (\d+):(\d\d) ?([AP])M/i);
    return new Date(Number(m[3]), m[1] - 1, Number(m[2]), (m[4] % 12) + (m[6].toUpperCase() === "P" ? 12 : 0), Number(m[5])).getTime();
  };
  const when = "(\\d{1,2}\\/\\d{1,2}\\/\\d{4} \\d{1,2}:\\d{2} ?[AP]M)";
  // Each trip is "A start ... B end". On the site itself the letters run into the words around them ("TRIPA 12/24/... AMB 12/24/...").
  const pairs = all(new RegExp(when + " ?B " + when, "g"));
  let starts = pairs.map((m) => [m[0], m[1]]), ends = pairs.map((m) => [m[0], m[2]]);
  if (!pairs.length) { starts = all(new RegExp("\\bA " + when, "g")); ends = all(new RegExp("\\bB " + when, "g")); }
  const num1 = "([\\d,]+(?:\\.\\d+)?)", wh = num1 + " ?Wh ";
  const stats = all(new RegExp(num1 + " ?MI DISTANCE (\\d+) ?h (\\d+) ?m DURATION " + num1 + " ?MPH AVG SPEED Electricity Used: " + wh + wh + "Drivetrain " + wh + "Climate " + wh + "Accessories " + wh + "Battery Care", "gi"));
  const regen = all(/Energy Regenerated: ([\d,]+) ?Wh/gi);
  if (!stats.length) return { trips: [], problem: "No trips found. Copy the whole My Trips list, with the numbers showing." };
  const bad = (why) => ({ trips: [], problem: why + " Nothing was imported. Try copying a shorter date range." });
  const site = pairs.length && pairs[0].index < stats[0].index; // the site's layout; a PDF lists all the times at the end
  if (!site && (starts.length !== stats.length || ends.length !== stats.length)) return bad("The times and the trips don't match up.");
  const own = stats.map((m, i) => {
    if (!site) return [starts[i][1], ends[i][1]];
    const above = pairs.filter((x) => x.index < m.index && x.index > (i ? stats[i - 1].index : -1)).pop();
    return above ? [above[1], above[2]] : null;
  });
  // One regeneration line per trip lines up by place. With some missing, only the site's layout (line after its trip) says whose is whose.
  const back = new Array(stats.length).fill(null);
  if (regen.length === stats.length) regen.forEach((r, i) => { back[i] = n(r[1]); });
  else if (pairs.length) regen.forEach((r) => { const i = stats.filter((m) => m.index < r.index).length - 1; if (i >= 0) back[i] = n(r[1]); });
  const trips = [], skipped = [];
  for (let i = 0; i < stats.length; i++) {
    const m = stats[i];
    if (!own[i]) { skipped.push("a trip with no times"); continue; }
    const a = stamp(own[i][0]); let b = stamp(own[i][1]);
    const mins = Number(m[2]) * 60 + Number(m[3]), used = n(m[5]), parts = [n(m[6]), n(m[7]), n(m[8]), n(m[9])];
    // When clocks go back an hour repeats, so a trip through it can read an hour short.
    const zone = (x) => new Date(x).getTimezoneOffset();
    if (b < a && zone(b + 3600000) > zone(a - 3600000)) b += 3600000;
    // A PDF's times are matched only by their order, so there the length has to agree too.
    if (!(b >= a) || (!site && Math.abs((b - a) / 60000 - mins) > 2)) { skipped.push(own[i][0] + " (times don't match its length)"); continue; }
    if (Math.abs(parts.reduce((x, y) => x + y, 0) - used) > Math.max(5, used * 0.05)) { skipped.push(own[i][0] + " (energy doesn't add up)"); continue; }
    trips.push({ a: a, b: b, mi: n(m[1]), mins: mins, mph: n(m[4]), wh: used, drive: parts[0], climate: parts[1], acc: parts[2], care: parts[3], regen: back[i] });
  }
  if (!site && skipped.length) return bad("A trip doesn't add up: " + skipped[0] + ".");
  return { trips: trips, problem: trips.length ? "" : "None of the trips could be read: " + skipped[0] + ". Nothing was imported.", skipped: skipped };
}
function tripLogPath(fm) { return fm.joinPath(fm.documentsDirectory(), TRIP_LOG); }
function readTrips() { return NiroUI.read('trips:' + TRIP_LOG, () => { try { const fm = FileManager.local(), o = JSON.parse(fm.readString(tripLogPath(fm))); return Array.isArray(o) ? o : []; } catch (e) { return []; } }); }
// Adds trips not already saved (a trip is known by when it started). Returns a sentence saying what happened.
function importTrips(text) {
  const r = parseTrips(text);
  return r.problem || saveTrips(r.trips, r.skipped);
}
function saveTrips(found, skipped) {
  const key = (x) => [x.a, x.b, x.mi, x.wh].join(), list = readTrips(), have = new Map(list.map((x) => [key(x), x]));
  let added = 0, filled = 0;
  found.forEach((x) => {
    const old = have.get(key(x));
    if (!old) { have.set(key(x), x); list.push(x); added++; }
    else if (old.regen === null && x.regen !== null) { old.regen = x.regen; filled++; }
  });
  const fm = FileManager.local();
  fm.writeString(tripLogPath(fm), JSON.stringify(list.sort((x, y) => x.a - y.a).slice(-5000)));
  NiroUI.invalidate('trips:' + TRIP_LOG);
  const same = found.length - added;
  return "✓ Imported " + added + (added === 1 ? " new trip" : " new trips") + (same ? ", " + same + " already saved" : "") + (filled ? " (regeneration added to " + filled + ")" : "") + "." + (skipped && skipped.length ? " Skipped " + skipped.length + ": " + skipped.slice(0, 3).join("; ") + "." : "");
}
function tripTotals(list, from, to) {
  const t = { n: 0, mi: 0, wh: 0, drive: 0, climate: 0, acc: 0, care: 0, regen: 0 };
  list.filter((x) => x.a >= from && x.a < to).forEach((x) => { t.n++; ["mi", "wh", "drive", "climate", "acc", "care", "regen"].forEach((k) => { t[k] += x[k] || 0; }); });
  return t;
}
const tripShort = (t) => (t.n ? Math.round(t.mi) + " mi" + (t.wh ? " · " + (t.mi / (t.wh / 1000)).toFixed(1) + " mi/kWh" : "") : "None imported");
const tripCount = (t) => (t.n ? " · " + t.n + (t.n === 1 ? " trip" : " trips") : "");
const tripLine = (t) => (t.n ? Math.round(t.mi) + " mi · " + t.n + (t.n === 1 ? " trip" : " trips") + (t.wh ? " · " + (t.mi / (t.wh / 1000)).toFixed(1) + " mi/kWh" : "") : "No trips imported");

// ---------- Charging history ----------
function chargeBackTab(tab, sessionFrom) {
  if (tab === "chargegraphs") return "session";
  if (tab === "session") return sessionFrom === "charges" ? "charges" : "charge";
  if (["charges", "chargelimits", "chargesettings", "batteryeff"].indexOf(tab) >= 0) return "charge";
  if (["chargeprices", "chargelow"].indexOf(tab) >= 0) return "chargesettings";
  return null;
}
// Estimated from the battery level each time the app or a widget reads Kia's data. Kept in a file on this iPhone, never sent anywhere.
let CHARGE_LOG = "niro_charges.json";
const CHARGE_LOSS = 1.12; // the outlet supplies about 12% more than reaches the battery
const FAST_KW = 12; // faster than this is a public fast charger, which the home price does not fit
// Everything remembered about the car and account apart from the login, for signing out or changing accounts.
function wipeCarData() {
  const n = Math.max(1, carList().length);
  for (let i = 1; i <= n; i++) {
    useCar(i);
    try { const fm = FileManager.local(); [fm.joinPath(fm.documentsDirectory(), KIA_CACHE), chargeLogPath(fm), battLogPath(fm), tripLogPath(fm)].forEach((p) => { if (fm.fileExists(p)) fm.remove(p); }); } catch (e) {}
    [KEY_NAME, KEY_DRIVES, KEY_DONE, KK.electric, KK.vname, KK.vin, "niro_model" + SX].forEach(kdel);
    if (i > 1) kdel(KEY_CARCOLOR);
    dropChargeNotice();
  }
  const s = getSet(); s.skipped = ""; s.multiCar = false; delete s.homeCharger; Object.keys(s).filter((k) => /^(carModel_|pack)/.test(k) && k !== "packKwh").forEach((k) => delete s[k]); putSet(s);
  [KEY_CARS, KEY_OWNER].forEach(kdel);
  useCar(1);
  CAR_NAME = "My Niro";
}
function chargeLogPath(fm) { return fm.joinPath(fm.documentsDirectory(), CHARGE_LOG); }
function readCharges() {
  return NiroUI.read('charges:' + CHARGE_LOG, () => {
  try {
    const fm = FileManager.local(), o = JSON.parse(fm.readString(chargeLogPath(fm)));
    return { last: o.last || null, list: Array.isArray(o.list) ? o.list : [] };
  } catch (e) { return { last: null, list: [] }; }
  });
}
function writeCharges(o) { const fm = FileManager.local(); fm.writeString(chargeLogPath(fm), JSON.stringify(o)); NiroUI.invalidate('charges:' + CHARGE_LOG); }
// Adds one reading. Each observed charging start gets its own session, even before the battery rises.
// Old records are preserved. A stop, unplug, drive or battery drop ends a session; timestamps are observations, not meter times.
function addReading(log, d, s) {
  const soc = num(d.soc), t = Date.parse(d.updated), odo = num(d.odo);
  if (soc === null || isNaN(t)) return false;
  const last = log.last, charging = d.charging === "on", on = charging || d.plug === "on";
  if (last && t <= last.t) return false;
  let c = last && last.session ? log.list.find((x) => x.id === last.session) : null;
  const parked = !!last && (odo === null || last.odo === null || odo === last.odo);
  const drop = !!last && soc < last.soc;
  if (c && (!c.open || !last.charging || !parked || drop)) { c.open = false; c = null; }
  const gain = last && parked && !drop ? Math.max(0, soc - last.soc) : 0;
  // Driving downhill can add a percent or two, so a small rise counts only if the cable was in.
  const countGain = gain > 0 && (on || last.on || gain >= 3);
  const pack = c && c.pack || packKwh(), kwh = countGain ? gain / 100 * pack : 0;
  const hours = last ? (t - last.t) / 3600000 : 0;
  const fast = fastNow(d) || (hours > 0 && kwh / hours > FAST_KW);
  if (!c && (charging || countGain)) {
    const t0 = countGain ? last.t : t;
    c = { id: String(t), t0: t0, t1: t, from: countGain ? last.soc : soc, to: soc, kwh: 0, low: 0, odo: odo, fast: fast, pack: pack, open: charging, observed: true };
    // Snapshot home prices so editing today's plan does not rewrite new historical sessions.
    if (s.price > 0) { c.homeRate = s.price; c.lowRate = s.lowOn ? s.lowPrice || s.price : s.price; }
    log.list.push(c);
  }
  if (c) {
    c.t1 = t; c.to = soc; c.kwh += kwh;
    c.low = (c.low || 0) + (kwh > 0 ? kwh * lowShare(last.t, t, kwh, s) : 0);
    c.fast = c.fast || fast; c.open = charging;
    if (c.fast && c.brandSource === "home-gps") { delete c.brand; delete c.brandSource; }
    if (!c.brand && c.brandSource !== "manual" && charging && !c.fast && chargeAtHome(d, s, t)) {
      c.brand = "home"; c.brandSource = "home-gps";
    }
    // A rate configured after this Home session started can be saved on its next
    // fresh GPS-matched reading. Existing snapshots and manual prices stay intact.
    if (charging && !c.fast && c.brand === "home" && c.brandSource === "home-gps" && chargeAtHome(d, s, t) && !validChargeAmount(c.homeRate) && s.price > 0) {
      c.homeRate = s.price; c.lowRate = s.lowOn ? s.lowPrice || s.price : s.price;
    }
    if (!Array.isArray(c.samples)) c.samples = [];
    // Save actual Kia observations, never a power estimate from battery gain. Zero power often means not reported.
    if (!c.samples.length && last && c.t0 === last.t) c.samples.push([last.t, last.soc, null]);
    const reported = charging ? num(d.power) : null;
    c.samples.push([t, soc, reported !== null && reported >= 0.5 && Number.isFinite(reported) ? reported : null]);
    if (c.samples.length > 240) c.samples.splice(1, c.samples.length - 240); // retain the first point; gaps remain visible
  }
  log.last = { t: t, soc: soc, odo: odo, on: on, charging: charging, session: c && charging ? c.id : null };
  log.list = log.list.slice(-400);
  return true;
}
const chargeKey = (c) => c.id || "old-" + c.t0 + "-" + c.t1;
function validChargeLocation(lat, lon) {
  return typeof lat === "number" && typeof lon === "number" && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0);
}
function recentChargeLocation(d, at) {
  const t = Date.parse(d.locAt), age = at - t;
  return !d.offline && validChargeLocation(d.lat, d.lon) && Number.isFinite(age) && age >= -2 * 60000 && age <= 10 * 60000;
}
function chargeDistanceMetres(a, b) {
  const rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const v = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(Math.max(0, Math.min(1, v))), Math.sqrt(Math.max(0, 1 - v)));
}
function chargeAtHome(d, s, at) {
  const h = s.homeCharger;
  if (!h || h.enabled === false || !validChargeLocation(h.lat, h.lon) || !recentChargeLocation(d, at)) return false;
  const radius = [50, 100, 150, 250].indexOf(h.radius) >= 0 ? h.radius : 100;
  return chargeDistanceMetres(h, d) <= radius;
}
// Names checked against PlugShare's public network/support pages. This is a preset list, not a popularity ranking or station lookup.
const CHARGE_BRANDS = [
  ["chargepoint", "ChargePoint"], ["electrify-america", "Electrify America"], ["evgo", "EVgo"],
  ["tesla", "Tesla"], ["blink", "Blink"], ["ev-connect", "EV Connect"],
  ["shell-recharge", "Shell Recharge"], ["flo", "FLO"], ["bp-pulse", "bp pulse"], ["ionna", "IONNA"]
];
function chargeBrand(c) {
  if (c.brand === "home") return "Home";
  if (c.brand === "other") return "Other" + (c.chargerName ? ": " + c.chargerName : "");
  const b = CHARGE_BRANDS.find((x) => x[0] === c.brand);
  return b ? b[1] : "Unspecified";
}
function chargeHistoryList(list, sort, brand) {
  return list.filter((c) => !brand || brand === "all" || (brand === "unspecified" ? !c.brand : c.brand === brand)).slice().sort((a, b) => {
    const label = sort === "brand" ? chargeBrand(a).localeCompare(chargeBrand(b)) : 0;
    return label || (sort === "oldest" ? a.t1 - b.t1 : b.t1 - a.t1);
  });
}
function activeCharge(log, d) {
  if (!log.last || !log.last.charging || d.charging !== "on" || Date.parse(d.updated) !== log.last.t) return null;
  return log.list.find((c) => c.id === log.last.session && c.open) || null;
}
// Strict decimal input. A zero rate or receipt is valid, while an empty field means unset.
function chargeAmount(text) {
  const v = String(text).trim().replace(",", ".");
  return /^\d+(\.\d{1,4})?$/.test(v) && Number.isFinite(Number(v)) && Number(v) <= 100000 ? Number(v) : null;
}
function validChargeAmount(v) { return typeof v === "number" && Number.isFinite(v) && v >= 0; }
// Per-session rates work before or after charging, for AC and DC. Commercial AC never inherits the home tariff.
function sessionRateSubtotal(c, price) {
  const p = c.pricing;
  if (!p) return !c.fast && (!c.brand || c.brand === "home") && (validChargeAmount(c.homeRate) || price > 0) ? homeCost([c], price) : null;
  if (!validChargeAmount(p.rate) || !validChargeAmount(p.fee) || ["kwh", "minute"].indexOf(p.unit) < 0) return null;
  const units = validChargeAmount(p.quantity) ? p.quantity : p.unit === "minute" ? Math.max(0, c.t1 - c.t0) / 60000 : c.kwh;
  return units * p.rate;
}
function sessionBreakdown(c, price) {
  const subtotal = sessionRateSubtotal(c, price), fee = c.pricing && validChargeAmount(c.pricing.fee) ? c.pricing.fee : 0;
  const paid = validChargeAmount(c.paid) ? c.paid : null;
  return { subtotal: subtotal, fee: fee, estimate: subtotal === null ? null : subtotal + fee, paid: paid,
    difference: paid !== null && subtotal !== null ? Math.round((paid - subtotal) * 100) / 100 : null };
}
function sessionCost(c, price) {
  const b = sessionBreakdown(c, price);
  return b.paid !== null ? b.paid : b.estimate;
}
// Old sessions can use the retained battery log. Prefer session samples at duplicate timestamps.
function sessionSeries(c, battery) {
  const soc = new Map(), power = new Map();
  const finite = (v) => typeof v === "number" && Number.isFinite(v);
  (battery || []).forEach((r) => {
    if (r[0] < c.t0 || r[0] > c.t1 || (c.odo !== null && c.odo !== undefined && r[3] !== c.odo)) return;
    if (finite(r[1]) && r[1] >= 0 && r[1] <= 100) soc.set(r[0], r[1]);
  });
  (c.samples || []).forEach((r) => {
    if (!finite(r[0]) || r[0] < c.t0 || r[0] > c.t1) return;
    if (finite(r[1]) && r[1] >= 0 && r[1] <= 100) soc.set(r[0], r[1]);
    if (finite(r[2]) && r[2] >= 0.5) power.set(r[0], r[2]);
  });
  const ordered = (m) => Array.from(m.entries()).sort((a, b) => a[0] - b[0]);
  const levels = ordered(soc);
  // Only derive values at saved observation times using the session's own pack.
  // Do not invent observations or assume today's battery size for older records.
  const energy = finite(c.pack) && c.pack > 0 && finite(c.from) && c.from >= 0 && c.from <= 100
    ? levels.map((p) => [p[0], Math.max(0, p[1] - c.from) / 100 * c.pack]) : [];
  return { soc: levels, power: ordered(power), energy: energy };
}
function sessionChartSegments(points) {
  const parts = [];
  points.forEach((p) => {
    const last = parts.length ? parts[parts.length - 1] : null;
    if (!last || p[0] - last[last.length - 1][0] > 20 * 60000) parts.push([p]);
    else last.push(p);
  });
  return parts;
}
// Filled/solid denotes reported samples; hollow/dotted denotes calculated values.
// Connecting lines are visual guides, not proof of continuous reporting.
function sessionChart(points, c, unit, color, calculated) {
  const W = 720, H = 240, x0 = 85, x1 = W - 20, y0 = 18, y1 = H - 45, dc = new DrawContext();
  dc.size = new Size(W, H); dc.opaque = false; dc.respectScreenScale = false;
  const max = unit === "%" ? 100 : Math.max(5, Math.ceil(Math.max.apply(null, points.map((p) => p[1])) / 5) * 5);
  const span = Math.max(1, c.t1 - c.t0), X = (t) => x0 + (x1 - x0) * (t - c.t0) / span, Y = (v) => y1 - (y1 - y0) * v / max;
  dc.setFont(Font.systemFont(20)); dc.setTextColor(col(P.dim));
  [0, max / 2, max].forEach((v) => {
    const grid = new Path(); grid.move(new Point(x0, Y(v))); grid.addLine(new Point(x1, Y(v)));
    dc.addPath(grid); dc.setLineWidth(1); dc.setStrokeColor(new Color(FGH, 0.18)); dc.strokePath();
    dc.setTextAlignedRight(); dc.drawTextInRect(String(Math.round(v * 10) / 10) + unit, new Rect(0, Y(v) - 13, x0 - 10, 26));
  });
  dc.setTextAlignedLeft(); dc.drawTextInRect("0 min", new Rect(x0, y1 + 10, 120, 28));
  dc.setTextAlignedRight(); dc.drawTextInRect(Math.round(span / 60000) + " min", new Rect(x1 - 160, y1 + 10, 160, 28));
  sessionChartSegments(points).forEach((part) => {
    if (part.length < 2) return;
    if (calculated) {
      dc.setFillColor(col(color));
      for (let i = 1; i < part.length; i++) {
        const x = X(part[i - 1][0]), y = Y(part[i - 1][1]), dx = X(part[i][0]) - x, dy = Y(part[i][1]) - y;
        const distance = Math.hypot(dx, dy);
        // Leave the hollow endpoint markers empty; use round dots between them.
        for (let d = 12; d < distance - 10; d += 10) dc.fillEllipse(new Rect(x + dx * d / distance - 2, y + dy * d / distance - 2, 4, 4));
      }
      return;
    }
    const line = new Path(); part.forEach((p, i) => { const at = new Point(X(p[0]), Y(p[1])); if (i) line.addLine(at); else line.move(at); });
    dc.addPath(line); dc.setLineWidth(3); dc.setStrokeColor(col(color)); dc.strokePath();
  });
  dc.setFillColor(col(color)); dc.setStrokeColor(col(color)); dc.setLineWidth(3);
  points.forEach((p) => {
    const radius = calculated ? 8 : 9, dot = new Rect(X(p[0]) - radius, Y(p[1]) - radius, radius * 2, radius * 2);
    if (calculated) dc.strokeEllipse(dot); else dc.fillEllipse(dot);
  });
  return dc.getImage();
}
function fastGoalCost(c, d) {
  const p = c.pricing, soc = num(d.soc), goal = limitNow(d), mins = carMins(d);
  if (!c.fast || validChargeAmount(c.paid) || !p || validChargeAmount(p.quantity) || sessionCost(c, 0) === null || soc === null || goal === null) return null;
  if (p.unit === "minute" && mins === null) return null;
  const extra = p.unit === "minute" ? mins : Math.max(0, goal - soc) / 100 * (c.pack || packKwh());
  return sessionCost(c, 0) + extra * p.rate;
}
function chargerSearchUrl(provider, lat, lon) {
  const has = typeof lat === "number" && typeof lon === "number" && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;
  if (provider === "plugshare") return has ? "https://api.plugshare.com/view/map?latitude=" + lat + "&longitude=" + lon + "&spanLat=0.15&spanLng=0.15" : "https://www.plugshare.com/";
  const q = "EV charging stations" + (has ? " near " + lat + "," + lon : " near me");
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
// ---------- Charging notification ----------
// iOS delivers it at the time the car expects to finish, even if nothing runs then. Each new reading moves or cancels it.
let NOTE_ID = "niro-charge-done", KEY_NOTE = "niro_charge_note"; // KEY_NOTE holds the planned time while one is waiting
function dropChargeNotice() {
  if (!kcGet(KEY_NOTE)) return;
  try { Keychain.remove(KEY_NOTE); } catch (e) {}
  try { Notification.removePending([NOTE_ID]); } catch (e) {}
}
// The notification setting is shared, so turning it off reaches every car's.
function dropAllChargeNotices() {
  const now = SLOT;
  for (let i = 1; i <= Math.max(1, carList().length); i++) { useCar(i); dropChargeNotice(); }
  useCar(now);
}
async function chargeNotice(d) {
  try {
    const mode = getSet().chargeNote, now = Date.now(), due = Number(kcGet(KEY_NOTE)) || 0, lim = limitNow(d), soc = num(d.soc);
    if (mode !== "fast" && mode !== "all") { dropChargeNotice(); return; }
    const make = (body) => { const n = new Notification(); n.identifier = NOTE_ID; n.title = CAR_NAME; n.body = body; return n; };
    if (d.charging === "on") {
      if (mode === "fast" && !fastNow(d)) { dropChargeNotice(); return; }
      const end = carMins(d) === null ? NaN : Date.parse(d.updated) + carMins(d) * 60000;
      if (!(end > now + 60000)) return; // no estimate, or an old report whose time has passed
      const n = make("Charging should be about done" + (lim !== null ? ", at " + lim + "%" : "") + ".");
      n.setTriggerDate(new Date(end));
      await n.schedule(); // the same identifier, so it replaces the one waiting
      Keychain.set(KEY_NOTE, String(end));
      Keychain.set(KEY_NOTE + "_lim", fastNow(d) && num(d.limitDc) !== null ? "dc" : "ac");
      return;
    }
    if (!due) return;
    // Once a fast charge stops, limitNow() reads the home limit, so use the one that applied, at its current setting.
    const was = kcGet(KEY_NOTE + "_lim"), own = was === "dc" ? num(d.limitDc) : was === "ac" ? num(d.limit) : null, goal = own !== null ? own : lim;
    dropChargeNotice();
    // It finished before the estimate.
    if (due > now && d.plug === "on" && goal !== null && soc !== null && soc >= goal) await make("Charging is done, at " + soc + "%.").schedule();
  } catch (e) { console.log("Charging notification: " + String(e)); }
}

// ---------- Low-rate hours ----------
// For electricity plans with a cheaper time of day. The same hours every day; the car's own schedule does the waiting.
const minClock = (m) => clock(new Date(2000, 0, 1, Math.floor(m / 60), m % 60));
// The window that starts on the day of t, moved by some days.
function lowWindow(t, days, s) {
  const y = t.getFullYear(), m = t.getMonth(), d = t.getDate() + days, over = s.lowTo <= s.lowFrom ? 1 : 0;
  return [new Date(y, m, d, 0, s.lowFrom).getTime(), new Date(y, m, d + over, 0, s.lowTo).getTime()];
}
const inLow = (t, s) => [-1, 0].some((k) => { const w = lowWindow(t, k, s); return t.getTime() >= w[0] && t.getTime() < w[1]; });
const lowMinutes = (s) => ((s.lowTo - s.lowFrom + 1439) % 1440) + 1;
// Hours between two times that fall in low-rate hours.
function lowHours(t0, t1, s) {
  let sum = 0;
  for (let k = -1; k < 400; k++) {
    const w = lowWindow(new Date(t0), k, s);
    if (w[0] >= t1) break;
    sum += Math.max(0, Math.min(t1, w[1]) - Math.max(t0, w[0]));
  }
  return sum / 3600000;
}
// How much of a charge was in low-rate hours, 0 to 1. Only the times of two readings are known, so if the charge would fit in the
// low-rate hours between them, it is counted there.
function lowShare(t0, t1, kwh, s) {
  if (!s.lowOn) return 0;
  const hours = (t1 - t0) / 3600000, need = Math.min(hours, kwh / s.chargerKw);
  return need > 0 ? Math.min(1, lowHours(t0, t1, s) / need) : 0;
}

function logCharge(d) { try { const log = readCharges(); if (addReading(log, d, getSet())) writeCharges(log); } catch (e) {} }
const money = (n) => "$" + n.toFixed(2);
function homeCost(list, price) {
  const s = getSet();
  return list.filter((c) => !c.fast).reduce((a, c) => {
    const r = s.plan ? planRates(s, new Date(c.t1)) : s;
    const regular = validChargeAmount(c.homeRate) ? c.homeRate : s.plan ? r.price : price;
    const lp = validChargeAmount(c.lowRate) ? c.lowRate : s.lowOn && r.lowPrice > 0 ? r.lowPrice : regular;
    const low = validChargeAmount(c.homeRate) || s.lowOn ? Math.min(c.kwh, c.low || 0) : 0;
    return a + (low * lp + (c.kwh - low) * regular) * CHARGE_LOSS;
  }, 0);
}
// One month's total as text. back is 0 for this month, 1 for last month.
function monthText(list, back, price, now) {
  const m = new Date(now.getFullYear(), now.getMonth() - back, 1), e = new Date(now.getFullYear(), now.getMonth() - back + 1, 1);
  const in1 = list.filter((c) => c.t1 >= m.getTime() && c.t1 < e.getTime());
  if (!in1.length) return "None recorded";
  const costs = in1.map((c) => sessionCost(c, price)), known = costs.filter((v) => v !== null);
  return "About " + Math.round(in1.reduce((a, c) => a + c.kwh, 0)) + " kWh" + (known.length ? " · " + money(known.reduce((a, v) => a + v, 0)) + (known.length < in1.length ? " + unpriced" : "") : " · cost not set");
}

// ---------- Battery log ----------
// One row per new reading from Kia: [time, main battery %, 12V %, odometer, state, range]. state: 0 unplugged, 1 plugged in, 2 charging.
// Kept in a file on this iPhone. No location, name or vehicle ID.
let BATT_LOG = "niro_battery.json";
const BATT_MAX = 3000;
function battLogPath(fm) { return fm.joinPath(fm.documentsDirectory(), BATT_LOG); }
function readBattery() {
  return NiroUI.read('battery:' + BATT_LOG, () => { try { const fm = FileManager.local(), o = JSON.parse(fm.readString(battLogPath(fm))); return Array.isArray(o) ? o : []; } catch (e) { return []; } });
}
function writeBattery(list) { const fm = FileManager.local(); fm.writeString(battLogPath(fm), JSON.stringify(list)); NiroUI.invalidate('battery:' + BATT_LOG); }
// Adds a reading. Returns true when the log changed.
function addBattery(list, d) {
  const t = Date.parse(d.updated), soc = num(d.soc);
  if (soc === null || isNaN(t)) return false;
  const n = list.length, last = list[n - 1];
  if (last && t <= last[0]) return false;
  const row = [t, soc, num(d.v12), num(d.odo), d.charging === "on" ? 2 : d.plug === "on" ? 1 : 0, num(d.range)];
  const same = (a) => a && a.slice(1).join() === row.slice(1).join();
  if (same(last) && same(list[n - 2])) last[0] = t; // nothing changed: move the end of the flat stretch
  else list.push(row);
  if (list.length > BATT_MAX) list.splice(0, list.length - BATT_MAX);
  return true;
}
function logBattery(d) { try { const l = readBattery(); if (addBattery(l, d)) writeBattery(l); } catch (e) {} }
// Miles driven and energy used, newest first, until enough miles or the start time is reached. Includes climate and parked losses.
// Skipped: stretches that began plugged in or gained charge, and ones too good to be true, because a charge may be hidden in them.
function battUse(list, pack, since, maxMiles) {
  let miles = 0, pct = 0;
  for (let i = list.length - 1; i > 0 && miles < maxMiles; i--) {
    const a = list[i - 1], b = list[i];
    if (a[0] < since) break;
    const drop = a[1] - b[1], mi = a[3] !== null && b[3] !== null ? b[3] - a[3] : null;
    if (mi === null || mi < 0 || a[4] > 0 || drop <= -3 || (drop < 0 && b[4] > 0)) continue;
    if (mi >= 20 && mi > drop / 100 * pack * 7) {
      // The odometer can arrive a reading after the battery level, so judge this stretch together with the one before it.
      const z = list[i - 2], zd = z ? z[1] - b[1] : 0, zm = z && z[3] !== null ? b[3] - z[3] : null;
      if (!z || z[0] < since || z[4] > 0 || z[1] < a[1] || zm === null || zm < mi || zm > zd / 100 * pack * 7) continue;
      miles += zm; pct += zd; i--;
      continue;
    }
    miles += mi; pct += drop;
  }
  return { miles: miles, kwh: pct / 100 * pack, pct: pct };
}
// Miles per kWh over about the last 100 miles, or null until there is enough to go on.
function battEff(list, pack, now) {
  const u = battUse(list, pack, now - 30 * 86400000, 100);
  return u.miles >= 30 && u.pct >= 10 ? { eff: u.miles / u.kwh, miles: u.miles } : null;
}
// The log as plain text, oldest first.
function batteryText(list, pack, now) {
  const z = (n) => String(n).padStart(2, "0"), L = (v, w) => String(v).padEnd(w), e = battEff(list, pack, now.getTime());
  const day = (t) => t.getFullYear() + "-" + z(t.getMonth() + 1) + "-" + z(t.getDate()), tm = (t) => z(t.getHours()) + ":" + z(t.getMinutes());
  const v = (x, u) => (x === null || x === undefined ? "--" : Math.round(x) + u);
  return ["Niro Direct battery log", "Saved " + day(now) + " " + tm(now),
    "Efficiency: " + (e ? "about " + e.eff.toFixed(1) + " mi/kWh over the last " + Math.round(e.miles) + " miles" : "not enough driving yet"),
    "Assumes a " + pack + " kWh battery. The 12V figure is the charge level the car reports, not volts.", "",
    L("Date", 12) + L("Time", 7) + L("Battery", 9) + L("12V", 6) + L("Odometer", 12) + L("Range", 9) + "Status"
  ].concat(list.map((r) => { const t = new Date(r[0]); return L(day(t), 12) + L(tm(t), 7) + L(v(r[1], "%"), 9) + L(v(r[2], "%"), 6) + L(v(r[3], " mi"), 12) + L(v(r[5], " mi"), 9) + ["Unplugged", "Plugged in", "Charging"][r[4]]; })).join("\n") + "\n";
}
// A line from 0 to 100%. pts: [[time, percent]].
function percentChart(pts, from, to, color) {
  const W = 720, H = 210, x0 = 76, x1 = W - 14, y0 = 14, y1 = H - 40, dc = new DrawContext();
  dc.size = new Size(W, H); dc.opaque = false; dc.respectScreenScale = false;
  const X = (t) => x0 + (x1 - x0) * (t - from) / (to - from), Y = (p) => y1 - (y1 - y0) * Math.max(0, Math.min(100, p)) / 100;
  dc.setFont(Font.systemFont(22)); dc.setTextColor(col(P.dim));
  [0, 50, 100].forEach((p) => {
    const g = new Path(); g.move(new Point(x0, Y(p))); g.addLine(new Point(x1, Y(p)));
    dc.addPath(g); dc.setLineWidth(1); dc.setStrokeColor(new Color(FGH, 0.18)); dc.strokePath();
    dc.setTextAlignedRight(); dc.drawTextInRect(p + "%", new Rect(0, Y(p) - 14, x0 - 12, 28));
  });
  const md = (t) => { const q = new Date(t); return (q.getMonth() + 1) + "/" + q.getDate(); };
  dc.setTextAlignedLeft(); dc.drawTextInRect(md(from), new Rect(x0, y1 + 8, 100, 28));
  dc.setTextAlignedRight(); dc.drawTextInRect("Today", new Rect(x1 - 100, y1 + 8, 100, 28));
  const l = new Path();
  pts.forEach((q, i) => { const pt = new Point(X(q[0]), Y(q[1])); if (i) l.addLine(pt); else l.move(pt); });
  dc.addPath(l); dc.setLineWidth(4); dc.setStrokeColor(col(color)); dc.strokePath();
  const e = pts[pts.length - 1]; dc.setFillColor(col(color)); dc.fillEllipse(new Rect(X(e[0]) - 7, Y(e[1]) - 7, 14, 14));
  return dc.getImage();
}

// ---------- Ready-made shortcuts ----------
// iCloud links that open the shortcut in Shortcuts, where the person looks at it and chooses to add it.
const SHORTCUT_CLIMATE = "https://www.icloud.com/shortcuts/69114793349e40d1a1b09e9c9f9ae301";
const SHORTCUT_TIMER = "https://www.icloud.com/shortcuts/6666ff5a41b94062a133c28fffc5f514";

// ---------- App updates ----------
// Runs when the app opens and when tapped, never from widgets or Shortcuts. Reads this app's public GitHub page and sends nothing about you or the car.
const CAR_PICTURES = "https://raw.githubusercontent.com/bobdallama/niro-direct/main/car-pictures/";
const DONATE_URL = "https://ko-fi.com/bobdallama";
const UPDATE_URL = "https://raw.githubusercontent.com/bobdallama/niro-direct/main/";
// Regular versions are in the main folder and betas in the beta folder. Each has a README with a Versions list.
const isBeta = (v) => /-beta\./.test(v);
const verText = (v) => String(v).replace("-beta.", " beta ");
// 1.4-beta.1 is newer than 1.3 and older than 1.4.
function newerVersion(a, b) {
  const parts = (v) => { const [n, beta] = String(v).split("-beta."), p = n.split(".").map(Number); return [p[0] || 0, p[1] || 0, p[2] || 0, beta === undefined ? Infinity : Number(beta)]; };
  const x = parts(a), y = parts(b);
  for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
}
async function updateGet(path) {
  const r = new Request(UPDATE_URL + path.split("/").map(encodeURIComponent).join("/"));
  r.timeoutInterval = 60;
  const t = await r.loadString();
  if (!r.response || r.response.statusCode !== 200) throw new Error("GitHub did not send the file. Try again later.");
  return t;
}
// Versions listed in a folder's README, newest first: [{ v, text, dir }]. dir is "" or "beta/".
async function listVersions(dir) {
  const all = (await updateGet(dir + "README.md")).split("\n").map((l) => l.match(/^- \*\*(\d+(?:\.\d+)+(?:-beta\.\d+)?)\*\*: (.+)$/)).filter(Boolean);
  if (!all.length) throw new Error("Could not read the list of versions.");
  return all.map((m) => ({ v: m[1], text: m[2].replace(/\*\*/g, "").trim(), dir: dir })).sort((a, b) => (newerVersion(a.v, b.v) ? -1 : 1));
}
// Versions newer than this one, newest first. Notes for betas are left out once their regular version is out.
async function findUpdates(withBeta) {
  let all = await listVersions("");
  if (withBeta) { const top = all[0].v; all = all.concat((await listVersions("beta/")).filter((x) => newerVersion(x.v, top))); }
  return all.filter((x) => newerVersion(x.v, APP_VERSION)).sort((a, b) => (newerVersion(a.v, b.v) ? -1 : 1));
}
// Replaces this script's own file, so its name stays the same. Nothing is written until the download has been checked.
async function installUpdate(x) {
  const v = x.v;
  const path = module.filename;
  let fm = FileManager.local();
  if (fm.isFileStoredIniCloud(path)) fm = FileManager.iCloud();
  const old = fm.readString(path);
  if (!old || old.indexOf("const APP_VERSION = ") < 0) throw new Error("Could not find this script's file. Nothing was changed.");
  let code = await updateGet(x.dir + "Niro Direct.js");
  const got = (code.match(/^const APP_VERSION = "([^"]+)"/m) || [])[1];
  if (got !== v) throw new Error("Version " + verText(v) + " is not ready to download yet. Try again in a few minutes.");
  if (code.indexOf("// Variables used by Scriptable.") !== 0 || !/Script\.complete\(\);\s*$/.test(code)) throw new Error("The download was incomplete. Nothing was changed.");
  try { new (Object.getPrototypeOf(async function () {}).constructor)(code); } catch (e) { throw new Error("The download was damaged. Nothing was changed."); }
  saveScript(fm, path, old, code, "The new version could not be saved. If the app does not open, import it again from GitHub.");
}
// Writes a script file and reads it back. If that fails, the old one is put back (or the new file removed).
function saveScript(fm, path, old, code, failText) {
  // Scriptable keeps the script's icon and run settings in this line, so keep the ones on this iPhone.
  const line = /^\/\/ icon-color:.*$/m, mine = old.match(line);
  if (mine) code = code.replace(line, () => mine[0]);
  let saved = false;
  try { fm.writeString(path, code); saved = fm.readString(path) === code; } catch (e) {}
  if (!saved) {
    try { if (old) fm.writeString(path, old); else fm.remove(path); } catch (e) {}
    throw new Error(failText);
  }
}
// Importing the script again makes a copy with a number after its name, which widgets and Shortcuts don't use.
// When that copy is opened, it offers to take the place of "Niro Direct". Returns true if it did.
async function replaceOld() {
  if (!/^Niro Direct[ (-]*\d+\)?$/.test(Script.name())) return false;
  const say = async (t, m, yes) => { const a = new Alert(); a.title = t; a.message = m; if (yes) { a.addAction(yes); a.addCancelAction("Not now"); } else a.addAction("OK"); return (await a.presentAlert()) === 0; };
  try {
    const me = module.filename, to = me.replace(/[^/]+$/, "Niro Direct.js");
    let fm = FileManager.local();
    if (fm.isFileStoredIniCloud(me)) fm = FileManager.iCloud();
    const old = fm.fileExists(to) ? fm.readString(to) : "", code = fm.readString(me);
    if (me === to || !code || (old && old.indexOf("const APP_VERSION = ") < 0)) return false; // not ours to replace
    const was = (old.match(/^const APP_VERSION = "([^"]+)"/m) || [])[1];
    if (was && newerVersion(was, APP_VERSION)) return false; // never go back to an older version from here
    if (!(await say(old ? "Replace the old Niro Direct?" : "Rename this to Niro Direct?", "This copy is named " + Script.name() + ", but widgets and Shortcuts look for Niro Direct." + (old ? " It can take the place of the old one" + (was ? " (version " + verText(was) + ")" : "") + "." : "") + "\n\nYour Kia login and settings stay.", old ? "Replace" : "Rename"))) return false;
    saveScript(fm, to, old, code, "Nothing was changed.");
    let gone = true;
    try { fm.remove(me); } catch (e) { gone = false; }
    await say("Done", "Go back to your list of scripts and open Niro Direct." + (gone ? "" : " You can delete " + Script.name() + "."));
    return true;
  } catch (e) { await say("Could not replace the old copy", String(e && e.message || e)); return false; }
}

// Runs without opening the table, for Shortcuts, the Action Button, Back Tap and Lock Screen controls.
// Parameter (Run Script, or ?action= in the link): lock, togglelock, climate, heat, cool, calendar, nextaddress, status.
// "unlock" is refused, and togglelock only locks. An ?action=unlock link opens the Lock screen, which asks first.
// "calendar" can be followed by a drive time. "nextaddress" gives Shortcuts the next event's address to look that up.
async function headless(act, extra) {
  const out = async (msg) => {
    Script.setShortcutOutput(msg);
    try { const n = new Notification(); n.title = CAR_NAME; n.body = msg; await n.schedule(); } catch (e) {}
  };
  // Any output here is used as an address, so it stays silent when there is no event or something fails.
  if (act === "nextaddress") {
    try {
      const s = getSet(), e = s.calOn ? await nextEvent(s, DRIVE_LOOKAHEAD_MIN, new Date(), true) : null;
      if (e) Script.setShortcutOutput(oneLine(e.loc));
    } catch (err) { console.log(String(err)); }
    return;
  }
  try {
    if (!kget(KK.user) || !kget(KK.pass)) { await out("Open the app once to sign in to Kia."); return; }
    if (act === "status") { const d0 = await kiaStatus(); await out(summary(d0)); return; }
    if (act === "lock" || act === "unlock" || act === "togglelock") {
      // Never unlocks from here: a Shortcut or a link could run without anyone confirming it.
      if (act === "unlock" || (act === "togglelock" && (await kiaStatus()).lock === "locked")) {
        await out((act === "unlock" ? "" : "Already locked. ") + "To unlock, open the app and tap Lock.");
        return;
      }
      const r = await kiaAction("rems/door/lock", "GET", undefined, null, 40000);
      await out(r === "done" ? "Locked ✓" : r === "failed" ? "Kia says the car did not lock." : "Lock sent. No answer from the car yet.");
      return;
    }
    if (act === "climate" || act === "autoclimate" || act === "heat" || act === "cool") {
      const r = await autoClimate(act === "heat" || act === "cool" ? act : "auto", null, null, null, act === "autoclimate");
      if (r.result === "mild") { await out("Skipped climate. It's " + tempText(r.outside) + " outside."); return; }
      await out(r.result === "done" ? "Started " + r.mode + " at " + tempText(r.temp) + " ✓" : r.result === "failed" ? "Kia says the car did not start climate." : "Climate sent (" + r.mode + "). No answer from the car yet.");
      return;
    }
    if (act === "calendar") {
      const s = getSet();
      if (!s.calOn) { await out("Calendar climate is off in the app (Home, Schedules)."); return; }
      const now = new Date(), lead = s.lead || 30, drive = driveMinutes(extra);
      let run = null, e;
      if (drive === null) {
        e = await nextEvent(s, lead + 15, now, true);
        if (!e) { await out("No event to start climate for."); return; }
      } else {
        // Runs several times a day, so it notifies only for the first drive time for an event and when it preheats.
        e = await nextEvent(s, DRIVE_LOOKAHEAD_MIN, now, true);
        if (!e) { Script.setShortcutOutput("No event to start climate for."); return; }
        const first = savedDrives()[e.key] === undefined, plan = drivePlan(e.when, drive, s, now);
        saveDrive(e.key, drive);
        if (!plan.due) {
          if (plan.leaveIn <= 0) { Script.setShortcutOutput("Too late to start climate for " + e.title + "."); return; }
          const w = preheatWindow(e.when, drive, s);
          const msg = e.title + " is a " + drive + " min drive. Start climate " + clock(w.from) + " to " + clock(w.leave) + ", then leave.";
          if (first) {
            let d0 = null;
            try { d0 = await kiaStatus(); } catch (err) { d0 = savedStatus(); }
            await out([msg, rangeWarning(d0 && d0.range, drive), v12Warning(d0 && d0.v12)].filter(Boolean).join(" "));
          } else Script.setShortcutOutput(msg);
          return;
        }
        run = plan.run;
      }
      // Marked first so two runs cannot both start the car. Unmarked if the start fails, so the next run tries again.
      markDone(e.key);
      let r;
      try { r = await autoClimate("auto", null, null, run, true); } catch (err) {
        unmarkDone(e.key);
        if (err && err.notElectric) { const s2 = getSet(); s2.calOn = false; putSet(s2); await out(err.message + " Calendar climate is now off."); return; } // told once, not on every run
        throw new Error(("could not start climate for " + e.title + ". " + String(err && err.message || err) + " " + v12Warning((savedStatus() || {}).v12)).trim()); }
      if (r.result === "failed") unmarkDone(e.key);
      if (r.result === "mild") { await out("Skipped climate for " + e.title + ". It's " + tempText(r.outside) + " outside."); return; }
      const doing = r.mode === "heat" ? "heating" : "cooling", to = (r.mode === "heat" ? "Heating" : "Cooling") + " to " + tempText(r.temp);
      await out(r.result === "done" ? to + " for " + e.title + " ✓" : r.result === "failed" ? ("Kia says the car did not start " + doing + " for " + e.title + ". " + v12Warning(r.v12)).trim() : (to + " sent for " + e.title + ". No answer from the car yet. " + v12Warning(r.v12)).trim());
      return;
    }
    await out("Unknown action: " + act);
  } catch (e) { await out("Failed: " + String(e && e.message || e)); }
}

// ---------- Bundled UK/EU read-only setup ----------
// Original read-only Kia Europe adapter for the documented Pleos owner API.
// Contract reviewed 2026-12-29: document.pleos.ai/en/api-reference/vehicle-data-api
const PleosReadOnly = (() => {
  const ORIGIN='https://api.pleos.ai', SECTIONS=['batteries','powertrains','locations','driving','status'];
  const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
  const numeric=(v,min=0,max=Infinity)=>{
    if(typeof v!=='number' && !(typeof v==='string'&&/^-?\d+(?:\.\d+)?$/.test(v)))return null;
    const n=Number(v);return Number.isFinite(n)&&n>=min&&n<=max?n:null;
  };
  const percent=v=>numeric(v,0,100), bool=v=>typeof v==='boolean'?v:null;
  const oneOf=(v,values)=>values.includes(v)?v:null;
  function timestamp(v){
    if(typeof v!=='string'||!/(Z|[+-]\d{2}:\d{2})$/i.test(v))return null;
    const n=Date.parse(v);
    return Number.isFinite(n)&&n>=946684800000?new Date(n).toISOString():null;
  }
  function freshness(at,now){
    if(!at)return {at:null,ageMinutes:null,state:'unknown'};
    const age=(now-Date.parse(at))/60000;
    return {at,ageMinutes:Math.round(age),state:age < -2?'future':age>10?'stale':'recent'};
  }
  function distance(raw,max=Infinity){
    const value=numeric(raw?.value,0,max),unit=oneOf(raw?.unit,['km','mile','miles','meter','feet']);
    const factor={km:1,mile:1.609344,miles:1.609344,meter:.001,feet:.0003048}[unit];
    return {value,unit,km:value!==null&&factor?value*factor:null};
  }
  function temperature(raw){
    const value=numeric(raw?.value,-100,100),unit=oneOf(raw?.unit,['C','F']);
    return value!==null&&unit?{celsius:unit==='C'?value:(value-32)*5/9,sourceValue:value,sourceUnit:unit}:{celsius:null,sourceValue:null,sourceUnit:null};
  }
  function normalize(section,data,now=Date.now()){
    if(!object(data))throw failure('shape','Unexpected Pleos response.');
    const observed=freshness(timestamp(data.timestamp),now);
    if(section==='batteries'){
      const charge=object(data.charge)?data.charge:{},target=charge.targetStateOfCharge||{};
      return {observed,soc:percent(charge.stateOfCharge),plug:oneOf(charge.plugin,['connected','disconnected','invalid']),
        charging:bool(charge.charging),chargingState:oneOf(charge.status,['notCharging','charging','fastCharging','v2lOperating','v2lStop','v2xOperating','reservedCharging','wirelessCharging']),
        targetAC:percent(target.standard),targetDC:percent(target.quick),remainingMinutes:numeric(charge.remainTime,0,65535)};
      // batteryCapacity is intentionally unused: the reviewed contract gives no unit.
    }
    if(section==='powertrains'){
      const rows=Array.isArray(data.distanceToEmpties)?data.distanceToEmpties:[];
      const range=rows.find(r=>object(r)&&r.type==='EV');
      return {observed,range:distance(range,4095)};
    }
    if(section==='locations'){
      const l=object(data.location)?data.location:{},type=numeric(l.type,0,2);
      const lat=numeric(l.latitude,-90,90),lon=numeric(l.longitude,-180,180);
      const usable=type===0&&lat!==null&&lon!==null;
      return {observed,coordinateType:type,latitude:usable?lat:null,longitude:usable?lon:null,wgs84:usable};
    }
    if(section==='driving'){
      return {observed,odometer:distance(data.odometer,16777214),ignition:oneOf(data.ignition?.status,['on','off']),
        parked:bool(data.transmission?.parkingPosition)};
    }
    if(section==='status'){
      const doors=Array.isArray(data.doors)?data.doors.slice(0,2):[];
      return {observed,doors:doors.map(row=>({left:oneOf(row?.left,['open','closed','locked']),right:oneOf(row?.right,['open','closed','locked'])})),
        hood:oneOf(data.hood,['open','closed']),trunk:oneOf(data.trunk,['open','closed']),
        climate:oneOf(data.climateControl?.status,['on','off']),cabin:temperature(data.climateControl?.temperature),
        outside:temperature(data.outsideTemperature)};
    }
    throw failure('route','This read is not supported.');
  }
  function failure(kind,message,status=null,code=null){
    const e=new Error(message);e.kind=kind;e.status=status;e.code=code;return e;
  }
  function safeError(e){
    return {kind:['auth','denied','rate','missing','network','shape','api','http','route','wait'].includes(e?.kind)?e.kind:'unknown',
      status:typeof e?.status==='number'?e.status:null,code:typeof e?.code==='string'&&/^\d{3,6}$/.test(e.code)?e.code:null};
  }
  function allowed(method,path){
    const history=path.match(/^\/v1\/vehicles\/[A-Z0-9]{17}\/driving\/data\?startDate=(\d{8})&endDate=(\d{8})&zoneId=UTC$/);
    if(method==='GET'&&history)return !!tripRange(history[1],history[2]);
    return method==='POST'&&path==='/v1/auth/personal-token' ||
      method==='GET'&&(path==='/v1/vehicles/consent'||/^\/v1\/vehicles\/[A-Z0-9]{17}\/(batteries|powertrains|locations|driving|status)$/.test(path));
  }
  function tripRange(start,end){
    const date=s=>{
      if(typeof s!=='string'||!/^\d{8}$/.test(s))return null;
      const iso=s.slice(0,4)+'-'+s.slice(4,6)+'-'+s.slice(6,8),n=Date.parse(iso+'T00:00:00Z');
      return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===iso?n:null;
    };
    const a=date(start),b=date(end);return a!==null&&b!==null&&a<=b&&b-a<=6*86400000?{start,end}:null;
  }
  function normalizeTrips(data){
    if(!object(data)||!Array.isArray(data.trips)||data.trips.length>2000)throw failure('shape','Unexpected trip-data response.');
    const trips=[],seen=new Set();let skipped=0;
    for(const raw of data.trips){
      const start=timestamp(raw?.triggerStartTime);if(!start||seen.has(start)){skipped++;continue;}seen.add(start);
      const durationMs=numeric(raw.tripLength,0,7*86400000),all=raw.odometer?.value;
      let sampledKm=null,firstKm=null,lastKm=null;
      if(Array.isArray(all)&&all.length>=2&&all.length<=100000&&all.every(v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=1677721.4)&&all.every((v,i)=>!i||v>=all[i-1])){
        firstKm=all[0];lastKm=all[all.length-1];sampledKm=lastKm-firstKm;
      }
      trips.push({start,durationMs,end:durationMs===null?null:new Date(Date.parse(start)+durationMs).toISOString(),firstKm,lastKm,sampledKm});
    }
    return {trips:trips.sort((a,b)=>a.start.localeCompare(b.start)),skipped};
  }
  class Client{
    constructor(transport,now=()=>Date.now()){
      this.transport=transport;this.now=now;this.clear();
    }
    clear(){this.token=null;this.ownerId=null;this.vehicles=[];this.selected=null;this.nextRefreshAt=0;this.nextTripAt=0;}
    async request(method,path,body){
      if(!allowed(method,path))throw failure('route','This tester only supports documented status reads.');
      const headers={'Accept':'application/json','Content-Type':'application/json','Brand':'kia'};
      if(path!=='/v1/auth/personal-token'){
        if(!this.token)throw failure('auth','Connect with your Pleos key first.');
        headers.Authorization='Bearer '+this.token;
      }
      let r;
      try{r=await this.transport({url:ORIGIN+path,method,headers,body});}
      catch(_){throw failure('network','Could not reach Pleos. Check your connection and try later.');}
      const code=String(r.body?.error?.code??r.body?.meta?.code??'');
      const safeCode=/^\d{3,6}$/.test(code)?code:null;
      if(r.status===401){this.clear();throw failure('auth','Pleos rejected this key or token. Reconnect or check key expiry/revocation.',401,safeCode);}
      if(r.status===403)throw failure('denied','Pleos denied access to this read. Check account permissions.',403,safeCode);
      if(r.status===429){this.nextRefreshAt=Math.max(this.nextRefreshAt,this.now()+60000);throw failure('rate','Pleos rate limited this request. Wait and try later.',429,safeCode);}
      if(r.status===404)throw failure('missing','This read is not available for this vehicle.',404,safeCode);
      if(r.status!==200)throw failure('http','Pleos returned HTTP '+Number(r.status)+'.',r.status,safeCode);
      const b=r.body,success=b?.meta?.success;
      if(!object(b)||b.error||!(success===true||success==='true')||Number(b.meta.code)!==200||!object(b.data))
        throw failure('api','Pleos did not return a successful data response.',r.status,safeCode);
      return b.data;
    }
    async connect(clientId,clientSecret){
      this.clear();
      if(typeof clientId!=='string'||!clientId.trim()||clientId.length>512||typeof clientSecret!=='string'||!clientSecret.trim()||clientSecret.length>4096)
        throw failure('auth','Enter your Pleos My Vehicle Client ID and Client Secret.');
      try{
        const data=await this.request('POST','/v1/auth/personal-token',{clientId:clientId.trim(),clientSecret:clientSecret.trim()});
        if(typeof data.accessToken!=='string'||!data.accessToken||/[\r\n]/.test(data.accessToken))
          throw failure('auth','Pleos returned no usable access token.');
        this.token=data.accessToken;
        await this.listVehicles();
        this.ownerId=clientId.trim();
        return this.vehicles;
      }catch(e){this.clear();throw e;}
    }
    async listVehicles(){
      const data=await this.request('GET','/v1/vehicles/consent');
      if(!Array.isArray(data.vehicles))throw failure('shape','Pleos returned an unexpected vehicle list.');
      const seen=new Set(),vehicles=[];
      for(const v of data.vehicles){
        if(!object(v)||typeof v.vin!=='string'||!/^[A-Z0-9]{17}$/.test(v.vin)||seen.has(v.vin))continue;
        seen.add(v.vin);
        const label=typeof v.nickname==='string'&&v.nickname.trim()?v.nickname:typeof v.sellname==='string'?v.sellname:'Kia';
        vehicles.push({vin:v.vin,label:label.slice(0,100),model:typeof v.sellname==='string'?v.sellname.slice(0,100):'',type:typeof v.type==='string'?v.type:'UNKNOWN'});
      }
      this.vehicles=vehicles;
      if(this.selected&&!vehicles.some(v=>v.vin===this.selected))this.selected=null;
      return vehicles;
    }
    select(vin){
      if(!this.vehicles.some(v=>v.vin===vin))throw failure('auth','Select a vehicle returned by this Pleos account.');
      this.selected=vin;
    }
    async fetchTrips(start,end){
      if(!tripRange(start,end))throw failure('route','Choose at most seven UTC calendar days.');
      if(!this.selected||!this.token)throw failure('auth','Connect and select a vehicle first.');
      if(this.now()<this.nextTripAt)throw failure('wait','Wait one minute between trip imports.');
      const vin=this.selected;this.nextTripAt=this.now()+60000;
      await this.listVehicles();
      if(this.selected!==vin||!this.token)throw failure('auth','Vehicle selection changed. Reconnect first.');
      const data=await this.request('GET','/v1/vehicles/'+vin+'/driving/data?startDate='+start+'&endDate='+end+'&zoneId=UTC');
      if(this.selected!==vin||!this.token)throw failure('auth','Vehicle selection changed. Nothing was imported.');
      const result=normalizeTrips(data),inRange=t=>{const day=t.start.slice(0,10).replace(/-/g,'');return day>=start&&day<=end;};
      const trips=result.trips.filter(inRange);return {trips,skipped:result.skipped+result.trips.length-trips.length};
    }
    async refresh(mode='status'){
      if(!this.selected||!this.token)throw failure('auth','Connect and select a vehicle first.');
      if(this.now()<this.nextRefreshAt)throw failure('wait','Wait one minute between tester refreshes.');
      const vin=this.selected;
      // A local anti-double-tap interval, not a claim about Pleos's quota.
      this.nextRefreshAt=this.now()+60000;
      await this.listVehicles();
      if(!this.vehicles.some(v=>v.vin===vin))throw failure('auth','The selected vehicle is no longer in this account.');
      const snapshot={provider:'pleos-kia-europe',version:'0.1.0',fetchedAt:new Date(this.now()).toISOString(),sections:{}};
      const reads=mode==='widget'?['batteries','powertrains']:SECTIONS;
      for(let i=0;i<reads.length;i++){
        const section=reads[i];
        try{snapshot.sections[section]={available:true,value:normalize(section,await this.request('GET','/v1/vehicles/'+vin+'/'+section),this.now())};}
        catch(e){
          if(e.kind==='auth')throw e;
          snapshot.sections[section]={available:false,error:safeError(e)};
          if(e.kind==='rate'){
            for(const rest of reads.slice(i+1))snapshot.sections[rest]={available:false,error:{kind:'not-requested',status:null,code:null}};
            break;
          }
        }
      }
      return snapshot;
    }
  }
  function redactedSummary(snapshot){
    // Explicit allowlist: no VIN, name, key, token, GPS coordinates or raw bodies.
    if(!snapshot)return 'No result yet.';
    const sections={};
    for(const key of SECTIONS){
      const s=snapshot.sections[key];
      sections[key]=s?.available?{available:true,observed:s.value.observed}:{available:false,error:s?.error||null};
    }
    return JSON.stringify({tester:'Niro Direct UK/EU 0.1.0',provider:'pleos-kia-europe',fetchedAt:snapshot.fetchedAt,
      sections,charging:snapshot.sections.batteries?.available?{
        soc:snapshot.sections.batteries.value.soc,charging:snapshot.sections.batteries.value.charging,
        targetAC:snapshot.sections.batteries.value.targetAC,targetDC:snapshot.sections.batteries.value.targetDC}:null},null,2);
  }
  return {Client,normalize,freshness,distance,redactedSummary,safeError,tripRange,normalizeTrips};
})();

// Separate UK/EU tester: does not use or change Niro Direct's account/history.
const PLEOS_TEST_KEY='niro-direct.pleos-kia-europe.tester.v1';
async function pleosTransport(input){
  const r=new Request(input.url);r.method=input.method;r.headers=input.headers;r.timeoutInterval=typeof input.timeoutSeconds==='number'&&Number.isFinite(input.timeoutSeconds)?Math.max(1,Math.min(30,input.timeoutSeconds)):30;r.onRedirect=()=>null;
  if(input.body!==undefined)r.body=JSON.stringify(input.body);
  const text=await r.loadString();let body;try{body=JSON.parse(text);}catch(_){body=null;}
  return {status:r.response.statusCode,body};
}
async function pleosNote(title,message){const a=new Alert();a.title=title;a.message=message;a.addAction('OK');await a.presentAlert();}
const pleosValue=(v,suffix='')=>v===null||v===undefined?'Not supplied':String(v)+suffix;
function pleosObserved(s){
  if(!s?.available)return 'Unavailable ('+(s?.error?.kind||'unknown')+')';
  const o=s.value.observed;
  return o.at?o.at+' · '+o.state+(o.ageMinutes!==null?' · '+Math.abs(o.ageMinutes)+(o.ageMinutes<0?' min ahead':' min old'):''):'Vehicle timestamp not supplied';
}
async function pleosShow(snapshot,miles){
  const s=snapshot.sections,b=s.batteries?.value;
  const distance=d=>d?.km===null||d?.km===undefined?'Not supplied':(miles?d.km/1.609344:d.km).toFixed(1)+(miles?' mi':' km');
  const lines=['Read-only · fetched '+snapshot.fetchedAt];
  if(b)lines.push('Battery: '+pleosValue(b.soc,'%'),'Plug: '+pleosValue(b.plug),'Charging: '+pleosValue(b.charging),
    'State: '+pleosValue(b.chargingState),'AC target: '+pleosValue(b.targetAC,'%'),'DC target: '+pleosValue(b.targetDC,'%'),
    'Reported time remaining: '+pleosValue(b.remainingMinutes,' min'));
  else lines.push('Charging: '+pleosObserved(s.batteries));
  lines.push('Battery data: '+pleosObserved(s.batteries));
  lines.push('EV range: '+distance(s.powertrains?.value?.range),'Range data: '+pleosObserved(s.powertrains),
    'Odometer: '+distance(s.driving?.value?.odometer),'Ignition: '+pleosValue(s.driving?.value?.ignition),'Parked: '+pleosValue(s.driving?.value?.parked),'Driving data: '+pleosObserved(s.driving),
    'Location: '+(s.locations?.value?.wgs84?'Available (WGS84)':s.locations?.available?'No usable WGS84 position':pleosObserved(s.locations)),
    'Location data: '+pleosObserved(s.locations));
  const status=s.status?.value;
  if(status){
    const doors=status.doors.flatMap((row,i)=>[(i?'Rear':'Front')+' left: '+pleosValue(row.left),(i?'Rear':'Front')+' right: '+pleosValue(row.right)]);
    lines.push(...doors,'Hood: '+pleosValue(status.hood),'Trunk: '+pleosValue(status.trunk),'Climate: '+pleosValue(status.climate),'Outside: '+pleosValue(status.outside.celsius===null?null:Math.round(status.outside.celsius*10)/10,' °C'));
  }
  lines.push('Status data: '+pleosObserved(s.status));
  await pleosNote('UK/EU vehicle reading',lines.join('\n'));
}
async function pleosMain(options={}){
  const client=new PleosReadOnly.Client(pleosTransport);let last=null,miles=false;
  let saved=null;
  if(Keychain.contains(PLEOS_TEST_KEY)){
    try{const data=JSON.parse(Keychain.get(PLEOS_TEST_KEY));if(typeof data.clientId==='string'&&typeof data.clientSecret==='string')saved=data;else Keychain.remove(PLEOS_TEST_KEY);}
    catch(_){Keychain.remove(PLEOS_TEST_KEY);}
  }
  let startConnect=options.startConnect===true;
  while(true){
    const a=new Alert();a.title=options.embedded?'Niro Direct · UK/Europe (read-only test)':'Niro Direct UK/EU Test 0.1.0';
    a.message=options.dashboard?'Official Pleos owner-key API · read-only. Connect to open the dashboard. Driving tests trip-summary imports; More has optional live-data widgets. Vehicle controls remain unavailable.':'Official Pleos owner-key API · read-only. Status is the latest data Kia supplied, not a request to wake the car. No controls, costs or history imports. Manual refresh only.';
    a.addAction(saved?'Connect with saved Pleos key':'Connect with Pleos key');
    a.addAction('Use a different Pleos key');a.addAction('Select vehicle');a.addAction('Refresh status');
    a.addAction('View last result');a.addAction('Show last reported location');a.addAction('Copy redacted test summary');
    a.addAction('Distance units: '+(miles?'miles':'km'));a.addAction('How to get a Pleos key');
    a.addDestructiveAction('Forget tester credentials');
    if(options.allowRegionSwitch)a.addAction('Change account region');
    a.addCancelAction('Done');
    const choice=startConnect?(startConnect=false,0):await a.presentSheet();if(choice<0)break;
    try{
      if(choice===0||choice===1){
        let credentials=choice===0?saved:null,remember=!!credentials;
        if(!credentials){
          const key=new Alert();key.title='Pleos owner API key';
          key.message='Use the Kia Client ID and Client Secret from Pleos → My Vehicle Data API. Do not enter your Kia password. Enter these only on your phone, not in chat.';
          key.addTextField('Client ID');key.addSecureTextField('Client Secret');
          key.addAction('Connect once');key.addAction('Connect & remember');key.addCancelAction('Cancel');
          const answer=await key.presentAlert();if(answer<0)continue;
          credentials={clientId:key.textFieldValue(0).trim(),clientSecret:key.textFieldValue(1).trim()};remember=answer===1;
        }
        // A changed key removes the old selection/result and remembered key.
        // Retain the same saved key across a temporary connection failure.
        const sameSaved=choice===0&&credentials===saved;
        client.clear();last=null;
        if(!sameSaved){saved=null;if(typeof pleosForgetWidgets==='function')pleosForgetWidgets();if(Keychain.contains(PLEOS_TEST_KEY))Keychain.remove(PLEOS_TEST_KEY);}
        const vehicles=await client.connect(credentials.clientId,credentials.clientSecret);
        if(remember){Keychain.set(PLEOS_TEST_KEY,JSON.stringify(credentials));saved=credentials;}
        if(!vehicles.length){await pleosNote('No vehicles returned','Confirm the vehicle was linked to the Kia account when this Pleos key was issued. A later-added vehicle can require reissuing the key.');continue;}
        const pick=new Alert();pick.title='Select Kia';
        for(const v of vehicles)pick.addAction(v.label+' · …'+v.vin.slice(-4));pick.addCancelAction('Cancel');
        const i=options.dashboard&&vehicles.length===1?0:await pick.presentSheet();
        if(i>=0){
          client.select(vehicles[i].vin);
          if(options.dashboard){
            const result=await pleosDashboard(client,{miles});
            if(result==='account')continue;
            return result;
          }
        }
      }else if(choice===2){
        const vehicles=await client.listVehicles(),pick=new Alert();pick.title='Select Kia';
        if(!vehicles.length){await pleosNote('No vehicles','No vehicles returned by this key.');continue;}
        for(const v of vehicles)pick.addAction(v.label+' · …'+v.vin.slice(-4));pick.addCancelAction('Cancel');
        const i=await pick.presentSheet();if(i>=0){
          client.select(vehicles[i].vin);last=null;
          if(options.dashboard){const result=await pleosDashboard(client,{miles});if(result==='account')continue;return result;}
        }
      }else if(choice===3){last=await client.refresh();await pleosShow(last,miles);
      }else if(choice===4){if(last)await pleosShow(last,miles);else await pleosNote('No result','Connect, select a vehicle and refresh first.');
      }else if(choice===5){
        const l=last?.sections.locations;
        if(!l?.available||!l.value.wgs84){await pleosNote('Location unavailable','No usable WGS84 position in the last result.');continue;}
        await pleosNote('Last reported location',l.value.latitude+', '+l.value.longitude+'\n'+pleosObserved(l)+'\nThis is the last vehicle report, not your phone location.');
      }else if(choice===6){
        if(!last){await pleosNote('No result','Refresh first.');continue;}
        Pasteboard.copy(PleosReadOnly.redactedSummary(last));await pleosNote('Copied','The test summary excludes API keys, tokens, VIN, vehicle name and GPS coordinates. Review it before sharing.');
      }else if(choice===7){miles=!miles;
      }else if(choice===8){
        const help=new Alert();help.title='Get your Kia owner key';
        help.message='Eligible UK/European owners: sign in to Pleos Playground → Workspace → My Vehicle Data API → Kia. Issue your own key using the manufacturer sign-in there. This tester needs that key, not your Kia password. No signup is done automatically.';
        help.addAction('Open official instructions');help.addCancelAction('Close');
        if(await help.presentAlert()===0)Safari.open('https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/request-my-vehicle-api-key');
      }else if(choice===9){
        if(typeof pleosForgetWidgets==='function')pleosForgetWidgets();
        client.clear();last=null;saved=null;if(Keychain.contains(PLEOS_TEST_KEY))Keychain.remove(PLEOS_TEST_KEY);
        await pleosNote('Forgot tester credentials','Local tester credentials removed. To revoke the key itself, use Pleos. Niro Direct settings and history are unchanged.');
      }else if(choice===10&&options.allowRegionSwitch){
        client.clear();last=null;return 'switch-region';
      }
    }catch(e){await pleosNote('UK/EU tester',e.message||'Test failed.');}
  }
}

// UK/EU presentation uses only this run's Pleos snapshot. No legacy account,
// cache, battery/trip log, weather lookup or command helper is read or written.
function pleosDashboardModel(snapshot,vehicle,miles=false,now=Date.now()){
  const sections=snapshot?.sections||{};
  const get=k=>sections[k]?.available?sections[k].value:null;
  const b=get('batteries'),p=get('powertrains'),d=get('driving'),s=get('status'),l=get('locations');
  const value=(v,unit='')=>v===null||v===undefined?'Not supplied':String(v)+unit;
  const distance=v=>v?.km===null||v?.km===undefined?'Not supplied':(miles?v.km/1.609344:v.km).toFixed(1)+(miles?' mi':' km');
  const temp=v=>v?.celsius===null||v?.celsius===undefined?'Not supplied':Number(v.celsius.toFixed(1))+' °C';
  const observed=k=>{
    const part=sections[k];
    if(!part)return 'No reading yet';
    if(!part.available)return 'Unavailable · '+(part.error?.kind||'unknown');
    const f=PleosReadOnly.freshness(part.value.observed?.at,now);
    return f.at?f.at+' · '+f.state:'Vehicle timestamp not supplied';
  };
  const charge=b?.charging===true?'Charging':b?.charging===false?'Not charging':'Not supplied';
  const plug=b?.plug==='connected'?'Plugged in':b?.plug==='disconnected'?'Unplugged':'Not supplied';
  const doors=(s?.doors||[]).flatMap((r,i)=>[[(i?'Rear':'Front')+' left door',value(r.left)],[(i?'Rear':'Front')+' right door',value(r.right)]]);
  return {name:vehicle?.label||'My Kia',model:vehicle?.model||'',soc:b?.soc??null,charging:b?.charging??null,
    fetchedAt:snapshot?.fetchedAt||null,hasSnapshot:!!snapshot,
    home:[['Battery',value(b?.soc,'%')],['EV range',distance(p?.range)],['Charging',charge],['Plug',plug],['Odometer',distance(d?.odometer)],['Outside',temp(s?.outside)]],
    charge:[['Charging',charge],['Plug',plug],['Reported state',value(b?.chargingState)],['AC charge limit',value(b?.targetAC,'%')],['DC charge limit',value(b?.targetDC,'%')],['Reported time remaining',value(b?.remainingMinutes,' min')]],
    climate:[['Climate',value(s?.climate)],['Reported cabin target',temp(s?.cabin)],['Outside',temp(s?.outside)]],
    status:[...doors,['Hood',value(s?.hood)],['Trunk',value(s?.trunk)],['Ignition',value(d?.ignition)],['Parked',value(d?.parked)],['Odometer',distance(d?.odometer)]],
    location:l?.wgs84?{latitude:l.latitude,longitude:l.longitude}:null,
    locationText:l?.wgs84?'Last reported position available':l?'No usable WGS84 position':'Not supplied',observed};
}

async function pleosDashboard(client,options={}){
  const table=new UITable();table.showSeparators=false;
  const vehicle=client.vehicles.find(v=>v.vin===client.selected);
  let snapshot=null,tab='home',busy=false,closed=false,message='',exit=null,miles=options.miles===true,tripPage=0;
  const drawers={car:niro=>Image.fromData(Data.fromBase64String(niro?CAR_B64S.white:LOGO_B64)),bar:(soc,charging)=>{
    const dc=new DrawContext();dc.size=new Size(340,9);dc.opaque=false;dc.respectScreenScale=true;
    dc.setFillColor(col(P.dim,.25));dc.fillRect(new Rect(0,0,340,9));
    dc.setFillColor(socColor(soc,{charging:charging===true?'on':'off'}));dc.fillRect(new Rect(0,0,340*soc/100,9));return dc.getImage();
  }};
  const imageCache=typeof NiroUI!=='undefined'?NiroUI.images(drawers,()=>[client.ownerId,client.selected,IS_LIGHT,P],3):{get:(name,args)=>drawers[name](...args),clear(){}};
  const add=row=>{row.dismissOnSelect=false;row.backgroundColor=col(IS_LIGHT?'#f2f2f7':'#1c1c1e');table.addRow(row);return row;};
  const text=(title,sub='',size=15,color=P.text)=>{
    const row=new UITableRow();row.height=sub?64:44;
    const cell=row.addText(String(title),String(sub));cell.titleFont=Font.systemFont(size);cell.titleColor=col(color);
    cell.subtitleFont=Font.systemFont(12);cell.subtitleColor=col(P.dim);add(row);return row;
  };
  const heading=(title,sub='')=>{const row=text(title,sub,21);return row;};
  const action=(title,sub,fn,dismiss=false)=>{
    const row=text(title,sub,16,P.cyan);row.dismissOnSelect=dismiss;
    row.onSelect=async()=>{if(closed||busy)return;try{await fn();}catch(_){if(!closed)await pleosNote('Niro Direct','The action could not be completed. Try again.');}};return row;
  };
  const kv=(label,val)=>{
    const row=new UITableRow();row.height=44;
    const a=row.addText(label);a.titleFont=Font.systemFont(15);a.titleColor=col(P.dim);a.widthWeight=48;
    const b=row.addText(val);b.titleFont=Font.semiboldSystemFont(15);b.titleColor=col(P.text);b.rightAligned();b.widthWeight=52;add(row);
  };
  const source=(label,id,m)=>text(label,m.observed(id),12,P.dim);
  const open=name=>{tab=name;build();};
  const refresh=async()=>{
    if(busy||closed)return;busy=true;message='Getting Kia’s reported data…';build();
    try{const result=await client.refresh();if(!closed){snapshot=result;message='';if(typeof pleosUpdateWidgetCache==='function')pleosUpdateWidgetCache(client,result,miles);}}
    catch(e){if(!closed){if(e.kind==='auth')snapshot=null;message=(e.kind==='auth'?'Reconnect through More → Connection tools. ':snapshot?'Refresh failed; previous readings remain below. ':'')+(e.message||'Refresh failed.');}}
    finally{busy=false;if(!closed)build();}
  };
  const update=async()=>{
    busy=true;build();
    try{
      const versions=await findUpdates(true);if(closed)return;
      if(!versions.length){await pleosNote('Up to date','Niro Direct '+verText(APP_VERSION)+' is the latest available version.');return;}
      const next=versions[0],a=new Alert();a.title='Install '+verText(next.v)+'?';a.message=next.text+'\nYour saved account key stays.';
      a.addAction('Install');a.addCancelAction('Cancel');
      if(await a.presentAlert()===0&&!closed){await installUpdate(next);if(!closed)await pleosNote('Update installed','Close and reopen Niro Direct to use the new version.');}
    }catch(_){if(!closed)await pleosNote('Update unavailable','Could not check or install the update. Try again later.');}
    finally{busy=false;if(!closed)build();}
  };
  const importHistory=async()=>{
    const pick=new Alert();pick.title='Import Pleos trips';pick.message='Import up to seven UTC calendar days. Saves trip summaries for this account and vehicle on this phone. Odometer spans are sampled changes, not guaranteed full-trip distance. No energy or efficiency is inferred.';
    pick.addAction('Last seven days');pick.addAction('Previous seven days');pick.addAction('Choose dates');pick.addCancelAction('Cancel');
    const choice=await pick.presentSheet();if(choice<0||closed)return;
    let range=pleosRecentTripRange(Date.now()-(choice===1?7*86400000:0));
    if(choice===2){
      const a=new Alert();a.title='UTC date range';a.message='Use YYYYMMDD. At most seven calendar days including both dates.';
      a.addTextField('Start',range.start);a.addTextField('End',range.end);a.addAction('Import');a.addCancelAction('Cancel');
      if(await a.presentAlert()<0||closed)return;range={start:a.textFieldValue(0).trim(),end:a.textFieldValue(1).trim()};
    }
    if(!PleosReadOnly.tripRange(range.start,range.end)){await pleosNote('Invalid dates','Choose at most seven UTC calendar days in YYYYMMDD format.');return;}
    busy=true;message='Importing Pleos operation data…';build();
    try{
      const result=await client.fetchTrips(range.start,range.end);if(closed)return;
      const saved=pleosSaveTrips(client,result.trips);tripPage=0;
      message=result.trips.length?'Imported '+result.trips.length+' trip summaries · '+saved.length+' saved'+(result.skipped?' · '+result.skipped+' skipped':''): 'No trip data returned for those dates. Saved trips remain.';
    }catch(e){if(!closed)message=e.code==='4045'?'No trip data available. Check connected-service/ePrivacy settings and try another date range. Saved trips remain.':'Trip import failed. Saved trips remain. '+(e.message||'Try again later.');}
    finally{busy=false;if(!closed)build();}
  };
  const build=()=>{
    if(closed)return;table.removeAllRows();const m=pleosDashboardModel(snapshot,vehicle,miles);
    if(tab!=='home')action('‹ Back','',()=>open('home'));
    heading(tab==='home'?m.name:{charge:'Charge',climate:'Climate',status:'Vehicle status',driving:'Driving',more:'More'}[tab], 'UK/Europe · read-only');
    if(message)text(message,'',13,P.amber);
    if(tab==='home'||tab==='charge'){
      if(tab==='home'||m.charging!==true){
        try{
          const niro=/niro/i.test(m.model),row=new UITableRow();row.height=niro?150:85;
          row.addImage(imageCache.get('car',[niro])).centerAligned();add(row);
          if(niro)text('Niro illustration','',11,P.dim);
        }catch(_){} // Missing artwork must not hide readings.
      }
      const row=new UITableRow();row.height=76;
      const cell=row.addText(m.soc===null?'—':m.soc+'%');cell.titleFont=Font.boldSystemFont(54);
      cell.titleColor=socColor(m.soc,{charging:m.charging===true?'on':'off'});add(row);
      if(m.soc!==null){
        const bar=new UITableRow();bar.height=24;bar.addImage(imageCache.get('bar',[m.soc,m.charging])).centerAligned();add(bar);
      }
      source('Battery data','batteries',m);
    }
    if(tab==='home'){
      for(const pair of m.home.slice(1))kv(...pair);
      source('Range data','powertrains',m);source('Driving data','driving',m);source('Status data','status',m);
      action('Charge','Battery, reported limits and charging status',()=>open('charge'));
      action('Climate','Reported state and temperatures',()=>open('climate'));
      action('Vehicle status','Doors, ignition, odometer and last position',()=>open('status'));
      action('Driving','Import trip summaries from Pleos',()=>open('driving'));
      action('More','Connection, units, data sources and updates',()=>open('more'));
    }else if(tab==='charge'){
      for(const pair of m.charge)kv(...pair);
      text('Charging controls unavailable','This owner-data connection cannot start/stop charging or change limits.',13,P.dim);
      text('Session history and efficiency unavailable','No imported sessions, costs, power or battery logs are supplied by this dashboard.',13,P.dim);
    }else if(tab==='climate'){
      for(const pair of m.climate)kv(...pair);source('Status data','status',m);
      text('Climate controls unavailable','Reported values only. This connection cannot start or stop climate.',13,P.dim);
    }else if(tab==='status'){
      for(const pair of m.status)kv(...pair);source('Status data','status',m);source('Driving data','driving',m);
      text('Door controls unavailable','A closed door is not proof that it is locked.',13,P.dim);
      kv('Location',m.locationText);source('Location data','locations',m);
      if(m.location)action('Show last reported position','Coordinates stay on your phone; no map opens.',()=>pleosNote('Last reported position',m.location.latitude+', '+m.location.longitude+'\n'+m.observed('locations')));
    }else if(tab==='driving'){
      action('Get trips','Choose up to seven UTC calendar days',importHistory);
      const trips=pleosReadTrips(client),from=tripPage*25;
      text('Saved trip summaries',trips.length+' retained for this account and vehicle · latest 500 maximum',13,P.dim);
      for(const t of trips.slice(from,from+25)){
        const km=t.sampledKm,dist=km===null||km===undefined?'Sampled distance unavailable':(miles?km/1.609344:km).toFixed(1)+(miles?' mi':' km')+' sampled odometer change';
        const duration=t.durationMs===null?'Duration not supplied':t.durationMs<60000?Math.round(t.durationMs/1000)+' s reported':Math.round(t.durationMs/60000)+' min reported';
        text(t.start,dist+' · '+duration,15);
      }
      if(from+25<trips.length)action('Older trips','',()=>{tripPage++;build();});
      if(tripPage)action('Newer trips','',()=>{tripPage--;build();});
      text('About these trips','Distance is the first-to-last reported odometer span. Missing or decreasing samples stay unknown. Energy, efficiency and routes are not supplied.',12,P.dim);
      if(trips.length)action('Clear imported trips','Only removes this account/vehicle’s Pleos summaries',async()=>{
        const a=new Alert();a.title='Clear these trips?';a.message='This cannot be undone.';a.addDestructiveAction('Clear');a.addCancelAction('Cancel');
        if(await a.presentAlert()===0&&!closed){Keychain.set(pleosTripKey(client),'[]');tripPage=0;build();}
      });
    }else{
      text('Niro Direct '+verText(APP_VERSION),'Official Pleos owner-data connection · no vehicle wake requests',15);
      action('Distance units: '+(miles?'miles':'km'),'Changes display only',()=>{miles=!miles;build();});
      action('Connection tools','Reconnect, select a vehicle, manage or forget the Pleos key',()=>{exit='account';},true);
      action('Live widgets','Enable or disable background status reads for this vehicle',()=>pleosConfigureWidgets(client,snapshot,miles));
      action('Change account region','Existing account settings and history stay saved',()=>{exit='switch-region';},true);
      action('Check for updates','Includes new beta versions',update);
      if(snapshot)action('Copy redacted test summary','Excludes names, VIN, GPS, credentials and raw responses',async()=>{Pasteboard.copy(PleosReadOnly.redactedSummary(snapshot));await pleosNote('Copied','Review the redacted summary before sharing.');});
      for(const [id,label]of [['batteries','Battery'],['powertrains','Range'],['driving','Driving'],['status','Status'],['locations','Location']])source(label+' data',id,m);
    }
    action(busy?'Refreshing…':'Refresh','Reads reported status without waking the car. At least one minute between reads.',refresh);
    if(m.fetchedAt)text('Last fetched',m.fetchedAt+' · each section has its own vehicle timestamp',12,P.dim);
    table.reload();
  };
  // One initial status read after explicit connection; no timer/background polling.
  const initial=refresh();
  try{await table.present(false);}finally{closed=true;imageCache.clear();client.clear();}
  // refresh catches its own errors; a late response cannot redraw a closed table.
  void initial;
  return exit;
}

// Separate owner/vehicle storage. Never shares existing Kia account logs.
const PLEOS_WIDGET_KEY='niro-direct.pleos.widgets.v1';
const PLEOS_WIDGET_INTERVAL=15*60000;
function pleosStored(key,fallback=null){try{return Keychain.contains(key)?JSON.parse(Keychain.get(key)):fallback;}catch(_){return fallback;}}
function pleosSavedOwner(){
  const key=pleosStored(PLEOS_TEST_KEY);
  return typeof key?.clientId==='string'&&typeof key?.clientSecret==='string'&&key.clientId&&key.clientSecret?key:null;
}
function pleosForgetWidgets(){try{if(Keychain.contains(PLEOS_WIDGET_KEY))Keychain.remove(PLEOS_WIDGET_KEY);}catch(_){}}
function pleosWidgetSnapshot(snapshot){
  // Explicit allowlist: no GPS, tokens, keys, raw responses or door/location traces.
  const s=snapshot.sections||{},out={fetchedAt:snapshot.fetchedAt,sections:{}};
  for(const name of ['batteries','powertrains'])if(s[name]?.available){
    const v=s[name].value;
    out.sections[name]={available:true,value:name==='batteries'?{
      observed:v.observed,soc:v.soc,plug:v.plug,charging:v.charging,chargingState:v.chargingState,
      targetAC:v.targetAC,targetDC:v.targetDC,remainingMinutes:v.remainingMinutes
    }:{observed:v.observed,range:v.range}};
  }else if(s[name])out.sections[name]={available:false,error:{kind:s[name].error?.kind||'unknown'}};
  return out;
}
function pleosWidgetOwner(state){
  const key=pleosSavedOwner();
  return state?.enabled===true&&/^[A-Z0-9]{17}$/.test(state.vin)&&key?.clientId===state.ownerId?key:null;
}
function pleosUpdateWidgetCache(client,snapshot,miles=false){
  try{
    const s=pleosStored(PLEOS_WIDGET_KEY);
    if(s?.ownerId!==client.ownerId||s?.vin!==client.selected||!pleosWidgetOwner(s))return;
    s.snapshot=pleosWidgetSnapshot(snapshot);s.miles=miles;s.error=null;
    s.nextAt=Math.max(s.nextAt||0,Date.now()+PLEOS_WIDGET_INTERVAL);Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(s));
  }catch(_){} // A widget-storage failure must not fail an in-app status read.
}
async function pleosConfigureWidgets(client,snapshot,miles){
  const saved=pleosSavedOwner();
  if(!saved||saved.clientId!==client.ownerId){await pleosNote('Remember your key first','Use Connection tools → Connect & remember with this account before enabling background widget reads.');return;}
  const existing=pleosStored(PLEOS_WIDGET_KEY),a=new Alert();a.title='UK/Europe widgets';
  a.message='Widgets can use this remembered Pleos key to read this vehicle in the background. Requests are spaced at least 15 minutes apart per configuration, and never wake the car. iOS decides when to refresh. Vehicle-source timestamps remain visible; this is not a live stream.';
  a.addAction('Enable for this vehicle');if(existing?.enabled)a.addDestructiveAction('Disable and remove widget data');a.addCancelAction('Cancel');
  const i=await a.presentAlert();if(i<0)return;
  if(i===1){pleosForgetWidgets();return;}
  const vehicle=client.vehicles.find(v=>v.vin===client.selected);
  if(!vehicle||!client.ownerId){await pleosNote('Reconnect first','Select a vehicle for this account.');return;}
  const now=Date.now();
  Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify({enabled:true,ownerId:client.ownerId,vin:client.selected,label:vehicle.label,miles:miles===true,
    revision:String(now)+'-'+Math.random(),nextAt:snapshot?now+PLEOS_WIDGET_INTERVAL:0,snapshot:snapshot?pleosWidgetSnapshot(snapshot):null,error:null}));
  await pleosNote('Widgets enabled','Choose Niro Direct in the Scriptable widget. It shows the configured vehicle name and source timestamps. Tapping opens the app; it sends no vehicle command.');
}
async function pleosLiveWidget(){
  let state=pleosStored(PLEOS_WIDGET_KEY),key=pleosWidgetOwner(state);
  const same=()=>{
    const current=pleosStored(PLEOS_WIDGET_KEY);
    return regionalProvider()==='pleos'&&current?.revision===state?.revision&&!!pleosWidgetOwner(current);
  };
  if(key&&Date.now()>=(state.nextAt||0)){
    const revision=state.revision;state.nextAt=Date.now()+PLEOS_WIDGET_INTERVAL;
    Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));
    const deadline=Date.now()+15000;
    const client=new PleosReadOnly.Client(async input=>{
      if(!same()||Date.now()>=deadline)throw Error('Widget configuration changed or refresh timed out.');
      return pleosTransport({...input,timeoutSeconds:Math.max(1,Math.min(5,(deadline-Date.now())/1000))});
    });
    try{
      const vehicles=await client.connect(key.clientId,key.clientSecret);
      if(!vehicles.some(v=>v.vin===state.vin)){const e=new Error('Vehicle no longer available.');e.kind='auth';throw e;}
      client.select(state.vin);const snapshot=await client.refresh('widget');
      if(same()){state.snapshot=pleosWidgetSnapshot(snapshot);state.error=null;Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));}
    }catch(e){
      if(same()){
        state.error=e.kind==='auth'||e.kind==='denied'?'Reconnect in the app':'Refresh failed · saved readings';
        if(e.kind==='auth'||e.kind==='denied'){state.snapshot=null;state.enabled=false;}
        Keychain.set(PLEOS_WIDGET_KEY,JSON.stringify(state));
      }
    }finally{client.clear();}
    const current=pleosStored(PLEOS_WIDGET_KEY);if(current?.revision!==revision){state=null;key=null;}else{state=current;key=pleosWidgetOwner(state);}
  }
  // Check saved identity again after all awaits; never expose another account's cache.
  if(!key||regionalProvider()!=='pleos')state=null;
  const widget=new ListWidget();widget.backgroundColor=col(P.bg1);widget.url=URLScheme.forRunningScript();
  const compact=String(config.widgetFamily||'').startsWith('accessory'),model=state?.snapshot?pleosDashboardModel(state.snapshot,{label:state.label},state.miles):null;
  const put=(value,size,color)=>{const t=widget.addText(value);t.font=Font.systemFont(size);t.textColor=col(color);return t;};
  if(config.widgetFamily==='accessoryInline'){
    put(model?(model.soc===null?'Battery unknown':model.soc+'%')+' · '+model.observed('batteries'):'Open Niro Direct for UK/Europe widgets',12,P.text);
    widget.refreshAfterDate=new Date(Math.max(Date.now()+60000,state?.nextAt||Date.now()+PLEOS_WIDGET_INTERVAL));return widget;
  }
  put(state?.label||'UK/Europe · read-only',compact?11:14,P.text);
  if(model){
    put(model.soc===null?'Battery not supplied':model.soc+'%',compact?20:34,model.charging===true?P.cyan:P.text);
    if(!compact){put(model.home.find(r=>r[0]==='EV range')[1],16,P.text);put(model.home.find(r=>r[0]==='Charging')[1],12,P.dim);}
    put(model.observed('batteries'),compact?8:10,P.dim);
    if(!compact)put('Range: '+model.observed('powertrains'),9,P.dim);
    if(state.error)put(state.error,10,P.amber);
  }else put('Open app to enable or reconnect widgets',compact?9:12,P.dim);
  widget.refreshAfterDate=new Date(Math.max(Date.now()+60000,state?.nextAt||Date.now()+PLEOS_WIDGET_INTERVAL));
  return widget;
}
function pleosTripKey(client){
  if(!client.ownerId||!client.selected)throw Error('Reconnect and select a vehicle first.');
  return 'niro-direct.pleos.trips.v1.'+JSON.stringify([client.ownerId,client.selected]);
}
function pleosReadTrips(client){if(!client.ownerId||!client.selected)return [];const list=pleosStored(pleosTripKey(client),[]);return Array.isArray(list)?list:[];}
function pleosSaveTrips(client,trips){
  const list=pleosReadTrips(client),byStart=new Map(list.map(t=>[t.start,t]));
  for(const t of trips)byStart.set(t.start,t);
  const next=[...byStart.values()].sort((a,b)=>b.start.localeCompare(a.start)).slice(0,500);
  Keychain.set(pleosTripKey(client),JSON.stringify(next));return next;
}
function pleosRecentTripRange(now=Date.now()){
  const end=new Date(now).toISOString().slice(0,10).replace(/-/g,''),start=new Date(now-6*86400000).toISOString().slice(0,10).replace(/-/g,'');
  return {start,end};
}

// Provider choice belongs to the account connection, not current phone GPS.
const KEY_ACCOUNT_PROVIDER='niro-direct.account-provider.v1';
const KEY_PENDING_PROVIDER='niro-direct.pending-account-provider.v1';
function regionalProvider(){
  try{const p=Keychain.contains(KEY_ACCOUNT_PROVIDER)?Keychain.get(KEY_ACCOUNT_PROVIDER):'';return p==='pleos'||p==='existing'?p:null;}catch(_){return null;}
}
function setRegionalProvider(value){
  if(value!=='pleos'&&value!=='existing')throw new Error('Unknown account connection.');
  Keychain.set(KEY_ACCOUNT_PROVIDER,value);
}
async function chooseRegionalProvider(){
  const a=new Alert();a.title='Connect your Kia';
  a.message='Choose the service for your Kia account, not your phone’s location. The UK/Europe test reads vehicle status using a Pleos owner key. It cannot operate locks, climate, charging or charge limits.';
  a.addAction('Kia Access / existing setup');a.addAction('UK/Europe — read-only test');a.addCancelAction('Cancel');
  const i=await a.presentSheet();return i===0?'existing':i===1?'pleos':null;
}
// True means setup/app was handled by the read-only path (or cancelled).
async function regionalSetupRoute(){
  const p=regionalProvider();
  const existing=!!(kget(KK.user)&&kget(KK.pass));
  if(p!=='pleos'&&existing)return false; // do not interrupt working installs
  if(p==='pleos'){
    if(await pleosMain({embedded:true,startConnect:true,allowRegionSwitch:true,dashboard:true})!=='switch-region')return true;
  }
  while(true){
    const selected=await chooseRegionalProvider();if(!selected)return true;
    setRegionalProvider(selected);
    if(selected==='existing')return false;
    if(await pleosMain({embedded:true,startConnect:true,allowRegionSwitch:true,dashboard:true})!=='switch-region')return true;
  }
}
// A live legacy table is closed before changing its active provider. This keeps
// its existing rows from acting on a different connection after the switch.
async function queueRegionalSwitch(){
  const selected=await chooseRegionalProvider();if(!selected)return false;
  if(selected===(regionalProvider()||'existing'))return false;
  Keychain.set(KEY_PENDING_PROVIDER,selected);return true;
}
function applyPendingRegionalSwitch(){
  if(!Keychain.contains(KEY_PENDING_PROVIDER))return false;
  const pending=Keychain.get(KEY_PENDING_PROVIDER);Keychain.remove(KEY_PENDING_PROVIDER);
  if(pending!=='existing'&&pending!=='pleos')return false;
  setRegionalProvider(pending);return true;
}
async function regionalEntryRoute(rawAction,input){
  if(regionalProvider()!=='pleos')return false;
  if(config.runsInWidget){
    Script.setWidget(await pleosLiveWidget());return true;
  }
  if(config.runsInApp===false||rawAction||input){
    Script.setShortcutOutput('UK/Europe is a read-only test. Open Niro Direct for status. Vehicle controls and Shortcut trip imports are not enabled. Use Driving in the app for Pleos trip summaries.');return true;
  }
  // Handle the app before the old provider selects a car or processes an import.
  if(!(await replaceOld()))await tableApp();
  return true;
}

// ---------- End bundled UK/EU setup ----------

// ---------- Entry point ----------
const ACTIONS = ["lock", "unlock", "togglelock", "climate", "autoclimate", "heat", "cool", "calendar", "nextaddress", "status"];
// Older Scriptable versions send the Shortcuts text as one parameter, newer ones (Input Type: Text) as a list of texts.
const shortcutInput = args.shortcutParameter || (args.plainTexts || []).find((t) => String(t).trim()) || "";
const rawAct = String(shortcutInput || (args.queryParameters && args.queryParameters.action) || "").trim().toLowerCase();
if (!(await regionalEntryRoute(rawAct, shortcutInput))) {
// "lock @2" or "lock @name": which car. Only on a command; other text is left as it was. An "@2" automation that outlives the car list is refused.
function splitCar(text) {
  if (text.indexOf("@") < 0) return [text];
  const tail = text.match(/@\s*([^@]+?)\s*$/), num = text.match(/@\s*(\d+)(?=\s|$)/);
  const named = tail && carList().some((c, i) => String(kcGet("niro_car_name" + (i ? "_" + (i + 1) : "")) || c.name).toLowerCase() === tail[1]);
  const m = named || !num ? tail : num;
  if (!m) return [text];
  const rest = text.replace(m[0], " ").replace(/\s+/g, " ").trim();
  return ACTIONS.indexOf(rest) >= 0 || /^calendar\s/.test(rest) ? [rest, m[1]] : [text];
}
const [shortcutAct, actCar] = splitCar(rawAct);
const calendarWith = shortcutAct.match(/^calendar\s+(.+)$/); // "calendar 25 min"
const wanted = config.runsInWidget ? PARAM_CAR : actCar !== undefined ? actCar : args.queryParameters && args.queryParameters.car;
const slot = pickSlot(wanted);
if (!multiCars()) NAME = carInfo().name;
if (slot && (slot > 1 || multiCars())) useCar(slot);
if (!slot) {
  const msg = "No car called \"" + String(wanted).trim() + "\". Nothing was sent.";
  if (config.runsInWidget) Script.setWidget(buildWidget({ empty: true, error: msg, auto: {} }, config.widgetFamily || "medium"));
  else { if (shortcutAct !== "nextaddress") Script.setShortcutOutput(msg); const n = new Notification(); n.title = "Niro Direct"; n.body = msg; await n.schedule(); }
} else if (!config.runsInWidget && isTripText(String(shortcutInput))) {
  // A shortcut passed the My Trips text in. Only the file is written; nothing is sent to Kia.
  const msg = multiCars() ? "With more than one car, import in the app: pick the car, then Home, Driving, Import trips." : importTrips(String(shortcutInput));
  Script.setShortcutOutput(msg);
  const n = new Notification(); n.title = "Niro Direct"; n.body = msg; await n.schedule();
} else if (config.runsInWidget) {
  const d = (kget(KK.user) && kget(KK.pass)) ? await loadDirect() : { empty: true, error: "Open the app to sign in" };
  // Calendar icon: yellow when Calendar climate is on, filled when it has an event to start climate for in the next 24 hours.
  const s = getSet();
  d.cal = { on: !!s.calOn, n: 0 };
  if (s.calOn) {
    try {
      const ev = await nextEvent(s, 1440, new Date(), true);
      // With a drive time from Shortcuts, also when an automation may start climate.
      if (ev) { const drive = savedDrives()[ev.key]; d.cal.n = 1; d.cal.next = { when: ev.when.getTime(), start: typeof drive === "number" ? preheatWindow(ev.when, drive, s).from.getTime() : 0 }; }
    } catch (e) { d.cal.err = true; }
  }
  Script.setWidget(buildWidget(d, config.widgetFamily || "medium"));
} else if (args.queryParameters && String(args.queryParameters.action) === "refresh") {
  if (kget(KK.user)) await loadDirect();
} else if (calendarWith) {
  await headless("calendar", calendarWith[1]);
} else if (ACTIONS.indexOf(shortcutAct) >= 0 && (shortcutAct !== "unlock" || shortcutInput)) {
  await headless(shortcutAct);
} else {
  const act = args.queryParameters && args.queryParameters.action ? shortcutAct : "";
  const qtab = String(args.queryParameters && args.queryParameters.tab || "");
  const map = { charge: "charge", climate: "pre", lock: "lock", unlock: "lock", sched: "sched" };
  if (["charge", "pre", "lock", "sched"].indexOf(qtab) !== -1) START_TAB = qtab;
  else if (map[act]) START_TAB = map[act];
  if (!(await replaceOld())) await tableApp();
}
}
Script.complete();
