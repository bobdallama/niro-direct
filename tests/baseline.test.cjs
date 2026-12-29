const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../beta/Niro Direct.js'), 'utf8');

function equipmentContext(remote = {}) {
  const calls = [];
  const ctx = vm.createContext({
    console, KK: { vin: 'vehicle' }, kget: () => 'test-car',
    g: (o, key) => key.split('.').reduce((v, k) => v == null ? undefined : v[k], o),
    carInfo: () => ({ name: 'Niro EV' }), packKwh: () => 64,
    kiaCall: async (endpoint, method, body) => {
      calls.push({ endpoint, method, body: body ? body() : null });
      if (endpoint === 'ownr/gvl') return { json: { payload: { vehicleSummary: [] } } };
      return { json: { payload: { vehicleInfoList: [{ vehicleConfig: { vehicleFeature: { remoteFeature: remote } } }] } } };
    },
  });
  vm.runInContext(source.slice(source.indexOf('async function kiaExtra()'), source.indexOf('function kiaParse(')), ctx);
  return { ctx, calls };
}

test('Extra data requests and displays the equipment from the uploaded beta 8', async () => {
  const { ctx, calls } = equipmentContext({ heatedSteeringWheel: 1, ventSeat: true });
  const rows = await ctx.kiaExtra();
  assert.equal(calls[0].body.vehicleConfigReq.vehicleFeature, '1');
  assert.equal(calls[0].body.vehicleConfigReq.seatHeatCoolOption, '1');
  const equipment = rows.find(row => row[0] === 'Equipment Kia lists');
  assert.ok(equipment);
  assert.equal(equipment[1].find(row => row[0] === 'Heated steering wheel')[1], '1');
  assert.equal(equipment[1].find(row => row[0] === 'Ventilated seats')[1], 'true');
});

test('missing equipment data stays explicitly unknown', async () => {
  const { ctx } = equipmentContext();
  const rows = await ctx.kiaExtra();
  const equipment = rows.find(row => row[0] === 'Equipment Kia lists');
  assert.equal(equipment[1].find(row => row[0] === 'Ventilated seats')[1], 'Not sent by your car');
});

test('More displays the embedded logo and retains a working Back action', () => {
  const rows = []; let backed = false;
  class Row {
    addButton(text) { this.button = { text, leftAligned() {} }; return this.button; }
    addImage(data) { this.image = data; return { centerAligned() {} }; }
    addText(text) { this.text = text; }
  }
  const ctx = vm.createContext({
    UITableRow: Row, Font: { semiboldSystemFont: () => ({}) }, P: { cyan: 'cyan' },
    col: x => x, add: x => rows.push(x), goBack: () => { backed = true; },
    Image: { fromData: data => data }, Data: { fromBase64String: text => Buffer.from(text, 'base64') },
  });
  const logo = source.match(/^const LOGO_B64 = .*$/m)[0];
  const fn = source.slice(source.indexOf('  const logoRows ='), source.indexOf('  const heroRows ='));
  vm.runInContext(logo + '\n' + fn + '\nlogoRows();', ctx);
  assert.equal(rows.length, 2);
  assert.equal(rows[1].image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  rows[0].button.onTap(); assert.equal(backed, true);
});

test('the updater offers beta 10 to both uploaded beta 8 and published beta 9', () => {
  const ctx = vm.createContext({});
  vm.runInContext(source.slice(source.indexOf('function newerVersion('), source.indexOf('async function listVersions(')), ctx);
  assert.equal(ctx.newerVersion('1.8-beta.10', '1.8-beta.8'), true);
  assert.equal(ctx.newerVersion('1.8-beta.10', '1.8-beta.9'), true);
  assert.equal(ctx.newerVersion('1.8-beta.9', '1.8-beta.10'), false);
});
