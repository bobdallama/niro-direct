const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../beta/Niro Direct.js'), 'utf8');
const settings = { price: .2, lowOn: false };
const t0 = Date.parse('2026-12-28T12:00:00Z');
function context() {
  const ctx = vm.createContext({
    num: v => { const n = parseFloat(v); return Number.isNaN(n) ? null : n; },
    packKwh: () => 64, getSet: () => settings, lowShare: () => 0,
    fastNow: d => d.fast === true && d.charging === 'on',
    limitNow: d => d.limit ?? null, carMins: d => d.mins ?? null,
    FAST_KW: 20, CHARGE_LOSS: 1.12,
  });
  vm.runInContext(source.slice(source.indexOf('function addReading('), source.indexOf('// ---------- Charging notification')), ctx);
  vm.runInContext(source.slice(source.indexOf('const money ='), source.indexOf('// ---------- Battery log')), ctx);
  return ctx;
}
function session(extra = {}) {
  return { id: 'one', t0, t1: t0 + 30 * 60000, from: 20, to: 40, kwh: 20, odo: 1234, fast: true, open: false, ...extra };
}
function uiContext(list) {
  const ctx = context(), log = { last: null, list }, choices = [], inputs = [], rows = [], notices = [];
  Object.assign(ctx, {
    SLOT: 1, readCharges: () => log, writeCharges: o => { log.list = o.list; },
    guard: fn => fn, choose: async () => choices.shift(), askText: async () => inputs.shift(),
    setStatus: s => notices.push(s), note: async (title, text) => notices.push(title + ': ' + text),
    build: () => {}, readBattery: () => [], clock: t => t.toISOString().slice(11, 16),
    P: { cyan: 'cyan', green: 'green', red: 'red' }, col: x => x,
    section: (title, sub) => rows.push({ title, sub }),
    kv: (label, value) => rows.push({ label, value }),
    btn: (title, sub, color, onTap) => rows.push({ title, sub, onTap }),
    setting: (title, sub, color, onTap) => rows.push({ title, sub, onTap }),
  });
  vm.runInContext(source.slice(source.indexOf('  let selectedCharge ='), source.indexOf('  const savePresets =')) + '\nglobalThis.ui = { openCharge, editChargePrice, editChargeReceipt, editChargeBrand, chargeSessionTab, allChargesTab };', ctx);
  return { ctx, log, choices, inputs, rows, notices };
}

test('post-charge rates apply to commercial AC without using the home tariff', () => {
  const c = context(), s = session({ fast: false, brand: 'chargepoint', homeRate: .2 });
  assert.equal(c.sessionCost(s, .2), null);
  s.pricing = { unit: 'kwh', rate: .5, fee: 1 };
  assert.equal(c.sessionCost(s, .2), 11);
});

test('receipt difference includes the session fee once and handles discounts and zero', () => {
  const c = context(), s = session({ pricing: { unit: 'kwh', rate: .5, fee: 1 }, paid: 12 });
  const b = c.sessionBreakdown(s, .2);
  assert.equal(b.subtotal, 10); assert.equal(b.estimate, 11); assert.equal(b.difference, 2);
  assert.equal(c.sessionCost(s, .2), 12);
  s.paid = 8; assert.equal(c.sessionBreakdown(s, .2).difference, -2);
  s.paid = 0; assert.equal(c.sessionBreakdown(s, .2).difference, -10);
});

test('missing rate stays unknown even when a final total exists', () => {
  const c = context(), s = session({ paid: 12 });
  assert.equal(c.sessionBreakdown(s, .2).difference, null);
  assert.equal(c.sessionCost(s, .2), 12);
});

test('billed quantities from a receipt override battery or time estimates', () => {
  const c = context(), s = session({ pricing: { unit: 'kwh', rate: .5, fee: 1, quantity: 22 }, paid: 12 });
  assert.equal(c.sessionBreakdown(s, .2).subtotal, 11);
  assert.equal(c.sessionBreakdown(s, .2).difference, 1);
  s.pricing = { unit: 'minute', rate: .25, fee: 0, quantity: 28 };
  assert.equal(c.sessionBreakdown(s, .2).subtotal, 7);
  assert.equal(c.fastGoalCost(s, { soc: 40, limit: 80, mins: 10 }), null);
});

