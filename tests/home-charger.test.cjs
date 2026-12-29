const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../beta/Niro Direct.js'), 'utf8');
const time = Date.parse('2026-12-28T12:00:00Z');
const home = { lat: 33.75, lon: -84.39, radius: 100, enabled: true };
function context() {
  const ctx = vm.createContext({
    num: v => { const n = parseFloat(v); return Number.isNaN(n) ? null : n; }, packKwh: () => 64,
    lowShare: () => 0, fastNow: d => d.charging === 'on' && d.fast === true, FAST_KW: 20,
  });
  vm.runInContext(source.slice(source.indexOf('function addReading('), source.indexOf('// ---------- Charging notification')), ctx);
  return ctx;
}
function reading(minute = 0, extra = {}) {
  return { updated: new Date(time + minute * 60000).toISOString(), locAt: new Date(time + minute * 60000).toISOString(),
    lat: home.lat, lon: home.lon, soc: 30, odo: 1234, charging: 'on', plug: 'on', fast: false, ...extra };
}
const log = () => ({ last: null, list: [] });
const settings = () => ({ price: .2, homeCharger: { ...home } });

test('a new AC session at saved Home defaults to Home using car GPS', () => {
  const c = context(), l = log(); c.addReading(l, reading(), settings());
  assert.equal(l.list[0].brand, 'home'); assert.equal(l.list[0].brandSource, 'home-gps');
  assert.equal(Object.hasOwn(l.list[0], 'lat'), false); assert.equal(Object.hasOwn(l.list[0], 'lon'), false);
});

test('away, disabled, unset, invalid and missing GPS do not default to Home', () => {
  const c = context();
  const cases = [
    [reading(0, { lat: home.lat + .01 }), settings()],
    [reading(), { homeCharger: { ...home, enabled: false } }],
    [reading(), {}], [reading(), { homeCharger: { lat: 91, lon: 0 } }],
    [reading(0, { lat: null }), settings()], [reading(0, { lon: NaN }), settings()],
    [reading(0, { lat: 0, lon: 0 }), settings()], [reading(0, { lat: '33.75' }), settings()],
  ];
  for (const [r, s] of cases) { const l = log(); c.addReading(l, r, s); assert.equal(l.list[0].brand, undefined); }
});

test('old, missing, offline or implausibly future location reports are rejected', () => {
  const c = context();
  for (const fields of [{ locAt: new Date(time - 11 * 60000).toISOString() }, { locAt: undefined }, { offline: true }, { locAt: new Date(time + 3 * 60000).toISOString() }]) {
    const l = log(); c.addReading(l, reading(0, fields), settings()); assert.equal(l.list[0].brand, undefined);
  }
  assert.equal(c.recentChargeLocation(reading(0, { locAt: new Date(time - 10 * 60000).toISOString() }), time), true);
});

test('fast charging near Home stays unspecified', () => {
  const c = context(), l = log(); c.addReading(l, reading(0, { fast: true }), settings());
  assert.equal(l.list[0].brand, undefined);
});

test('a late fast-charge detection removes an automatic Home label', () => {
  const c = context(), l = log(); c.addReading(l, reading(), settings());
  assert.equal(l.list[0].brand, 'home');
  c.addReading(l, reading(1, { fast: true, soc: 31 }), settings());
  assert.equal(l.list[0].brand, undefined);
});

test('manual brands, including explicit Unspecified, are never overridden', () => {
  const c = context();
  for (const brand of ['chargepoint', 'home', undefined]) {
    const l = log(); c.addReading(l, reading(0, { lat: home.lat + .01 }), settings());
    l.list[0].brand = brand; l.list[0].brandSource = 'manual';
    c.addReading(l, reading(1), settings()); assert.equal(l.list[0].brand, brand);
    c.addReading(l, reading(2, { fast: true }), settings()); assert.equal(l.list[0].brand, brand);
  }
});

