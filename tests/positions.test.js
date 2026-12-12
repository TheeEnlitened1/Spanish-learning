import test from 'node:test';
import assert from 'node:assert/strict';
import {positionWords,studyTarget,positionCandidates} from '../src/positions.js';
import {glossary} from '../src/glossary.js';
import {makeCards,isMatch} from '../src/vocabulary.js';
import {advanceRecall,perfectRound,practiceCandidates} from '../src/vocabProgress.js';
test('ten unique position cues are included in glossary',()=>{
 assert.equal(positionWords.length,10);
 assert.equal(new Set(positionWords.map(w=>w.image)).size,10);
 assert.equal(new Set(positionWords.map(w=>w.word)).size,10);
 assert.deepEqual(positionCandidates(glossary),positionWords);
 for(const w of positionWords)assert.ok(w.en&&w.es&&w.description);
});
test('picture cards never expose answer text and pair normally',()=>{
 for(const mode of ['es','en']){
 const cards=makeCards(positionWords,mode);
 assert.equal(cards.length,20);
 for(const w of positionWords){
 const meaning=cards.find(c=>c.pair===w.word&&c.kind==='meaning');
 const word=cards.find(c=>c.pair===w.word&&c.kind==='word');
 assert.equal(meaning.image,w.image);assert.equal(meaning.text,'');assert.equal(word.text,w.word);assert.ok(isMatch(word,meaning));
 }}
});
test('known words can be excluded without blocking short rounds',()=>{
 const [first,...rest]=positionWords;
 const available=practiceCandidates(positionWords,{[first.word]:{status:'known'}});
 assert.deepEqual(available,rest);assert.equal(studyTarget(available.length,true),9);
 assert.equal(studyTarget(0,true),0);assert.equal(studyTarget(3,false),10);
 assert.ok(perfectRound(9,0,9));assert.ok(!perfectRound(9,1,9));
 const next=advanceRecall(available,[],false);assert.equal(next.queue.at(-1),available[0]);
});
