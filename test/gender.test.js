import test from 'node:test';
import assert from 'node:assert/strict';
import {nouns,makeDeck} from '../src/gender.js';
test('number and exception filters',()=>{for(const number of ['singular','plural','both'])for(const exceptions of ['exclude','include','only']){const d=makeDeck({number,exceptions});assert.ok(d.length);assert.equal(new Set(d.map(n=>n.singular)).size,d.length);for(const n of d){assert.ok(number==='both'||n.form===number);assert.ok(exceptions==='include'||n.exception===(exceptions==='only'));assert.equal(n.word,n[n.form]);}}});
test('agua remains feminine regardless of article',()=>{for(const [number,article] of [['singular','el'],['plural','las']]){const n=makeDeck({number,exceptions:'only'}).find(n=>n.singular==='agua');assert.equal(n.gender,'f');assert.equal(n.article,article)}});
test('both genders are represented',()=>{assert.deepEqual(new Set(nouns.map(n=>n.gender)),new Set(['f','m']))});
