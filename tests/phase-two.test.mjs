import assert from 'node:assert/strict';
import test from 'node:test';
import { initialCalculatorSession, calculatorSessionReducer as reduce } from '../src/state/calculatorSession.ts';
import { buildResultPresentation as present, buildResultWhatsApp } from '../src/services/resultPresentation.ts';
import { buildDoseSheetHtml } from '../src/services/doseSheetHtml.ts';
const fixture = {
  input: { birdCategory: 'Broiler', flockCount: 12345, avgWeightKg: 1.45, durationHours: 48, manualWaterLitres: 3222 },
  problem: { name: 'Respiratory concern' }, durationHours: 48, cycleWaterLitres: 3222,
  cycleQuantity: 1234, quantityUnit: 'ml', primaryProduct: { name: 'A long primary product name' },
  packsRequired: 2, primaryPackLabel: '1 L Bottle', primaryRegimen: 'Existing regimen.', administrationWindow: 'Existing window.',
  dailyQuantity: 617, estimatedDailyWaterLitres: 1611,
};
test('session resumes all six step inputs and reset restores defaults without persistence', () => {
  const state = reduce(initialCalculatorSession, {type:'update', patch:{step:3,flockCount:'12345'}});
  assert.equal(state.started,true); assert.equal(state.step,3); assert.equal(state.flockCount,'12345');
  assert.equal(reduce(state,{type:'update',patch:{step:99}}).step,5);
  assert.deepEqual(reduce(state,{type:'reset'}), initialCalculatorSession);
  assert.equal(initialCalculatorSession.started,false);
});
test('presentation retains exact liquid and powder quantities and measured inputs', () => {
  for (const quantityUnit of ['ml','g']) {
    const p=present({...fixture,quantityUnit});
    assert.equal(p.dose,`1,234 ${quantityUnit}`); assert.equal(p.water,'3,222 L');
    assert.equal(p.waterSource,'Measured'); assert.equal(p.dailyDose,`617 ${quantityUnit}`);
    const text=buildResultWhatsApp(p);
    for(const value of ['12,345','1.45 kg','48 hours','3,222 L (measured)',p.dose,p.product.name]) assert.ok(text.includes(value));
  }
});
test('companion instructions stay separate and absent dose is never invented', () => {
  assert.equal(present(fixture).companion,undefined);
  const p=present({...fixture,input:{...fixture.input,manualWaterLitres:undefined},complementaryProduct:{name:'Companion'},complementaryProtocol:'Use separately.'});
  assert.equal(p.waterSource,'Estimated'); assert.equal(p.companion.dose,undefined);
  assert.doesNotMatch(buildResultWhatsApp(p),/Companion/);
  assert.match(buildResultWhatsApp(p),/\n\n/);
  assert.equal(present({...fixture,complementaryProduct:{name:'Companion'},complementaryCycleQuantity:500,complementaryQuantityUnit:'g'}).companion.dose,'500 g');
});

test('export HTML uses the same exact inputs and doses and escapes product text', () => {
  const p=present({...fixture,primaryProduct:{name:'Product <script>& name'},complementaryProduct:{name:'Separate companion'},complementaryCycleQuantity:321,complementaryQuantityUnit:'g',complementaryProtocol:'Use separately.'});
  const html=buildDoseSheetHtml(p,{primary:'data:image/png;base64,a',companion:'data:image/png;base64,b',font:'data:font/ttf;base64,c',boldFont:'data:font/ttf;base64,d'});
  for(const value of ['1,234 ml','3,222 L','12,345','321 g','Use separately.','Google Sans','data:font/ttf;base64,c']) assert.ok(html.includes(value));
  assert.match(html,/Product &lt;script&gt;&amp; name/);assert.doesNotMatch(html,/<script>/);
});
