// Simple complements valid with an explicit personal subject.
const complements = {
hablar:'con un amigo',trabajar:'en casa',estudiar:'español',viajar:'a México',reservar:'una mesa',comprar:'pan',caminar:'por el parque',visitar:'el museo',tomar:'un café',buscar:'las llaves',llegar:'a casa',pagar:'la cuenta',cocinar:'la cena',preparar:'la comida',mezclar:'los ingredientes',cortar:'el pan',lavar:'los platos',ayudar:'a un amigo',llamar:'a un amigo',esperar:'el autobús',comer:'arroz',beber:'agua',aprender:'español',vender:'fruta',comprender:'la pregunta',responder:'a la pregunta',correr:'por el parque',deber:'pagar la cuenta',vivir:'en la ciudad',escribir:'una carta',recibir:'un mensaje',abrir:'la puerta',subir:'las escaleras',permitir:'la entrada',compartir:'la comida',decidir:'salir',asistir:'a la reunión',partir:'el pan',
ser:'de México',estar:'en casa',ir:'al mercado',tener:'tiempo',hacer:'la cena',venir:'a casa',poder:'ayudar',querer:'un café',decir:'la verdad',poner:'el libro en la mesa',salir:'de casa',saber:'la respuesta',ver:'una película',dar:'una respuesta',traer:'la comida',dormir:'en casa',pedir:'un café',volver:'a casa',encontrar:'las llaves',entender:'la pregunta',seguir:'el camino',conocer:'la ciudad',conducir:'un coche',
pasar:'por el parque',quedar:'con un amigo',llevar:'una mochila',mirar:'el mapa',tratar:'de ayudar',acercar:'la silla a la mesa',gustar:'a los demás',existir:'en este mundo',realizar:'una tarea',entrar:'en la tienda',cambiar:'de ropa',usar:'el teléfono',necesitar:'agua',explicar:'el problema',bajar:'las escaleras',ganar:'dinero',intentar:'ayudar',utilizar:'el teléfono',considerar:'la propuesta',aceptar:'la invitación',rechazar:'la oferta',cumplir:'una promesa',crear:'un plan',organizar:'una reunión',añadir:'sal',limpiar:'la mesa',apoyar:'el proyecto',votar:'en las elecciones',negociar:'un acuerdo',invitar:'a un amigo',practicar:'español',descansar:'en casa',cuidar:'a un perro',mejorar:'el resultado',alquilar:'un coche',dejar:'el libro en casa',preguntar:'por el precio',escuchar:'música',enseñar:'español',terminar:'el trabajo',
creer:'en la gente',parecer:'de aquí',pensar:'en el viaje',sentir:'frío',contar:'una historia',empezar:'el trabajo',perder:'las llaves',leer:'un libro',recordar:'el viaje',morir:'en el hospital',cerrar:'la puerta',mostrar:'el mapa',convertir:'el agua en hielo',mantener:'el orden',producir:'alimentos',servir:'la cena',elegir:'un libro',preferir:'el café',enviar:'un mensaje',continuar:'el trabajo',prohibir:'la entrada',probar:'la sopa',gobernar:'el país',defender:'la idea',exigir:'una respuesta',agradecer:'la ayuda',reír:'mucho'
};
const pronouns=['Yo','Tú','Ella','Nosotros','Vosotros','Ellos','Vos'];
export function supportsSentence(q) {
  return Object.hasOwn(complements,q.v.word);
}
export function sentenceFor(q) {
  if (!supportsSentence(q)) throw new Error('Missing personal sentence for '+q.v.word);
  const ending=q.t==='Conditional'?', si fuera posible.':'.';
  return pronouns[q.s]+' _____ '+complements[q.v.word]+ending;
}
