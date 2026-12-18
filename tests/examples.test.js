import assert from 'node:assert/strict';
import {test} from 'node:test';
import {workedExamples,workedExampleFromHash} from '../src/examples.js';
import {salary} from '../src/salary.js';

test('published worked examples still match the 2026 calculator',()=>{
  const expectations={main:[19012,2400,8588],secondary:[17112,2400,10488],pension:[18099.36,2272,8028.64]};
  assert.deepEqual(Object.keys(workedExamples),Object.keys(expectations));
  for(const [key,amounts] of Object.entries(expectations)){
    assert.equal(workedExampleFromHash('#example-'+key),workedExamples[key]);
    const {net,am,incomeTax}=salary(workedExamples[key]);
    assert.deepEqual([net,am,incomeTax].map(value=>Number(value.toFixed(2))),amounts);
  }
});

test('only fixed worked-example IDs can populate fields',()=>{
  for(const hash of ['', '#calculator', '#example-unknown', '#example-__proto__', '#example-constructor', '#example-main&gross=1', '#example-%6dain', '#gross=30000']){
    assert.equal(workedExampleFromHash(hash),null,hash);
  }
});
