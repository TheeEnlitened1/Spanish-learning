import React,{useState,useRef,useEffect} from 'react';
import {pairs,makeDeck,advanceQueue} from './verbSelection.js';
import './gender.css';

export default function VerbSelection(){
 const [phase,P]=useState('setup'),[queue,Q]=useState<any[]>([]),[total,T]=useState(0),[correct,C]=useState<any[]>([]),[mistakes,M]=useState<any[]>([]),[feedback,F]=useState<any>(null),[show,SH]=useState(false),[offset,O]=useState(0);
 const origin=useRef<any>(null),lock=useRef(false);
 const q=queue[0];
 function start(){const d=makeDeck();Q(d);T(d.length);C([]);M([]);F(null);SH(false);O(0);origin.current=null;lock.current=false;P('play')}
 function choose(side:number){
  if(phase!=='play'||!q||lock.current)return;
  lock.current=true;origin.current=null;O(0);
  const result=advanceQueue(queue,side);
  const attempt={...q,chosen:side};
  if(result.correct)C(old=>[...old,attempt]);else M(old=>[...old,attempt]);
  F({correct:result.correct,next:result.queue});
 }
 useEffect(()=>{
  if(phase!=='play'||!feedback)return;
  const timer=window.setTimeout(()=>{
   Q(feedback.next);F(null);SH(false);O(0);origin.current=null;lock.current=false;
   if(!feedback.next.length)P('done');
  },500);
  return()=>window.clearTimeout(timer);
 },[phase,feedback]);
 useEffect(()=>{
  if(phase!=='play')return;
  const key=(e:KeyboardEvent)=>{if(e.repeat||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();choose(e.key==='ArrowLeft'?0:1)}};
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
 },[phase,queue,feedback]);
 function sentence(r:any){const [before,after]=r.sentence.split('___');return <>{before}<strong><u>{r.answer}</u></strong>{after}</>}
 return <>
 <h1>Verb selection trainer</h1>
 {phase==='setup'?<section><h2>Choose the right verb</h2><p>All {pairs.length} verb pairs · {pairs.length*2} sentences · Present tense</p><p className="muted">Swipe or tap the correct infinitive. Missed sentences return to the end of the queue. Finish when every sentence is correct.</p><button className="primary" onClick={start}>Start practice</button></section>:<>
 <div className="stats"><div><small>Mastered</small><strong>{correct.length}/{total}</strong></div><div><small>Remaining</small><strong>{total-correct.length}</strong></div><div><small>Mistakes</small><strong>{mistakes.length}</strong></div></div>
 {phase==='play'&&q?<section>
 <div className="gender-card verb-choice-card" style={{transform:'translateX('+offset+'px)',background:feedback?(feedback.correct?'#14532d':'#7f1d1d'):undefined,color:feedback?'#fff':undefined}} onPointerDown={e=>{if(lock.current||!e.isPrimary||e.button!==0)return;origin.current={x:e.clientX,y:e.clientY,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(origin.current?.id===e.pointerId)O(Math.max(-90,Math.min(90,e.clientX-origin.current.x)))}} onPointerCancel={()=>{origin.current=null;O(0)}} onPointerUp={e=>{const o=origin.current;origin.current=null;O(0);if(!o||o.id!==e.pointerId)return;const dx=e.clientX-o.x,dy=e.clientY-o.y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy))choose(dx<0?0:1)}}>
 <small role="status">{feedback?(feedback.correct?'✓ Correct':'✗ '+pairs[q.pair][q.side]):'Choose the infinitive'}</small>
 <strong style={{fontSize:'clamp(1.2rem,5vw,1.8rem)'}}>{feedback?q.sentence.replace('___',q.answer):q.sentence}</strong>{show&&<span>{q.translation}</span>}</div>
 <div className="gender-buttons"><button disabled={!!feedback} onClick={()=>choose(0)}>← {pairs[q.pair][0]}</button><button disabled={!!feedback} onClick={()=>choose(1)}>{pairs[q.pair][1]} →</button></div>
 {!show&&<button className="secondary" onClick={()=>SH(true)}>Show translation</button>}
 <button className="secondary" onClick={()=>P('setup')}>Reset practice</button>
 </section>:<section><h2>Session complete</h2><p>All {total} sentences mastered. {mistakes.length} incorrect attempts.</p><button className="primary" onClick={start}>Play again</button></section>}
 <section><h3>Correct ({correct.length})</h3>{correct.map(r=><div key={r.id} style={{borderLeft:'3px solid #4ade80',background:'#14532d',color:'#f0fdf4',padding:'8px 12px',marginBottom:6,borderRadius:6}}>✓ {sentence(r)}</div>)}</section>
 <section><h3>Mistakes ({mistakes.length})</h3>{mistakes.map((r,i)=><div key={i} style={{borderLeft:'3px solid #f87171',background:'#7f1d1d',color:'#fef2f2',padding:'8px 12px',marginBottom:6,borderRadius:6}}>✗ {sentence(r)}<div>Selected: {pairs[r.pair][r.chosen]} · Correct: {pairs[r.pair][r.side]}</div><small>{r.reason}</small></div>)}</section>
 </>}
 <details><summary>Verb selection cheat sheet</summary>{pairs.map((p,i)=><p key={i}><b>{p[0]} / {p[1]}</b> — {p[2]}</p>)}</details>
 </>
}
