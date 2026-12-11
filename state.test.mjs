import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fresh,moveFood,restore,dropFood,eatFood,toggleFridge} from './state.ts';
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

test('makanan boleh dibawa terus, ditinggal di permukaan, dan diambil selepas reload',()=>{
 const s=fresh();
 assert.equal(eatFood(s,0,0),false);
 s.fridge=true;
 assert.equal(eatFood(s,0,0),true);
 assert.equal(dropFood(s,0,[700,312]),false);
 assert.equal(dropFood(s,1,[500,90]),false);
 assert.equal(dropFood(s,1,[452,300]),true);
 s.fridge=false;
 const resumed=restore(JSON.stringify(s));
 assert.deepEqual(resumed.foodPositions[1],[452,300]);
 assert.equal(dropFood(resumed,1,[704,317]),true);
 assert.equal(dropFood(resumed,1,[1000,389]),true);
 assert.deepEqual(resumed.foodPositions[1],[1000,389]);
 assert.equal(eatFood(resumed,1,1),true);
 assert.deepEqual(resumed.foodPositions,[null,null,null,null]);
 assert.equal(eatFood(resumed,1,1),false);
});
test('save lama dengan makanan di pinggan masih boleh dibaca',()=>{
 const old=restore('{"place":"home","meals":[1,0,0,0]}');
 assert.equal(old.meals[0],1);
 assert.equal(old.foodPositions[0],null);
 assert.equal(eatFood(old,0,0),true);
});
test('peti sejuk diisi semula hanya selepas semua makanan habis dimakan',()=>{
 const s=fresh();
 s.meals=[2,3,2,1];toggleFridge(s);
 assert.deepEqual(s.meals,[2,3,2,1]);
 assert.equal(eatFood(s,3,0),true);
 toggleFridge(s);toggleFridge(s);
 assert.deepEqual(s.meals,[0,0,0,0]);
});
