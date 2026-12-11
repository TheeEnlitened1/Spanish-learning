import test from 'node:test';
import assert from 'node:assert/strict';
import {loadBank,saveWords,recallMatches,perfectRound} from '../src/vocabProgress.js';
test('bank persists, deduplicates, upgrades and never downgrades learned words',()=>{const map=new Map();const storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};const w={word:'ir',en:'go',es:'Moverse'};assert.deepEqual(loadBank(storage),{});saveWords([w],'known',storage);assert.equal(loadBank(storage).ir.status,'known');saveWords([w],'learned',storage);saveWords([w],'known',storage);assert.equal(loadBank(storage).ir.status,'learned');assert.equal(Object.keys(loadBank(storage)).length,1)});
test('recall handles optional accents but preserves ñ',()=>{assert.ok(recallMatches('  OIR ','oír'));assert.ok(!recallMatches('oir','oír',true));assert.ok(!recallMatches('ano','año'))});
test('only ten correct within time pass',()=>{assert.ok(perfectRound(10,0,10,true));assert.ok(!perfectRound(10,1,10,true));assert.ok(!perfectRound(9,0,10,true));assert.ok(!perfectRound(10,0,10,false));assert.ok(!perfectRound(9,0,9,true))});
