import test from 'node:test';
import assert from 'node:assert/strict';
import {pairs,questions,makeDeck,advanceQueue} from '../src/verbSelection.js';
test('bank contains at least ten unique present-tense prompts per pair',()=>{
 assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
 assert.equal(new Set(questions.map(q=>q.sentence)).size,questions.length);
 for(let i=0;i<pairs.length;i++){
  const bank=questions.filter(q=>q.pair===i);
  assert.ok(bank.length>=10);
  for(const side of [0,1])assert.ok(bank.filter(q=>q.side===side).length>=5);
 }
 for(const q of questions){assert.ok(pairs[q.pair][q.side]);assert.equal(q.tense,'Present');assert.ok(q.answer&&q.reason&&q.translation);assert.equal(q.sentence.split('___').length,2)}
});
test('session samples one distinct prompt per side for every pair',()=>{
 for(const random of [()=>0,()=>0.99,Math.random]){
  const d=makeDeck(random);assert.equal(d.length,pairs.length*2);assert.equal(new Set(d.map(q=>q.id)).size,d.length);
  for(let i=0;i<pairs.length;i++)assert.deepEqual(d.filter(q=>q.pair===i).map(q=>q.side).sort(),[0,1]);
 }
});
test('missed prompt moves to end, correct prompt is removed, input is unchanged',()=>{
 const d=makeDeck(()=>0),q=d[0],snapshot=[...d];
 const miss=advanceQueue(d,1-q.side);assert.equal(miss.correct,false);assert.deepEqual(miss.queue,[...d.slice(1),q]);assert.deepEqual(d,snapshot);
 const hit=advanceQueue(d,q.side);assert.equal(hit.correct,true);assert.deepEqual(hit.queue,d.slice(1));
});
test('completion requires every prompt to be answered correctly',()=>{
 let queue=makeDeck(()=>0);const first=queue[0];queue=advanceQueue(queue,1-first.side).queue;
 while(queue.length>1)queue=advanceQueue(queue,queue[0].side).queue;
 assert.deepEqual(queue,[first]);assert.deepEqual(advanceQueue(queue,first.side),{queue:[],correct:true});assert.deepEqual(advanceQueue([],0),{queue:[],correct:false});
});
