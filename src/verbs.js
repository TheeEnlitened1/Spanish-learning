// Each entry: infinitive, English gloss, categories, optional irregular forms.
// Forms use yo, tú, él/ella/usted, nosotros, vosotros, ellos/ustedes, vos.
import {vocabulary,eligible} from './vocabulary.js';
export const tenses=['Present','Preterite','Imperfect','Future','Conditional'];
export const subjects=['yo','tú','él / ella / usted','nosotros/as','vosotros/as','ellos / ellas / ustedes','vos'];
export const endings={
Present:{ar:['o','as','a','amos','áis','an','ás'],er:['o','es','e','emos','éis','en','és'],ir:['o','es','e','imos','ís','en','ís']},
Preterite:{ar:['é','aste','ó','amos','asteis','aron','aste'],er:['í','iste','ió','imos','isteis','ieron','iste'],ir:['í','iste','ió','imos','isteis','ieron','iste']},
Imperfect:{ar:['aba','abas','aba','ábamos','abais','aban','abas'],er:['ía','ías','ía','íamos','íais','ían','ías'],ir:['ía','ías','ía','íamos','íais','ían','ías']},
Future:{all:['é','ás','á','emos','éis','án','ás']},
Conditional:{all:['ía','ías','ía','íamos','íais','ían','ías']}
};
const regular=[
['hablar','speak','everyday work travel'],['trabajar','work','work'],['estudiar','study','work everyday'],['viajar','travel','travel'],['reservar','reserve','travel'],['comprar','buy','travel everyday cooking'],['caminar','walk','travel everyday'],['visitar','visit','travel'],['tomar','take / drink','travel cooking everyday'],['buscar','look for','travel work everyday'],['llegar','arrive','travel'],['pagar','pay','travel everyday'],['cocinar','cook','cooking'],['preparar','prepare','cooking work'],['mezclar','mix','cooking'],['cortar','cut','cooking'],['lavar','wash','cooking everyday'],['ayudar','help','work everyday'],['llamar','call','work everyday'],['esperar','wait / hope','travel everyday'],['comer','eat','cooking everyday'],['beber','drink','cooking everyday'],['aprender','learn','work everyday'],['vender','sell','work'],['comprender','understand','work everyday'],['responder','respond','work everyday'],['correr','run','everyday'],['deber','owe / ought to','work everyday'],['vivir','live','everyday'],['escribir','write','work everyday'],['recibir','receive','work everyday'],['abrir','open','travel cooking everyday'],['subir','go up','travel'],['permitir','allow','work'],['compartir','share','work everyday'],['decidir','decide','work everyday'],['asistir','attend','work'],['partir','depart','travel cooking']
];
const forms=(s)=>s.split(' ');
const strong=(stem,j=false)=>forms(stem+'e '+stem+'iste '+stem+'o '+stem+'imos '+stem+'isteis '+stem+(j?'eron':'ieron')+' '+stem+'iste');
const irregular=[
['ser','be','everyday work travel',{Present:forms('soy eres es somos sois son sos'),Preterite:forms('fui fuiste fue fuimos fuisteis fueron fuiste'),Imperfect:forms('era eras era éramos erais eran eras')}],
['estar','be / be located','everyday work travel',{Present:forms('estoy estás está estamos estáis están estás'),Preterite:strong('estuv')}],
['ir','go','travel everyday',{Present:forms('voy vas va vamos vais van vas'),Preterite:forms('fui fuiste fue fuimos fuisteis fueron fuiste'),Imperfect:forms('iba ibas iba íbamos ibais iban ibas')}],
['tener','have','everyday work travel',{Present:forms('tengo tienes tiene tenemos tenéis tienen tenés'),Preterite:strong('tuv'),future:'tendr'}],
['hacer','do / make','cooking work everyday',{Present:forms('hago haces hace hacemos hacéis hacen hacés'),Preterite:forms('hice hiciste hizo hicimos hicisteis hicieron hiciste'),future:'har'}],
['venir','come','travel everyday',{Present:forms('vengo vienes viene venimos venís vienen venís'),Preterite:strong('vin'),future:'vendr'}],
['poder','can','everyday work travel',{Present:forms('puedo puedes puede podemos podéis pueden podés'),Preterite:strong('pud'),future:'podr'}],
['querer','want','everyday travel',{Present:forms('quiero quieres quiere queremos queréis quieren querés'),Preterite:strong('quis'),future:'querr'}],
['decir','say','work everyday',{Present:forms('digo dices dice decimos decís dicen decís'),Preterite:strong('dij',true),future:'dir'}],
['poner','put','cooking everyday work',{Present:forms('pongo pones pone ponemos ponéis ponen ponés'),Preterite:strong('pus'),future:'pondr'}],
['salir','leave','travel everyday',{Present:forms('salgo sales sale salimos salís salen salís'),future:'saldr'}],
['saber','know','work everyday',{Present:forms('sé sabes sabe sabemos sabéis saben sabés'),Preterite:strong('sup'),future:'sabr'}],
['ver','see','travel everyday',{Present:forms('veo ves ve vemos veis ven ves'),Preterite:forms('vi viste vio vimos visteis vieron viste'),Imperfect:forms('veía veías veía veíamos veíais veían veías')}],
['dar','give','work everyday',{Present:forms('doy das da damos dais dan das'),Preterite:forms('di diste dio dimos disteis dieron diste')}],
['traer','bring','cooking travel everyday',{Present:forms('traigo traes trae traemos traéis traen traés'),Preterite:strong('traj',true)}],
['dormir','sleep','travel everyday',{Present:forms('duermo duermes duerme dormimos dormís duermen dormís'),Preterite:forms('dormí dormiste durmió dormimos dormisteis durmieron dormiste')}],
['pedir','ask for / order','cooking travel everyday',{Present:forms('pido pides pide pedimos pedís piden pedís'),Preterite:forms('pedí pediste pidió pedimos pedisteis pidieron pediste')}],
['volver','return','travel everyday',{Present:forms('vuelvo vuelves vuelve volvemos volvéis vuelven volvés')}],
['encontrar','find','travel everyday',{Present:forms('encuentro encuentras encuentra encontramos encontráis encuentran encontrás')}],
['entender','understand','work everyday',{Present:forms('entiendo entiendes entiende entendemos entendéis entienden entendés')}],
['seguir','follow / continue','travel work everyday',{Present:forms('sigo sigues sigue seguimos seguís siguen seguís'),Preterite:forms('seguí seguiste siguió seguimos seguisteis siguieron seguiste')}],
['conocer','know / meet','travel work everyday',{Present:forms('conozco conoces conoce conocemos conocéis conocen conocés')}],
['conducir','drive','travel',{Present:forms('conduzco conduces conduce conducimos conducís conducen conducís'),Preterite:strong('conduj',true)}],
['haber','have (auxiliary)','everyday',{Present:forms('he has ha hemos habéis han has'),Preterite:strong('hub'),future:'habr'}]
];
const originalVerbs=[...regular.map(([word,gloss,categories])=>({word,gloss,categories:categories.split(' '),type:word.slice(-2)})),...irregular.map(([word,gloss,categories,overrides])=>({word,gloss,categories:categories.split(' '),type:'irregular',overrides}))];
const addedRegular=["pasar","quedar","llevar","mirar","tratar","acercar","gustar","existir","realizar","entrar","cambiar","usar","necesitar","explicar","bajar","ganar","ocurrir","intentar","utilizar","considerar","aceptar","rechazar","cumplir","crear","organizar","añadir","limpiar","apoyar","votar","negociar","invitar","practicar","descansar","cuidar","mejorar","alquilar","dejar","preguntar","escuchar","enseñar","terminar"];const addedIrregular=[{"word":"creer","overrides":{"Preterite":["creí","creíste","creyó","creímos","creísteis","creyeron","creíste"]}},{"word":"parecer","overrides":{"Present":["parezco","pareces","parece","parecemos","parecéis","parecen","parecés"]}},{"word":"pensar","overrides":{"Present":["pienso","piensas","piensa","pensamos","pensáis","piensan","pensás"]}},{"word":"sentir","overrides":{"Present":["siento","sientes","siente","sentimos","sentís","sienten","sentís"],"Preterite":["sentí","sentiste","sintió","sentimos","sentisteis","sintieron","sentiste"]}},{"word":"contar","overrides":{"Present":["cuento","cuentas","cuenta","contamos","contáis","cuentan","contás"]}},{"word":"empezar","overrides":{"Present":["empiezo","empiezas","empieza","empezamos","empezáis","empiezan","empezás"]}},{"word":"perder","overrides":{"Present":["pierdo","pierdes","pierde","perdemos","perdéis","pierden","perdés"]}},{"word":"leer","overrides":{"Preterite":["leí","leíste","leyó","leímos","leísteis","leyeron","leíste"]}},{"word":"recordar","overrides":{"Present":["recuerdo","recuerdas","recuerda","recordamos","recordáis","recuerdan","recordás"]}},{"word":"morir","overrides":{"Present":["muero","mueres","muere","morimos","morís","mueren","morís"],"Preterite":["morí","moriste","murió","morimos","moristeis","murieron","moriste"]}},{"word":"cerrar","overrides":{"Present":["cierro","cierras","cierra","cerramos","cerráis","cierran","cerrás"]}},{"word":"mostrar","overrides":{"Present":["muestro","muestras","muestra","mostramos","mostráis","muestran","mostrás"]}},{"word":"convertir","overrides":{"Present":["convierto","conviertes","convierte","convertimos","convertís","convierten","convertís"],"Preterite":["convertí","convertiste","convirtió","convertimos","convertisteis","convirtieron","convertiste"]}},{"word":"mantener","overrides":{"Present":["mantengo","mantienes","mantiene","mantenemos","mantenéis","mantienen","mantenés"],"Preterite":["mantuve","mantuviste","mantuvo","mantuvimos","mantuvisteis","mantuvieron","mantuviste"],"future":"mantendr"}},{"word":"producir","overrides":{"Present":["produzco","produces","produce","producimos","producís","producen","producís"],"Preterite":["produje","produjiste","produjo","produjimos","produjisteis","produjeron","produjiste"]}},{"word":"servir","overrides":{"Present":["sirvo","sirves","sirve","servimos","servís","sirven","servís"],"Preterite":["serví","serviste","sirvió","servimos","servisteis","sirvieron","serviste"]}},{"word":"elegir","overrides":{"Present":["elijo","eliges","elige","elegimos","elegís","eligen","elegís"],"Preterite":["elegí","elegiste","eligió","elegimos","elegisteis","eligieron","elegiste"]}},{"word":"preferir","overrides":{"Present":["prefiero","prefieres","prefiere","preferimos","preferís","prefieren","preferís"],"Preterite":["preferí","preferiste","prefirió","preferimos","preferisteis","prefirieron","preferiste"]}},{"word":"enviar","overrides":{"Present":["envío","envías","envía","enviamos","enviáis","envían","enviás"]}},{"word":"continuar","overrides":{"Present":["continúo","continúas","continúa","continuamos","continuáis","continúan","continuás"]}},{"word":"prohibir","overrides":{"Present":["prohíbo","prohíbes","prohíbe","prohibimos","prohibís","prohíben","prohibís"]}},{"word":"probar","overrides":{"Present":["pruebo","pruebas","prueba","probamos","probáis","prueban","probás"]}},{"word":"gobernar","overrides":{"Present":["gobierno","gobiernas","gobierna","gobernamos","gobernáis","gobiernan","gobernás"]}},{"word":"defender","overrides":{"Present":["defiendo","defiendes","defiende","defendemos","defendéis","defienden","defendés"]}},{"word":"exigir","overrides":{"Present":["exijo","exiges","exige","exigimos","exigís","exigen","exigís"]}},{"word":"agradecer","overrides":{"Present":["agradezco","agradeces","agradece","agradecemos","agradecéis","agradecen","agradecés"]}},{"word":"reír","overrides":{"Present":["río","ríes","ríe","reímos","reís","ríen","reís"],"Preterite":["reí","reíste","rio","reímos","reísteis","rieron","reíste"]}},{"word":"doler","overrides":{"Present":["duelo","dueles","duele","dolemos","doléis","duelen","dolés"]}}];
const byWord=new Map(vocabulary.map(w=>[w.word,w]));
export const verbs=[...originalVerbs,...addedRegular.map(word=>({word,type:word.slice(-2)})),...addedIrregular.map(v=>({...v,type:'irregular'}))].map(v=>{const w=byWord.get(v.word);return {...v,type:classifyVerb(v),gloss:w?.en||v.gloss,categories:[...new Set([...(v.categories||[]),...(w?.themes||[])])],priorityRank:w?.priorityRank??null}});
// For trainer filtering, any departure from the standard written paradigm
// counts as irregular, including predictable spelling changes (e.g. llegué).
// Classification is independent of the tense or subject currently selected.
export function classifyVerb(v){
 const kind=v.word.slice(-2).normalize('NFD').replace(/\u0301/g,'');
 const stem=v.word.slice(0,-2);
 for(const t of tenses)for(let s=0;s<subjects.length;s++){
  const expected=t==='Future'||t==='Conditional'?v.word+endings[t].all[s]:stem+endings[t][kind][s];
  if(conjugate(v,t,s)!==expected)return 'irregular';
 }
 return kind;
}
export function conjugate(v,t,s){
 const override=v.overrides?.[t]; if(override)return override[s];
 // Accented infinitives such as reír still use the regular -ir endings.
 const kind=v.word.slice(-2).normalize('NFD').replace(/\u0301/g,'');let stem=v.word.slice(0,-2);
 if(t==='Future'||t==='Conditional')return (v.overrides?.future||v.word)+endings[t].all[s];
 if(t==='Preterite'&&s===0&&kind==='ar')stem=stem.replace(/c$/,'qu').replace(/g$/,'gu').replace(/z$/,'c');
 return stem+endings[t][kind][s];
}
export const normalize=(x,accents)=>{const s=x.trim().toLowerCase().normalize('NFC');return accents?s:s.normalize('NFD').replace(/\u0301/g,'').normalize('NFC')};
export function pool(settings){return verbs.filter(v=>settings.types.includes(v.type)&&eligible(v,settings.range||'all')&&(settings.category==='all'||v.categories.includes(settings.category))).flatMap(v=>settings.tenses.flatMap(t=>subjects.flatMap((_,s)=>(s===4&&!settings.vosotros||s===6&&!settings.vos)?[]:[{v,t,s,answer:conjugate(v,t,s)}])))}
export function draw(deck,previous){if(!deck.length)return null;const choices=deck.length>1?deck.filter(q=>q!==previous):deck;return choices[Math.floor(Math.random()*choices.length)]}

