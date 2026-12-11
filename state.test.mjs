import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,moveFood,restore} from './state.ts';
test('hidang: peti sejuk → pinggan → watak',()=>{const s=fresh();assert.equal(moveFood(s,0,'plate'),false);s.fridge=true;assert.equal(moveFood(s,0,'person0'),false);assert.equal(moveFood(s,0,'plate'),true);assert.equal(moveFood(s,0,'person1'),true);assert.equal(s.meals[0],3);assert.equal(moveFood(s,0,'plate'),false)});
test('simpan, pulih dan data rosak',()=>{const s=fresh();s.place='mosque';s.outfits=[2,1];s.shoes=true;assert.deepEqual(restore(JSON.stringify(s)),s);assert.deepEqual(restore('{'),fresh());assert.deepEqual(restore('{"place":"constructor","meals":[99]}'),fresh())});
test('pinggan mengekalkan makanan selepas pintu ditutup dan halaman dimuat semula',()=>{
  const s=fresh();s.place='home';s.fridge=true;
  assert.equal(moveFood(s,0,'plate'),true);
  s.fridge=false;
  const restored=restore(JSON.stringify(s));
  assert.equal(moveFood(restored,1,'plate'),false);
  assert.equal(moveFood(restored,0,'person0'),true);
  assert.deepEqual(restored.meals,[2,0,0,0]);
});
