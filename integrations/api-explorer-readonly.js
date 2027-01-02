// Niro Direct read-only Kia API Explorer (US/Canada existing Kia connection)
// Diagnostic prototype. It reuses the same owner-authorized Kia endpoints as Niro Direct.
// It sends no remote vehicle-control command and does not request a vehicle wake-up.

const API_EXPLORER_VERSION = "0.1.0";

function apiExplorerSensitiveKey(k) {
  return /(^|_)(vin|vinkey|vehiclekey|vehicleid|vehicleidentifier|deviceid|clientuuid|sid|xid|rmtoken|token|password|pass|pin|email|phone|latitude|longitude|lat|lon|coord|address|cookie|authorization)($|_)/i.test(String(k || ""));
}
function apiExplorerRedact(value, key) {
  if (apiExplorerSensitiveKey(key)) return "<redacted>";
  if (Array.isArray(value)) return value.map((v) => apiExplorerRedact(v, ""));
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach((k) => { out[k] = apiExplorerRedact(value[k], k); });
    return out;
  }
  if (typeof value === "string") {
    if (/^[A-HJ-NPR-Z0-9]{17}$/i.test(value)) return "<redacted-vin>";
    if (/^Bearer\s+/i.test(value)) return "<redacted-token>";
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "<redacted-email>";
  }
  return value;
}
function apiExplorerFlatten(value, path, rows) {
  path = path || "";
  rows = rows || [];
  if (Array.isArray(value)) {
    if (!value.length) rows.push({ path, type: "array", value: "[]" });
    value.forEach((v, i) => apiExplorerFlatten(v, path + "[" + i + "]", rows));
    return rows;
  }
  if (value && typeof value === "object") {
    const keys = Object.keys(value);
    if (!keys.length) rows.push({ path, type: "object", value: "{}" });
    keys.forEach((k) => apiExplorerFlatten(value[k], path ? path + "." + k : k, rows));
    return rows;
  }
  rows.push({ path, type: value === null ? "null" : typeof value, value });
  return rows;
}
function apiExplorerKnown(path) {
  const known = [
    "batteryStatus","drvDistance","rangeByFuel","evModeRange","batteryPlugin","batteryCharge",
    "realTimePower","remainChargeTime","targetSOC","doorStatus","doorLock","climate","airTemp",
    "tirePressure","activeDTC","mileage","nextServiceMile","location","syncDate","maintenance",
    "vehicleDetail","vehicleFeature","remoteFeature","enrollment","washerFluidStatus",
    "breakOilStatus","brakeOilStatus","smartKeyBatteryWarning","windowOpen","windowStatus",
    "batteryPrecondition","heatVentSeat","heatingAccessory"
  ];
  return known.some((k) => String(path).toLowerCase().indexOf(k.toLowerCase()) >= 0);
}
function apiExplorerSummary(scan) {
  const all = [];
  scan.reads.forEach((r) => {
    if (r.ok && r.body) apiExplorerFlatten(r.body, r.name, all);
  });
  const unknown = all.filter((r) => !apiExplorerKnown(r.path));
  return {
    endpoints: scan.reads.length,
    successful: scan.reads.filter((r) => r.ok).length,
    failed: scan.reads.filter((r) => !r.ok).length,
    fields: all.length,
    known: all.length - unknown.length,
    unknown: unknown.length,
    unknownPaths: unknown.map((r) => r.path).slice(0, 500)
  };
}
async function apiExplorerRead(name, fn) {
  const started = Date.now();
  try {
    const r = await fn();
    return { name, ok: true, code: r && r.code !== undefined ? r.code : null, ms: Date.now() - started, body: apiExplorerRedact(r && r.json !== undefined ? r.json : r, "") };
  } catch (e) {
    return { name, ok: false, ms: Date.now() - started, error: String(e && (e.message || e) || "Unknown error") };
  }
}

// Call from the existing Niro Direct runtime after sign-in and vehicle selection.
// Requires kiaCall, kiaRaw, kiaLogin, kiaVehicle, kget, KK and regionalProvider from Niro Direct.
async function runReadOnlyApiExplorer() {
  if (typeof regionalProvider === "function" && regionalProvider() === "pleos") {
    throw new Error("This prototype currently targets the existing US/Canada Kia connection. The Pleos connection already has its own read-only field explorer.");
  }
  if (!kget(KK.sid)) await kiaLogin(true);
  if (!kget(KK.vin)) await kiaVehicle();

  const scan = {
    format: "niro-direct-api-explorer",
    version: API_EXPLORER_VERSION,
    createdAt: new Date().toISOString(),
    mode: "read-only-no-wake",
    reads: []
  };

  scan.reads.push(await apiExplorerRead("vehicle-list", () => kiaRaw("ownr/gvl", "GET", undefined, { sid: kget(KK.sid) })));

  scan.reads.push(await apiExplorerRead("vehicle-info-full", () => kiaCall("cmm/gvi", "POST", () => ({
    vehicleConfigReq: {
      airTempRange: "1",
      maintenance: "1",
      seatHeatCoolOption: "1",
      vehicle: "1",
      vehicleFeature: "1"
    },
    vehicleInfoReq: {
      drivingActivty: "1",
      dtc: "1",
      enrollment: "1",
      functionalCards: "1",
      location: "1",
      vehicleStatus: "1",
      weather: "1"
    },
    vinKey: [kget(KK.vin)]
  }))));

  scan.reads.push(await apiExplorerRead("charge-targets", () => kiaCall("evc/gts", "GET")));

  // Existing read-only Extra Data request, retained separately so we can compare the broad request above.
  scan.reads.push(await apiExplorerRead("vehicle-info-extra", () => kiaCall("cmm/gvi", "POST", () => ({
    vehicleConfigReq: {
      airTempRange: "0",
      maintenance: "1",
      seatHeatCoolOption: "1",
      vehicle: "1",
      vehicleFeature: "1"
    },
    vehicleInfoReq: {
      drivingActivty: "0",
      dtc: "1",
      enrollment: "1",
      functionalCards: "0",
      location: "0",
      vehicleStatus: "1",
      weather: "0"
    },
    vinKey: [kget(KK.vin)]
  }))));

  scan.summary = apiExplorerSummary(scan);
  return scan;
}

function apiExplorerExportText(scan) {
  const safe = apiExplorerRedact(scan, "");
  return JSON.stringify(safe, null, 2);
}

if (typeof module !== "undefined" && typeof require === "function") {
  module.exports = {
    apiExplorerSensitiveKey,
    apiExplorerRedact,
    apiExplorerFlatten,
    apiExplorerKnown,
    apiExplorerSummary,
    apiExplorerExportText
  };
}
