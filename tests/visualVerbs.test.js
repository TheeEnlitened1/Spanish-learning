import test from 'node:test';
import assert from 'node:assert/strict';
import {glossary} from '../src/glossary.js';
import {verbVisuals,promptPool} from '../src/visualVerbs.js';
import {makeCards,isMatch} from '../src/vocabulary.js';
import {practiceCandidates} from '../src/vocabProgress.js';
test('all fifteen action illustrations have glossary entries and distinct IDs',()=>{
 const words=promptPool(glossary,{promptStyle:'images',wordType:'verb'});
 assert.equal(words.length,15);
 assert.equal(new Set(words.map(w=>w.image)).size,15);
 for(const w of words){assert.equal(w.image,verbVisuals[w.word].image);assert.ok(w.en&&w.es&&w.description)}
});
test('image mode includes only illustrated words and preserves type selection',()=>{
 const words=promptPool(glossary,{promptStyle:'images',level:'20'});
 assert.equal(words.length,25);assert.ok(words.every(w=>w.image));
 assert.equal(promptPool(glossary,{promptStyle:'images',wordType:'noun'}).length,0);
 assert.equal(promptPool(glossary,{promptStyle:'images',wordType:'preposition'}).length,10);
 assert.equal(practiceCandidates(words,{comer:{status:'known'}}).length,24);
});
test('definitions remain available for abstract verbs and illustrated words',()=>{
 const words=promptPool(glossary,{promptStyle:'definitions',wordType:'verb',level:'all'});
 assert.ok(words.some(w=>w.word==='ser'&&!w.image));
 assert.ok(words.some(w=>w.word==='comer'&&w.image));
 assert.equal(promptPool(glossary,{promptStyle:'definitions',wordType:'preposition',level:'20'}).length,10);
 const word=words.find(w=>w.word==='comer');
 for(const mode of ['es','en']){
 const cards=makeCards([word],mode,'definitions');
 const meaning=cards.find(c=>c.kind==='meaning');
 assert.equal(meaning.text,word[mode]);assert.equal(meaning.image,undefined);
 const visual=makeCards([word],mode,'images');
 const picture=visual.find(c=>c.kind==='meaning');
 assert.equal(picture.image,word.image);assert.equal(picture.text,'');
 assert.ok(isMatch(picture,visual.find(c=>c.kind==='word')));
 }
});