/** Tense-specific classification; preserves the legacy global classification for other trainers. */
export function isIrregularInTense(v,t){
 const kind=v.word.slice(-2).normalize('NFD').replace(/\u0301/g,'');
 return subjects.some((_,s)=>conjugate(v,t,s)!==((t==='Future'||t==='Conditional')?v.word+endings[t].all[s]:v.word.slice(0,-2)+endings[t][kind][s]));
}
export function vocabularyLevel(v){
 return v.priorityRank==null||v.priorityRank>200?'advanced':v.priorityRank<=50?'beginner':'intermediate';
}
export function practicePool(settings){
 return verbs.filter(v=>settings.levels.includes(vocabularyLevel(v))).flatMap(v=>settings.tenses.filter(t=>settings.regularity==='both'||(settings.regularity==='irregular')===isIrregularInTense(v,t)).flatMap(t=>subjects.flatMap((_,s)=>(s===4&&!settings.vosotros||s===6&&!settings.vos)?[]:[{v,t,s,answer:conjugate(v,t,s)}])));
}
export function balancedDraw(deck,previous,random=Math.random){
 if(!deck.length)return null;
 const groups=new Map();
 for(const q of deck){
  const level=vocabularyLevel(q.v);
  if(!groups.has(level))groups.set(level,[]);
  groups.get(level).push(q);
 }
 const pick=a=>a[Math.floor(random()*a.length)];
 const group=pick([...groups.values()]);
 const choices=group.length>1?group.filter(q=>q!==previous):group;
 return pick(choices);
}
