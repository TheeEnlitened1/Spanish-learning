import test from 'node:test';
import assert from 'node:assert/strict';
import {pairs,questions,makeDeck} from '../src/verbSelection.js';
test('all prompts have a valid pair, answer, explanation and unique blank',()=>{assert.equal(questions.length,32);for(const q of questions){assert.ok(pairs[q.pair][q.side]);assert.ok(q.answer&&q.reason&&q.translation);assert.equal(q.sentence.split('___').length,2)}});
test('deck respects pair and tense filters',()=>{const d=makeDeck([0,1,2],['Present']);assert.equal(d.length,6);assert.ok(d.every(q=>q.pair<3&&q.tense==='Present'));assert.equal(new Set(d.map(q=>q.id)).size,d.length);assert.deepEqual(makeDeck([],['Present']),[]);assert.deepEqual(makeDeck([0],[]),[])});
test('each pair includes both choices',()=>{for(let i=0;i<pairs.length;i++)assert.equal(new Set(questions.filter(q=>q.pair===i).map(q=>q.side)).size,2)});
