import test from 'node:test';
import assert from 'node:assert/strict';
import {glossary,groupWords} from '../src/glossary.js';
import {vocabulary} from '../src/vocabulary.js';
import {nouns} from '../src/gender.js';
import {verbs} from '../src/verbs.js';
import {pairs} from '../src/verbSelection.js';
import {loadBank,saveWords,setWordStatus,isAcquired,practiceCandidates,prioritizeUnknown} from '../src/vocabProgress.js';
const storage=()=>{const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}};
test('glossary covers all existing curricula with unique words and usable definitions',()=>{
 const words=new Set(glossary.map(w=>w.word));
 assert.equal(words.size,glossary.length);
 for(const w of [...vocabulary,...verbs])assert.ok(words.has(w.word),w.word);
 for(const n of nouns)assert.ok(words.has(n.singular),n.singular);
 for(const pair of pairs)for(const word of pair.slice(0,2))assert.ok(words.has(word),word);
 for(const w of glossary){assert.ok(w.en&&w.es&&w.type);if(w.type==='noun')assert.ok(['el','la'].includes(w.article))}
});
test('groups by grammatical type and sorts Spanish words alphabetically',()=>{
 const groups=groupWords(glossary);
 assert.deepEqual(groups.map(g=>g.type),['noun','preposition','verb']);
 for(const g of groups){assert.ok(g.words.every(w=>w.type===g.type));assert.deepEqual(g.words.map(w=>w.word),g.words.map(w=>w.word).sort((a,b)=>a.localeCompare(b,'es')))}
});
test('manual overrides persist and requeue known or learned words',()=>{
 const s=storage(),[a,b,c]=glossary;
 saveWords([a],'learned',s);saveWords([b],'known',s);
 assert.deepEqual(practiceCandidates([a,b,c],loadBank(s)),[c]);
 setWordStatus(a,'unknown',s);assert.equal(loadBank(s)[a.word].status,'unknown');
 assert.deepEqual(practiceCandidates([a,b,c],loadBank(s)),[a,c]);
 assert.deepEqual(practiceCandidates([a,b,c],loadBank(s),true),[a,b,c]);
 assert.deepEqual(prioritizeUnknown([b,a,c],loadBank(s)),[a,c,b]);
 setWordStatus(c,'known',s);assert.ok(isAcquired(loadBank(s)[c.word]));
 assert.deepEqual(practiceCandidates([a,b,c],loadBank(s)),[a]);
 saveWords([a],'learned',s);assert.equal(loadBank(s)[a.word].status,'learned');
 setWordStatus(a,'unknown',s);assert.equal(isAcquired(loadBank(s)[a.word]),false);
 assert.equal(loadBank(s)[b.word].status,'known');
});
