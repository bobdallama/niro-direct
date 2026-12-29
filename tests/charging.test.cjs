const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname, '../beta/Niro Direct.js'), 'utf8');
const defaults = { price: 0.20, lowPrice: 0.10, lowOn: false };
function setup() {
  const ctx = vm.createContext({
    num: v => { const n = parseFloat(v); return Number.isNaN(n) ? null : n; },
    packKwh: () => 64, getSet: () => ({ ...defaults }),
    lowShare: () => 0, fastNow: d => d.charging === 'on' && d.fast === true,
    limitNow: d => d.limit ?? null, carMins: d => d.mins ?? null,
    FAST_KW: 20, CHARGE_LOSS: 1.12,
  });
  vm.runInContext(source.slice(source.indexOf('function addReading('), source.indexOf('// ---------- Charging notification')), ctx);
  vm.runInContext(source.slice(source.indexOf('const money ='), source.indexOf('// ---------- Battery log')), ctx);
  return ctx;
}
const start = Date.parse('2026-12-28T12:00:00Z');
function reading(minute, soc, fields = {}) {
  return { updated: new Date(start + minute * 60000).toISOString(), soc, odo: 20000, plug: 'on', charging: 'on', fast: true, ...fields };
}
const log = () => ({ last: null, list: [] });
test('both Scriptable entry points parse and contain identical code', () => {
  const AsyncFunction = Object.getPrototypeOf(async function() {}).constructor;
  new AsyncFunction(source);
  const imported = JSON.parse(fs.readFileSync(require('node:path').join(__dirname, '../beta/Niro Direct.scriptable'), 'utf8'));
  assert.equal(imported.script, source);
});
test('fast session exists before a battery rise; pricing follows new readings', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20), defaults);
  assert.equal(l.list.length, 1); assert.equal(l.list[0].kwh, 0);
  assert.equal(c.sessionCost(l.list[0], .2), null);
  l.list[0].pricing = { unit: 'kwh', rate: .5, fee: 1 };
  c.addReading(l, reading(10, 30), defaults);
  assert.equal(l.list.length, 1);
  assert.ok(Math.abs(c.sessionCost(l.list[0], .2) - 4.2) < 1e-9);
  assert.equal(c.activeCharge(l, reading(10, 30)).id, l.list[0].id);
});
test('minute price uses observed time and adds its fee once', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20), defaults);
  l.list[0].pricing = { unit: 'minute', rate: .25, fee: 2 };
  c.addReading(l, reading(10, 30), defaults);
  assert.equal(c.sessionCost(l.list[0], .2), 4.5);
  assert.equal(c.fastGoalCost(l.list[0], { soc: 30, limit: 80, mins: 20 }), 9.5);
});
test('per-kWh target estimate uses session battery size and does not add a second fee', () => {
  const c = setup(), s = { fast: true, pack: 64, kwh: 6.4, pricing: { unit: 'kwh', rate: .5, fee: 1 } };
  assert.ok(Math.abs(c.fastGoalCost(s, { soc: 30, limit: 80 }) - 20.2) < 1e-9);
  s.paid = 8; assert.equal(c.fastGoalCost(s, { soc: 30, limit: 80 }), null);
});
test('fast classification survives a taper and stays out of the home tariff', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 70), defaults);
  c.addReading(l, reading(20, 75, { fast: false }), defaults);
  assert.equal(l.list[0].fast, true);
  assert.equal(c.sessionCost(l.list[0], .2), null);
});
test('a receipt total including zero overrides an estimate', () => {
  const c = setup(), s = { fast: true, kwh: 10, paid: 0 };
  assert.equal(c.sessionCost(s, .2), 0);
  s.paid = 8.91; assert.equal(c.sessionCost(s, .2), 8.91);
});
test('a stop separates sessions at the same odometer and does not copy prices', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20), defaults);
  l.list[0].pricing = { unit: 'kwh', rate: .5, fee: 0 };
  c.addReading(l, reading(10, 30, { charging: 'off' }), defaults);
  assert.equal(l.list[0].open, false);
  c.addReading(l, reading(20, 30), defaults);
  assert.equal(l.list.length, 2);
  assert.notEqual(l.list[0].id, l.list[1].id);
  assert.equal(l.list[1].pricing, undefined);
});
test('unplug and battery drop each end a session', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20), defaults);
  c.addReading(l, reading(10, 30), defaults);
  c.addReading(l, reading(20, 30, { charging: 'off', plug: 'off' }), defaults);
  c.addReading(l, reading(30, 30), defaults);
  c.addReading(l, reading(40, 25), defaults);
  assert.equal(l.list.length, 3);
  assert.equal(l.list[0].open, false); assert.equal(l.list[1].open, false);
});
test('driving breaks a session and does not count a downhill rise', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20), defaults);
  c.addReading(l, reading(10, 25, { odo: 20005, plug: 'off', charging: 'off' }), defaults);
  assert.equal(l.list.length, 1); assert.equal(l.list[0].kwh, 0); assert.equal(l.list[0].open, false);
});
test('duplicate and out-of-order readings do not inflate a session', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(10, 20), defaults);
  const before = JSON.stringify(l);
  assert.equal(c.addReading(l, reading(10, 30), defaults), false);
  assert.equal(c.addReading(l, reading(5, 30), defaults), false);
  assert.equal(JSON.stringify(l), before);
});
test('legacy records and unknown fields survive migration without guessed splits', () => {
  const c = setup(), l = { last: { t: start, soc: 30, odo: 20000, on: true }, list: [{ t0: start - 3600000, t1: start, from: 20, to: 30, kwh: 6.4, fast: true, custom: 'kept' }] };
  const old = JSON.stringify(l.list[0]);
  c.addReading(l, reading(10, 40), defaults);
  assert.equal(JSON.stringify(l.list[0]), old); assert.equal(l.list.length, 2);
});
test('legacy fast charges never inherit home pricing; AC estimates remain compatible', () => {
  const c = setup();
  assert.equal(c.sessionCost({ fast: true, kwh: 10 }, .2), null);
  assert.ok(Math.abs(c.sessionCost({ fast: false, kwh: 10, t1: start }, .2) - 2.24) < 1e-9);
  assert.equal(c.sessionCost({ fast: false, kwh: 10, t1: start }, 0), null);
});
test('new home sessions retain recorded prices and battery size', () => {
  const c = setup(), l = log();
  c.addReading(l, reading(0, 20, { fast: false }), defaults);
  c.packKwh = () => 80;
  c.addReading(l, reading(60, 30, { fast: false }), defaults);
  assert.equal(l.list[0].pack, 64); assert.ok(Math.abs(l.list[0].kwh - 6.4) < 1e-9);
  assert.ok(Math.abs(c.sessionCost(l.list[0], .9) - 1.4336) < 1e-9);
});
test('free fast charging is a priced session', () => {
  const c = setup();
  assert.equal(c.sessionCost({ fast: true, kwh: 10, pricing: { unit: 'kwh', rate: 0, fee: 0 } }, .2), 0);
});
test('prices reject invalid, negative, infinite and partial numeric input', () => {
  const c = setup();
  for (const value of ['', '-1', 'Infinity', '1.2oops', '1e6', '$0.5', '100001', '0.00001']) assert.equal(c.chargeAmount(value), null, value);
  assert.equal(c.chargeAmount('0,48'), .48); assert.equal(c.chargeAmount('0'), 0);
});
test('month total includes receipts and fast estimates and flags missing prices', () => {
  const c = setup(), list = [{ t1: start, kwh: 10, fast: true, paid: 5 }, { t1: start, kwh: 10, fast: true }];
  assert.match(c.monthText(list, 0, .2, new Date(start)), /20 kWh · \$5.00 \+ unpriced/);
});
test('charger links encode Google search and use documented PlugShare map parameters', () => {
  const c = setup();
  const google = new URL(c.chargerSearchUrl('google', 33.7, -84.4));
  assert.equal(google.searchParams.get('api'), '1');
  assert.equal(google.searchParams.get('query'), 'EV charging stations near 33.7,-84.4');
  const plug = new URL(c.chargerSearchUrl('plugshare', 33.7, -84.4));
  assert.equal(plug.hostname, 'api.plugshare.com'); assert.equal(plug.pathname, '/view/map');
  assert.equal(plug.searchParams.get('latitude'), '33.7');
  assert.equal(c.chargerSearchUrl('plugshare', null, null), 'https://www.plugshare.com/');
  assert.equal(new URL(c.chargerSearchUrl('google', NaN, 200)).searchParams.get('query'), 'EV charging stations near me');
});