test('GPS arriving during an unlabeled session can set the Home default', () => {
  const c = context(), l = log(); c.addReading(l, reading(0, { locAt: undefined }), settings());
  assert.equal(l.list[0].brand, undefined);
  c.addReading(l, reading(1), settings()); assert.equal(l.list[0].brand, 'home');
});

test('matching radius and distance respect nearby versus distant chargers', () => {
  const c = context(), nearby = { lat: home.lat + .0007, lon: home.lon };
  const distance = c.chargeDistanceMetres(home, nearby);
  assert.ok(distance > 70 && distance < 85);
  assert.equal(c.chargeAtHome(reading(0, nearby), { homeCharger: { ...home, radius: 50 } }, time), false);
  assert.equal(c.chargeAtHome(reading(0, nearby), { homeCharger: { ...home, radius: 100 } }, time), true);
  assert.equal(c.chargeDistanceMetres(home, home), 0);
});

test('saving Home does not relabel completed historical sessions', () => {
  const c = context(), l = log(); c.addReading(l, reading(0, { locAt: undefined }), {});
  c.addReading(l, reading(1, { charging: 'off', plug: 'off', locAt: undefined }), {});
  const before = JSON.stringify(l.list[0]);
  c.addReading(l, reading(2), settings());
  assert.equal(JSON.stringify(l.list[0]), before); assert.equal(l.list[1].brand, 'home');
});

function setupUI(homeValue) {
  const c = context(), s = { homeCharger: homeValue }, choices = [], notices = [];
  Object.assign(c, {
    SLOT: 1, d: { ...reading(), locAt: new Date().toISOString() },
    getSet: () => s, putSet: v => Object.assign(s, v), guard: fn => fn,
    choose: async () => choices.shift(), note: async (title) => notices.push(title),
    confirm: async () => true, setStatus: msg => notices.push(msg),
    Location: { current: async () => ({ latitude: home.lat, longitude: home.lon, horizontalAccuracy: 10 }) },
  });
  vm.runInContext(source.slice(source.indexOf('  const homeChargerSettings ='), source.indexOf('  const findCharger =')) + '\nglobalThis.configureHome = homeChargerSettings;', c);
  return { c, s, choices, notices };
}

test('setup saves car or phone coordinates without sending them to a service', async () => {
  for (const option of [0, 1]) {
    const u = setupUI(); u.choices.push(option); await u.c.configureHome();
    assert.equal(u.s.homeCharger.lat, home.lat); assert.equal(u.s.homeCharger.lon, home.lon);
    assert.equal(u.s.homeCharger.radius, 100); assert.equal(u.s.homeCharger.enabled, true);
  }
});

test('setup refuses stale car GPS and poor phone accuracy', async () => {
  const u = setupUI(); u.c.d.locAt = new Date(Date.now() - 11 * 60000).toISOString();
  u.choices.push(0); await u.c.configureHome(); assert.equal(u.s.homeCharger, undefined);
  u.c.Location.current = async () => ({ latitude: home.lat, longitude: home.lon, horizontalAccuracy: 100 });
  u.choices.push(1); await u.c.configureHome(); assert.equal(u.s.homeCharger, undefined);
});

test('setup supports disabling, enabling, changing radius and removing the location', async () => {
  const u = setupUI({ ...home });
  u.choices.push(2); await u.c.configureHome(); assert.equal(u.s.homeCharger.enabled, false);
  u.choices.push(2); await u.c.configureHome(); assert.equal(u.s.homeCharger.enabled, true);
  u.choices.push(3, 0); await u.c.configureHome(); assert.equal(u.s.homeCharger.radius, 50);
  u.choices.push(4); await u.c.configureHome(); assert.equal(u.s.homeCharger, undefined);
});

test('cancelling or switching cars during setup does not save a Home location', async () => {
  const u = setupUI(); u.choices.push(-1); await u.c.configureHome(); assert.equal(u.s.homeCharger, undefined);
  u.c.choose = async () => { u.c.SLOT = 2; return 0; };
  await u.c.configureHome(); assert.equal(u.s.homeCharger, undefined);
});
