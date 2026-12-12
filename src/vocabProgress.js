const key='spanish-vocab-bank-v1';
export function loadBank(storage=globalThis.localStorage){try{const value=JSON.parse(storage.getItem(key)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{}}catch{return {}}}
export function saveWords(words,status,storage=globalThis.localStorage){const bank=loadBank(storage);for(const w of words){const old=bank[w.word];bank[w.word]={...w,status:old?.status==='learned'?'learned':status,acquiredAt:old?.acquiredAt||new Date().toISOString(),updatedAt:new Date().toISOString()}}try{storage.setItem(key,JSON.stringify(bank))}catch{}return bank}
export function recallMatches(answer,word,accents=false){const norm=s=>{const v=s.trim().toLowerCase().normalize('NFC');return accents?v:v.normalize('NFD').replace(/\u0301/g,'').normalize('NFC')};return norm(answer)===norm(word)}
export function perfectRound(completed,errors,total){return total===10&&completed===total&&errors===0}

// A miss rotates the current word; a correct response removes it permanently.
export function advanceRecall(queue,correct,ok){if(!queue.length)return {queue,correct};const [word,...rest]=queue;return ok?{queue:rest,correct:[...correct,word]}:{queue:[...rest,word],correct};}