test('a billed quantity can be entered with a post-charge rate', async () => {
  const s = session({ paid: 12 }), u = uiContext([s]);
  u.choices.push(0); u.inputs.push(['0.50', '1', '22']);
  await u.ctx.ui.editChargePrice(s);
  assert.equal(s.pricing.quantity, 22);
  u.ctx.ui.openCharge(s); u.ctx.ui.chargeSessionTab();
  assert.equal(u.rows.find(r => r.label === 'Billed energy').value, '22 kWh');
  assert.equal(u.rows.find(r => r.label === 'Charging subtotal').value, '$11.00');
  assert.equal(u.rows.find(r => r.label === 'Taxes and other fees').value, '$1.00');
});

test('receipt differences round to cents without negative zero', () => {
  const c = context(), s = session({ kwh: 3, pricing: { unit: 'kwh', rate: .1, fee: 0 }, paid: .3 });
  assert.equal(c.sessionBreakdown(s, .2).difference === 0, true);
  s.paid = .34; assert.equal(c.sessionBreakdown(s, .2).difference, .04);
});

test('home sessions permit a manually entered per-minute rate after completion', () => {
  const c = context(), s = session({ fast: false, brand: 'home', pricing: { unit: 'minute', rate: .1, fee: .5 } });
  assert.equal(c.sessionCost(s, .2), 3.5);
});

test('manual rate edits retain the final receipt and other historical fields', async () => {
  const s = session({ fast: false, brand: 'evgo', paid: 12, custom: 'preserved' }), u = uiContext([s]);
  u.choices.push(0); u.inputs.push(['0.50', '1']);
  await u.ctx.ui.editChargePrice(s);
  assert.equal(s.pricing.rate, .5); assert.equal(s.pricing.fee, 1); assert.equal(s.paid, 12); assert.equal(s.custom, 'preserved');
  u.ctx.ui.openCharge(s); u.ctx.ui.chargeSessionTab();
  assert.equal(u.rows.find(r => r.label === 'Taxes and other fees').value, '$2.00');
  assert.equal(u.rows.find(r => r.label === 'Receipt total').value, '$12.00');
});

test('the session screen shows a discount instead of negative taxes', () => {
  const s = session({ pricing: { unit: 'kwh', rate: .5, fee: 0 }, paid: 8 }), u = uiContext([s]);
  u.ctx.ui.openCharge(s); u.ctx.ui.chargeSessionTab();
  assert.equal(u.rows.find(r => r.label === 'Discount / adjustment').value, '−$2.00');
  assert.equal(u.rows.some(r => r.label === 'Taxes and other fees'), false);
});

test('cancelled and invalid rate edits leave historical values unchanged', async () => {
  const s = session({ pricing: { unit: 'kwh', rate: .4, fee: 0 }, paid: 10 }), u = uiContext([s]);
  const before = JSON.stringify(s);
  u.choices.push(-1); await u.ctx.ui.editChargePrice(s); assert.equal(JSON.stringify(s), before);
  u.choices.push(0); u.inputs.push(null); await u.ctx.ui.editChargePrice(s); assert.equal(JSON.stringify(s), before);
  u.choices.push(0); u.inputs.push(['-0.3', '0']); await u.ctx.ui.editChargePrice(s); assert.equal(JSON.stringify(s), before);
});

test('rate edits do not write into another car after a switch', async () => {
  const s = session(), u = uiContext([s]);
  u.ctx.choose = async () => { u.ctx.SLOT = 2; return 0; };
  await u.ctx.ui.editChargePrice(s); assert.equal(s.pricing, undefined);
});

test('Home, ten networks, Other names and Unspecified remain distinct', async () => {
  const c = context();
  assert.equal(vm.runInContext('CHARGE_BRANDS.length', c), 10);
  assert.equal(c.chargeBrand({}), 'Unspecified');
  assert.equal(c.chargeBrand({ brand: 'home' }), 'Home');
  assert.equal(c.chargeBrand({ brand: 'ionna' }), 'IONNA');
  assert.equal(c.chargeBrand({ brand: 'electrify-america' }), 'Electrify America');
  const s = session(), u = uiContext([s]);
  u.choices.push(11); u.inputs.push(['My local charger']); await u.ctx.ui.editChargeBrand(s);
  assert.equal(s.brand, 'other'); assert.equal(s.chargerName, 'My local charger');
  u.choices.push(0); await u.ctx.ui.editChargeBrand(s);
  assert.equal(s.brand, 'home'); assert.equal(s.chargerName, undefined);
});

