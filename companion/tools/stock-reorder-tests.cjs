'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, 'stock-reorder.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const rules = vm.runInNewContext(script.split('const form=')[0]+'\n({calculate,demoRows})');
const {calculate, demoRows} = rules;
for(const [i,p,q] of [[0,7n,13n],[1,10n,0n],[2,-3n,15n]]){
  const actual=calculate(demoRows[i]);
  assert.equal(actual.projected,p);
  assert.equal(actual.quantity,q);
}
for(const bad of ['', ' ', -1, '2.5', 'no', '2e2', '1,000', 'Infinity', '9007199254740992']){
  for(const field of ['onHand','onOrder','committed','minimum','target']){
    assert.ok(calculate({...demoRows[0],[field]:bad}).errors[field],field+': '+bad);
  }
}
for(const [inputs,p,q] of [
  [{onHand:11},11n,0n],
  [{onHand:0,onOrder:0,committed:0,minimum:0,target:0},0n,0n],
  [{onHand:0,onOrder:0,committed:0,minimum:1,target:1},0n,1n],
  [{onHand:0,onOrder:0,committed:9007199254740991,minimum:10,target:9007199254740991},-9007199254740991n,18014398509481982n]
]){
  const actual=calculate({onHand:0,onOrder:0,committed:0,minimum:10,target:20,...inputs});
  assert.equal(actual.projected,p);
  assert.equal(actual.quantity,q);
}
assert.match(calculate({...demoRows[0],minimum:21}).errors.target,/at least the minimum/);
assert.doesNotMatch(html,/<script[^>]+src=|<link[^>]+href=|fetch\s*\(/i);
console.log('61 assertions passed: demo, invalid inputs, thresholds, and offline contract.');
