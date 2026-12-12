import React from 'react';
// Orange is always the target. Blue is always the reference object.
export default function PositionPicture({image,description}:{image:string,description?:string}){
 const box=(x:number,y:number,w=44,h=36)=><rect x={x} y={y} width={w} height={h} rx="3" fill="#527caa" stroke="#a8c9f1" strokeWidth="2"/>;
 const ball=(x:number,y:number)=><circle cx={x} cy={y} r="10" fill="#ffad50" stroke="#ffe0b4" strokeWidth="2"/>;
 const boundary=(x:number,y:number,w:number,h:number)=><rect x={x} y={y} width={w} height={h} rx="4" fill="none" stroke="#a8c9f1" strokeWidth="3" strokeDasharray="5 3"/>;
 const vehicle= <g><path d="M66 76 V51 H98 L113 33 H139 L155 51 H166 V76 Z" fill="#527caa" stroke="#a8c9f1" strokeWidth="2"/><path d="M117 40 H136 L147 51 H108 Z" fill="#d0e4fa"/><circle cx="86" cy="78" r="8" fill="#202830" stroke="#a8c9f1" strokeWidth="2"/><circle cx="146" cy="78" r="8" fill="#202830" stroke="#a8c9f1" strokeWidth="2"/><path d="M169 40 H190 M184 34 L190 40 L184 46" stroke="#a8c9f1" fill="none" strokeWidth="2.5"/></g>;
 let scene:React.ReactNode;
 switch(image){
  case 'top':scene=<>{box(88,61)}{ball(110,51)}</>;break;
  case 'under':scene=<>{box(88,19)}<path d="M91 55 V100 M129 55 V100" stroke="#a8c9f1" strokeWidth="3"/>{ball(110,83)}</>;break;
  case 'front':scene=<>{vehicle}{ball(195,76)}</>;break;
  case 'behind':scene=<>{vehicle}{ball(37,76)}</>;break;
  case 'beside':scene=<>{box(77,51)}{ball(133,77)}</>;break;
  case 'between':scene=<>{box(43,50)}{box(133,50)}{ball(110,75)}</>;break;
  case 'inside':scene=<>{boundary(76,22,68,76)}{ball(110,60)}</>;break;
  case 'outside':scene=<>{boundary(50,22,80,76)}{ball(167,60)}</>;break;
  case 'near':scene=<>{box(73,56)}{ball(150,33)}</>;break;
  case 'far':scene=<>{box(15,51)}{ball(193,77)}</>;break;
  default:return null;
 }
 return <svg className="position-picture" viewBox="0 0 220 120" role="img" aria-label={description||'Spatial relationship: orange target and blue reference'} xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="218" height="118" rx="10" fill="#17232e" stroke="#354b60"/>{scene}</svg>
}
