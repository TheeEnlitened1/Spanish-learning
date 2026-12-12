import React from 'react';
const ink='#d1e5f8',blue='#527caa',orange='#ffad50';
export default function VerbPicture({image,description}:{image:string,description?:string}){
 const line=(d:string,color=ink,width=4)=><path d={d} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" fill="none"/>;
 const head=(x:number,y:number)=><circle cx={x} cy={y} r="12" fill={orange} stroke="#ffe0b4" strokeWidth="1.5"/>;
 const box=(x:number,y:number,w:number,h:number)=><rect x={x} y={y} width={w} height={h} rx="3" fill={blue} stroke={ink} strokeWidth="1.5"/>;
 const arrow=(x:number,y:number,dir:number)=><g transform={`translate(${x} ${y}) rotate(${dir})`}>{line('M-18 0 H18 M10 -8 L18 0 L10 8',orange,3)}</g>;
 const person=(x:number,y:number)=><g transform={`translate(${x} ${y})`}>{head(0,0)}{line('M0 13 V43 M0 20 L-15 35 M0 20 L15 35 M0 43 L-13 65 M0 43 L13 65',ink,5)}</g>;
 const floor=line('M15 107 H205','#536779',2);
 const table=<>{box(100,78,91,7)}{line('M108 85 V108 M183 85 V108')}</>;
 const door=<>{box(117,18,65,87)}<rect x="124" y="24" width="51" height="80" fill="#101a23"/>{line('M124 105 V24 H175 V105',ink,3)}</>;
 let scene:React.ReactNode;
 switch(image){
 case 'verb-eat':scene=<>{head(76,32)}{line('M76 45 V91 M76 53 L99 66 L94 38',ink,5)}{line('M94 38 L84 35',orange,3)}<ellipse cx="82" cy="35" rx="5" ry="3" fill={orange}/>{table}<path d="M119 67 Q135 91 151 67Z" fill={blue} stroke={ink}/><ellipse cx="135" cy="67" rx="16" ry="4" fill="#f3cc85"/></>;break;
 case 'verb-drink':scene=<>{head(93,37)}{line('M93 50 V99 M93 57 L122 70 L116 38',ink,5)}<g transform="translate(112 35) rotate(-35)"><path d="M-9 -12 H9 L6 10 H-6 Z" fill={blue} stroke={ink} strokeWidth="2"/>{line('M-6 -4 H6','#6ed7ef',3)}</g></>;break;
 case 'verb-sleep':scene=<>{box(23,71,174,23)}{line('M23 47 V104 M197 87 V104',ink,4)}{box(29,59,44,13)}{head(61,59)}{line('M55 59 H58 M64 59 H67','#17232e',2)}<path d="M75 57 Q106 43 142 57 L183 72 V91 H75Z" fill={blue} stroke={ink}/>{line('M87 22 H100 L87 33 H100 M108 9 H124 L108 23 H124',orange,2)}</>;break;
 case 'verb-walk':scene=<>{floor}{head(106,23)}{line('M106 36 L111 66 M108 44 L86 61 M108 44 L129 58 M111 66 L88 102 H77 M111 66 L136 100 H146',ink,6)}</>;break;
 case 'verb-run':scene=<>{floor}{head(129,23)}{line('M120 36 L103 62 M114 43 L140 51 L151 38 M114 43 L88 39 L78 54 M103 62 L135 70 L153 87 M103 62 L79 85 L57 78',ink,6)}{line('M32 35 H67 M22 49 H56 M37 64 H61',orange,3)}</>;break;
 case 'verb-read':scene=<>{head(108,25)}{line('M108 38 V79 M108 46 L77 72 M108 46 L142 72',ink,5)}<path d="M65 52 Q88 44 110 58 Q132 44 155 52 V88 Q132 80 110 94 Q88 80 65 88Z" fill={blue} stroke={ink} strokeWidth="2"/>{line('M110 58 V94 M74 62 Q91 58 101 65 M74 72 Q91 68 101 75 M119 65 Q132 58 146 62 M119 75 Q132 68 146 72',ink,1.5)}</>;break;
 case 'verb-write':scene=<>{box(54,22,107,80)}<rect x="62" y="28" width="91" height="68" fill="#e8eef5"/>{line('M74 43 H142 M74 56 H142 M74 69 H114 M74 82 H142','#62778b',2)}<path d="M115 70 L164 21 L174 31 L125 80 L110 85Z" fill={orange} stroke="#ffe0b4" strokeWidth="2"/><path d="M110 85 L115 70 L125 80Z" fill="#d1e5f8"/><path d="M161 34 Q187 34 193 54 L173 67 L153 51Z" fill="#ffca91" stroke={ink}/></>;break;
 case 'verb-open':case 'verb-close':scene=<>{door}<path d="M124 24 L83 40 V105 L124 105Z" fill={blue} stroke={ink} strokeWidth="2"/><circle cx="91" cy="70" r="3" fill={orange}/>{arrow(83,17,image==='verb-open'?180:0)}{line('M124 24 H175 V105','#9cb3ca',1)}</>;break;
 case 'verb-enter':case 'verb-leave':scene=<>{door}<path d="M179 24 H204 V105 H179" fill="#344c61"/>{person(image==='verb-enter'?76:149,34)}{arrow(102,12,image==='verb-enter'?0:180)}{line('M18 107 H205','#536779',2)}</>;break;
 case 'verb-sit':case 'verb-getup':scene=<>{box(130,44,10,42)}{box(92,79,48,9)}{line('M99 88 V108 M135 88 V108')}{head(105,30)}{line('M105 43 V73 L132 80 M105 51 L130 67 M132 80 V103 H145',ink,5)}{arrow(66,61,image==='verb-sit'?90:-90)}</>;break;
 case 'verb-cook':scene=<>{head(62,31)}{line('M62 44 V98 M62 52 L104 65 L132 43',ink,5)}{box(104,80,86,24)}<path d="M112 57 H170 V79 H112Z" fill={blue} stroke={ink} strokeWidth="2"/>{line('M104 62 H112 M170 62 H180 M133 43 L144 72',orange,3)}{line('M126 48 Q119 40 126 32 M145 48 Q138 40 145 32 M162 48 Q155 40 162 32','#e8eef5',2)}</>;break;
 case 'verb-swim':scene=<><path d="M12 78 Q25 68 38 78 T64 78 T90 78 T116 78 T142 78 T168 78 T194 78 T220 78 V117 H12Z" fill="#326c93"/>{head(149,61)}{line('M136 70 L91 73 L66 85 L42 75 M111 72 L128 36 L154 29 M131 73 L171 81 L191 72',ink,6)}{line('M17 97 Q30 89 43 97 T69 97 T95 97 T121 97 T147 97 T173 97 T199 97','#81d7ef',2)}</>;break;
 default:return null;
 }
 return <svg className="position-picture verb-picture" viewBox="0 0 220 120" role="img" aria-label={description||'Illustrated action'} xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="218" height="118" rx="10" fill="#17232e" stroke="#354b60"/>{scene}</svg>
}
