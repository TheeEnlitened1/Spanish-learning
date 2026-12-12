import React,{useState} from 'react';
import {tenses,subjects,endings} from './verbs.js';
import {pairs} from './verbSelection.js';

const tenseNotes={
 Present:['Habits, current states and general truths.','Trabajo todos los días. — I work every day.'],
 Preterite:['Completed past actions viewed as a whole.','Ayer trabajé. — I worked yesterday.'],
 Imperfect:['Past habits, ongoing background and descriptions.','Antes trabajaba aquí. — I used to work here.'],
 Future:['Future events or predictions.','Mañana trabajaré. — I will work tomorrow.'],
 Conditional:['Hypothetical actions, polite requests and future-in-the-past.','Trabajaría aquí si pudiera. — I would work here if I could.']
};
function ConjugationRules(){
 const [extra,E]=useState(false);
 return <><h2>Regular verb conjugation</h2><p>For the present, preterite and imperfect, remove -ar, -er or -ir and attach the corresponding ending. In the future and conditional, attach the ending to the whole infinitive.</p><label><input type="checkbox" checked={extra} onChange={e=>E(e.target.checked)}/> Include vosotros/as and vos</label>{tenses.map(t=><section key={t}><h3>{t}</h3><p>{tenseNotes[t][0]}</p><p lang="es">{tenseNotes[t][1]}</p><div className="scroll"><table><thead><tr><th>Subject</th><th>-AR</th><th>-ER</th><th>-IR</th></tr></thead><tbody>{subjects.map((s,i)=>!extra&&(i===4||i===6)?null:<tr key={s}><th>{s}</th>{['ar','er','ir'].map(k=><td key={k}>{(endings[t].all||endings[t][k])[i]}</td>)}</tr>)}</tbody></table></div><small>{t==='Future'||t==='Conditional'?'Add to the infinitive.':'Add to the stem.'}</small></section>)}<section><h3>Common irregular patterns</h3><p><b>Present:</b> stem changes (pensar → pienso, poder → puedo, pedir → pido) and irregular yo forms (tener → tengo, hacer → hago). Ser, estar and ir have distinctive forms.</p><p><b>Preterite:</b> irregular stems (tener → tuve, hacer → hice), identical forms of ser and ir (fui, fuiste, fue…), and spelling changes such as llegar → llegué.</p><p><b>Imperfect:</b> three standard irregular verbs: ser → era, ir → iba, ver → veía.</p><p><b>Future and conditional:</b> some verbs use a shortened or changed stem (tener → tendr-, hacer → har-, decir → dir-) with regular endings.</p></section></>
}
function GenderRules(){return <><h2>Noun gender and definite articles</h2><p>Learn nouns with their article. Most masculine nouns take el; most feminine nouns take la. The endings below are tendencies, not guarantees.</p><section><div className="scroll"><table><thead><tr><th>Usually feminine (la)</th><th>Usually masculine (el)</th></tr></thead><tbody><tr><td>-a: casa</td><td>-o: libro</td></tr><tr><td>-ción, -sión: estación, decisión</td><td>-aje: viaje</td></tr><tr><td>-dad, -tad: ciudad, libertad</td><td>-miento: movimiento</td></tr><tr><td>-tud: actitud</td><td>-or: color (exceptions exist)</td></tr><tr><td>-umbre: costumbre</td><td>Many Greek -ma nouns: problema, sistema</td></tr></tbody></table></div><p><b>Exceptions:</b> el día, el mapa, el idioma; la mano, la foto, la moto.</p><p>Endings -e and many consonants are not reliable clues. Feminine nouns beginning with a stressed a/ha sound can take el in the singular (el agua fría, el aula pequeña), but remain feminine.</p></section></>}
const examples=[
 ['Ana es médica.','Las llaves están en el cajón.'],
 ['Hay tres hoteles aquí.','Tengo dos hermanos.'],
 ['Sé nadar.','Conozco personalmente a Ana.'],
 ['Salgo de aquí y voy al banco.','Estoy aquí. ¿Vienes a verme?'],
 ['Llevo los libros a la oficina.','¿Me traes aquí los libros?'],
 ['Pido un café.','Pregunto dónde está el baño.'],
 ['Sin gafas no veo las letras.','Miro hacia arriba para ver el avión.'],
 ['No oigo nada por este oído.','Escucho tus consejos y los sigo.'],
 ['Estos zapatos me quedan bien.','Me quedo en casa.'],
 ['Encuentro las llaves.','El hotel se encuentra cerca del aeropuerto.']
];
function VerbRules(){return <><h2>Commonly confused verb pairs</h2><p>Choose according to meaning and construction, not merely the English translation. Some verbs overlap by region and context.</p>{pairs.map((p,i)=><section key={i}><h3>{p[0]} / {p[1]}</h3><p>{p[2]}</p><p lang="es">{examples[i][0]}</p><p lang="es">{examples[i][1]}</p></section>)}</>}
export default function ReferenceLibrary(){
 const [topic,T]=useState('');
 const items=[['conjugation','Conjugation rules','Regular endings, five tenses and irregular patterns'],['gender','Gender rules','Articles, noun endings and exceptions'],['verb-pairs','Verb pairs','Differences in meaning and usage']];
 return <><h1>Reference library</h1>{topic?<><button className="secondary" onClick={()=>T('')}>← All reference topics</button>{topic==='conjugation'?<ConjugationRules/>:topic==='gender'?<GenderRules/>:<VerbRules/>}</>:<><p>Review grammar and usage independently of the practice trainers.</p>{items.map(([id,title,desc])=><button className="module" key={id} onClick={()=>T(id)}><strong>{title}</strong><span>{desc} →</span></button>)}</>}</>
}
