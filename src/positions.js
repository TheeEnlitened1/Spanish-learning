const rows=[
  [
    "encima de",
    "on top of",
    "En contacto con la parte superior de algo.",
    "top",
    "A ball rests on top of a box."
  ],
  [
    "debajo de",
    "under",
    "En una posición inferior a otra cosa.",
    "under",
    "A ball is vertically below a raised box."
  ],
  [
    "delante de",
    "in front of",
    "En el espacio hacia el que mira otra cosa.",
    "front",
    "A ball stands in front of a right-facing vehicle."
  ],
  [
    "detrás de",
    "behind",
    "En el espacio posterior de otra cosa.",
    "behind",
    "A ball stands behind a right-facing vehicle."
  ],
  [
    "al lado de",
    "next to",
    "Inmediatamente junto a uno de los lados de algo.",
    "beside",
    "A ball sits immediately beside a box."
  ],
  [
    "entre",
    "between",
    "En el espacio que separa dos cosas.",
    "between",
    "A ball is centered between two boxes."
  ],
  [
    "dentro de",
    "inside",
    "En el interior de un espacio delimitado.",
    "inside",
    "A ball is enclosed within a square outline."
  ],
  [
    "fuera de",
    "outside",
    "En el exterior de un espacio delimitado.",
    "outside",
    "A ball lies outside a square boundary."
  ],
  [
    "cerca de",
    "near",
    "A poca distancia de algo, sin necesidad de estar junto a ello.",
    "near",
    "A ball is a short distance diagonally away from a box."
  ],
  [
    "lejos de",
    "far from",
    "A gran distancia de algo.",
    "far",
    "A ball and a box are separated by a large distance."
  ]
];
export const positionWords=rows.map(([word,en,es,image,description])=>({word,en,es,image,description,type:'preposition',priorityRank:null,themes:['position']}));
export function studyTarget(available,visual){return visual?Math.min(10,available):10}
export function positionCandidates(words){return words.filter(w=>w.type==='preposition'&&w.image)}
