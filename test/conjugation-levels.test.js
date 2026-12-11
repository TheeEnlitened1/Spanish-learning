import test from 'node:test';
import assert from 'node:assert/strict';
import {verbs,isIrregularInTense,vocabularyLevel,practicePool,balancedDraw} from '../src/verbs.js';
import {supportsSentence} from '../src/conjugationSentences.js';
const settings={levels:['beginner','intermediate','advanced'],tenses:['Present','Preterite','Future'],regularity:'both',vosotros:false,vos:false};
test('regularity depends on tense, including spelling changes',()=>{
 const llegar=verbs.find(v=>v.word==='llegar');
 assert.equal(isIrregularInTense(llegar,'Present'),false);
 assert.equal(isIrregularInTense(llegar,'Preterite'),true);
 const tener=verbs.find(v=>v.word==='tener');
 assert.equal(isIrregularInTense(tener,'Future'),true);
 assert.equal(isIrregularInTense(tener,'Imperfect'),false);
});
test('level boundaries do not overlap',()=>{
 for(const [priorityRank,level] of [[1,'beginner'],[50,'beginner'],[51,'intermediate'],[200,'intermediate'],[201,'advanced'],[null,'advanced']]) assert.equal(vocabularyLevel({priorityRank}),level);
});
test('pool applies all filters to each verb-tense pair',()=>{
 const deck=practicePool({...settings,levels:['beginner'],regularity:'regular'});
 assert.ok(deck.length);
 assert.ok(deck.every(q=>vocabularyLevel(q.v)==='beginner'&&!isIrregularInTense(q.v,q.t)&&settings.tenses.includes(q.t)&&q.s!==4&&q.s!==6));
 assert.ok(deck.some(q=>q.v.word==='llegar'&&q.t==='Present'));
 assert.ok(!deck.some(q=>q.v.word==='llegar'&&q.t==='Preterite'));
 const irregular=practicePool({...settings,regularity:'irregular'});
 assert.ok(irregular.length&&irregular.every(q=>isIrregularInTense(q.v,q.t)));
 assert.deepEqual(practicePool({...settings,levels:[]}),[]);
 assert.deepEqual(practicePool({...settings,tenses:[]}),[]);
});
test('draw gives equal probability to nonempty levels rather than pool sizes',()=>{
 const deck=practicePool(settings).filter(supportsSentence);
 const groups=[...new Set(deck.map(q=>vocabularyLevel(q.v)))];
 assert.equal(groups.length,3);
 for(let i=0;i<3;i++) assert.equal(vocabularyLevel(balancedDraw(deck,null,()=> (i+.5)/3).v),groups[i]);
 assert.equal(balancedDraw([],null),null);
 assert.equal(balancedDraw([deck[0]],deck[0]),deck[0]);
});
