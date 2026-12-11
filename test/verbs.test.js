import test from 'node:test';import assert from 'node:assert/strict';import {verbs,conjugate,pool,draw,normalize,tenses,endings} from '../src/verbs.js';
const v=w=>verbs.find(x=>x.word===w);
test('regular endings',()=>{assert.equal(conjugate(v('hablar'),'Preterite',0),'hablé');assert.equal(conjugate(v('comer'),'Imperfect',3),'comíamos');assert.equal(conjugate(v('vivir'),'Future',4),'viviréis');assert.equal(conjugate(v('buscar'),'Preterite',0),'busqué');assert.equal(conjugate(v('pagar'),'Preterite',0),'pagué')});
test('irregular forms',()=>{assert.equal(conjugate(v('hacer'),'Preterite',2),'hizo');assert.equal(conjugate(v('decir'),'Preterite',5),'dijeron');assert.equal(conjugate(v('venir'),'Future',0),'vendré');assert.equal(conjugate(v('ser'),'Present',6),'sos');assert.equal(conjugate(v('dormir'),'Preterite',5),'durmieron')});
test('settings, empty pool and first question',()=>{const s={types:['ar'],tenses:['Present'],category:'travel',vos:false,vosotros:false};const d=pool(s);assert.ok(d.length);assert.ok(draw(d,null).answer);assert.ok(d.every(q=>q.v.type==='ar'&&q.v.categories.includes('travel')&&q.s!==4&&q.s!==6));assert.equal(draw(pool({...s,types:[]}),null),null);assert.ok(pool({...s,vos:true,vosotros:true}).some(q=>q.s===6))});
test('all forms defined',()=>{for(const verb of verbs)for(const t of tenses)for(let s=0;s<7;s++)assert.ok(conjugate(verb,t,s)&&!conjugate(verb,t,s).includes('undefined'))});
test('accent toggle preserves ñ',()=>{assert.equal(normalize('HABLÉ',false),'hable');assert.notEqual(normalize('hablé',true),normalize('hable',true));assert.notEqual(normalize('año',false),normalize('ano',false))});
test('spelling-changing verbs are irregular across all tense filters',()=>{
 const examples={buscar:'busqué',llegar:'llegué',pagar:'pagué',acercar:'acerqué',realizar:'realicé',explicar:'expliqué',utilizar:'utilicé',rechazar:'rechacé',organizar:'organicé',practicar:'practiqué',empezar:'empecé'};
 for(const [word,answer] of Object.entries(examples)){assert.equal(v(word).type,'irregular',word);assert.equal(conjugate(v(word),'Preterite',0),answer)}
 for(const word of ['hablar','comer','vivir','abrir','escribir'])assert.equal(v(word).type,word.slice(-2),word);
 const settings={types:['irregular'],tenses:['Present'],category:'all',range:'all',vos:false,vosotros:false};
 assert.ok(pool(settings).some(q=>q.v.word==='llegar'&&q.answer==='llego'));
 assert.ok(!pool({...settings,types:['ar','er','ir']}).some(q=>q.v.word==='llegar'));
});
test('every classification reflects the complete five-tense paradigm',()=>{
 for(const verb of verbs){
  const kind=verb.word.slice(-2).normalize('NFD').replace(/\u0301/g,'');
  const stem=verb.word.slice(0,-2);
  const differs=tenses.some(t=>Array.from({length:7},(_,s)=>conjugate(verb,t,s)!==(endings[t].all?verb.word+endings[t].all[s]:stem+endings[t][kind][s])).some(Boolean));
  assert.equal(verb.type,differs?'irregular':kind,verb.word);
 }
});