test('brand sorting preserves sessions and sorts dates within a brand', () => {
  const c = context(), list = [session({ id: 'late', brand: 'evgo', t1: 30 }), session({ id: 'home', brand: 'home', t1: 40 }), session({ id: 'early', brand: 'evgo', t1: 10 })];
  const before = JSON.stringify(list), sorted = c.chargeHistoryList(list, 'brand', 'all');
  assert.equal(sorted.map(s => s.id).join(','), 'late,early,home');
  assert.equal(c.chargeHistoryList(list, 'newest', 'home').map(s => s.id).join(','), 'home');
  assert.equal(c.chargeHistoryList(list, 'oldest', 'evgo').map(s => s.id).join(','), 'early,late');
  assert.equal(JSON.stringify(list), before);
});

test('full-history filter and sort work through the view callbacks', async () => {
  const u = uiContext([session({ brand: 'home' }), session({ id: 'two', brand: 'chargepoint' })]);
  u.ctx.ui.allChargesTab();
  u.choices.push(2); await u.rows.find(r => r.title === 'Sort: Newest first').onTap();
  u.choices.push(1); await u.rows.find(r => r.title === 'Show: All chargers').onTap();
  u.rows.length = 0; u.ctx.ui.allChargesTab();
  assert.ok(u.rows.find(r => r.title === 'Sort: Charger brand (A–Z)'));
  assert.ok(u.rows.find(r => r.title === 'Show: Home'));
  assert.ok(u.rows.find(r => r.title === 'All charging sessions' && r.sub.startsWith('1 of 2')));
});

test('new session samples contain only observed battery levels and reported power', () => {
  const c = context(), log = { last: null, list: [] };
  const read = (minutes, soc, power) => ({ updated: new Date(t0 + minutes * 60000).toISOString(), soc, odo: 1234, fast: true, charging: 'on', plug: 'on', power });
  c.addReading(log, read(0, 20, 0), settings);
  c.addReading(log, read(5, 25, 60), settings);
  c.addReading(log, read(10, 30, undefined), settings);
  c.addReading(log, read(15, 35, 45), settings);
  const series = c.sessionSeries(log.list[0], []);
  assert.equal(series.soc.length, 4); assert.equal(series.power.length, 2);
  assert.equal(series.power.map(p => p[1]).join(','), '60,45');
});

test('legacy graphs use retained battery readings at the session odometer without inventing power', () => {
  const c = context(), s = session();
  const battery = [[t0, 20, 90, 1234, 2], [t0 + 60000, 21, 90, 1234, 2], [t0 + 120000, 22, 90, 9999, 2], [s.t1 + 60000, 50, 90, 1234, 2]];
  const series = c.sessionSeries(s, battery);
  assert.equal(series.soc.length, 2); assert.equal(series.power.length, 0);
  assert.equal(c.sessionSeries(s, []).soc.length, 0);
});

test('session samples override duplicate battery entries and ignore invalid data', () => {
  const c = context(), s = session({ samples: [[t0, 25, 50], [t0 + 60000, 200, 0], [t0 - 1, 10, 20]] });
  const series = c.sessionSeries(s, [[t0, 20, 90, 1234, 2]]);
  assert.equal(series.soc.length, 1); assert.equal(series.soc[0][1], 25);
  assert.equal(series.power.length, 1);
});

test('long gaps split graph segments instead of drawing a continuous curve', () => {
  const c = context(), points = [[t0, 20], [t0 + 60000, 21], [t0 + 40 * 60000, 30]];
  const parts = c.sessionChartSegments(points);
  assert.equal(parts.length, 2); assert.equal(parts[0].length, 2); assert.equal(parts[1].length, 1);
});

test('sample storage stays bounded and retains the first observation', () => {
  const c = context(), log = { last: null, list: [] };
  for (let i = 0; i < 245; i++) c.addReading(log, { updated: new Date(t0 + i * 60000).toISOString(), soc: 20, odo: 1234, fast: true, charging: 'on', plug: 'on', power: 0 }, settings);
  assert.equal(log.list.length, 1); assert.equal(log.list[0].samples.length, 240);
  assert.equal(log.list[0].samples[0][0], t0); assert.equal(log.list[0].samples.at(-1)[0], t0 + 244 * 60000);
});
