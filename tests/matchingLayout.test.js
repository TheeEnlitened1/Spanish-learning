import test from 'node:test';
import assert from 'node:assert/strict';
import {matchingRows,completedRows} from '../src/matchingLayout.js';
const cards=[{id:'a:w',pair:'a',kind:'word'},{id:'b:m',pair:'b',kind:'meaning'},{id:'c:w',pair:'c',kind:'word'},{id:'a:m',pair:'a',kind:'meaning'},{id:'b:w',pair:'b',kind:'word'},{id:'c:m',pair:'c',kind:'meaning'}];
test('unmatched rows preserve independent shuffled column order',()=>{assert.deepEqual(matchingRows(cards,[]).map(row=>row.map(c=>c.id)),[['a:w','b:m'],['c:w','a:m'],['b:w','c:m']]);assert.deepEqual(matchingRows(cards,['a']).map(row=>row.map(c=>c.id)),[['c:w','b:m'],['b:w','c:m']]);assert.deepEqual(matchingRows(cards,['a','b','c']),[])});
test('completed pairs join correctly in completion order',()=>{assert.deepEqual(completedRows(cards,['c','a']).map(row=>row.map(c=>c.id)),[['c:w','c:m'],['a:w','a:m']])});
