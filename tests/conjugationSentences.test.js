import test from 'node:test';
import assert from 'node:assert/strict';
import {verbs,pool,tenses} from '../src/verbs.js';
import {sentenceFor,supportsSentence} from '../src/conjugationSentences.js';
test('context bank covers personal verbs and skips special constructions',()=>{
 assert.deepEqual(verbs.filter(v=>!supportsSentence({v})).map(v=>v.word).sort(),['doler','haber','ocurrir']);
});
test('every supported question has one blank and a clear subject',()=>{
 const deck=pool({types:['ar','er','ir','irregular'],tenses,category:'all',range:'all',vosotros:true,vos:true}).filter(supportsSentence);
 assert.ok(deck.length>100);
 for(const q of deck){
 const sentence=sentenceFor(q);
 assert.ok(sentence.startsWith(['Yo','Tú','Ella','Nosotros','Vosotros','Ellos','Vos'][q.s]+' '));
 assert.equal(sentence.split('_____').length,2);
 assert.ok(sentence.endsWith('.'));
 }
});
test('example prompts',()=>{
 assert.equal(sentenceFor({v:{word:'tener'},s:0,t:'Present'}),'Yo _____ tiempo.');
 assert.equal(sentenceFor({v:{word:'volver'},s:3,t:'Future'}),'Nosotros _____ a casa.');
});
