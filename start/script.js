/*
REGOLE
- Le risposte vanno scritte in JavaScript sotto ogni commento.
- Puoi testare aprendo index.html nel browser e guardando la console (DevTools).
- In alternativa: nel terminale, `node script.js`.
- Cerca solo cose non viste a lezione. Tutto il necessario è già stato spiegato stamattina.
*/


/* ESERCIZIO 1 — Oggetto persona
   Crea un oggetto "persona" con: nome, cognome, eta, citta.
   Stampa: "Mario Rossi, 25 anni, vive a Roma."
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const persona = {
   nome: `Mario`,
   cognome: `Palladino`,
   eta: 25,
   citta: `roma`,
}
console.log(
   `la persona ${persona.nome}, ${persona.cognome}, ${persona.eta}, ${persona.citta},`);
console.table(persona);


/* ESERCIZIO 2 — Aggiungi e rimuovi
   Sull'oggetto "persona": aggiungi "email", poi rimuovi "eta".
   Stampa l'oggetto risultante.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

delete persona.eta;

console.log(persona);

persona.email = `giuliocesare@gmail.com`;

console.log(persona);


/* ESERCIZIO 3 — Oggetto annidato
   Oggetto "utente" con una proprietà "indirizzo" (oggetto con via, citta, cap).
   Stampa solo il CAP con dot notation.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const utente = {
   via: `forza roma`,
   citta: `roma`,
   cap: `10100`,
}

console.log(utente.cap)

/* ESERCIZIO 4 — Bracket dinamica
   Sull'oggetto "persona", variabile chiave = "nome".
   Stampa il valore con bracket notation usando la variabile chiave.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let chiave = 'nome';
console.log(persona[chiave]);


/* ESERCIZIO 5 — Numero più grande
   Tre numeri a, b, c.
   Con if/else if, stampa il più grande. Se pareggio al massimo, stampa "Pareggio".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let a = 30
let b = 20
let c = 30

if (a > b && a > c) {
   console.log(`${a} è il più grande`)
} else if (b > a && b > c) {
   console.log(`${b} è il più grande`)
} else if (c > a && c > b) {
   console.log(`${c} è il più grande`)
} else {
   console.log(`pareggio`)
}



/* ESERCIZIO 6 — E-commerce: spedizione
   Variabile "totale".
   Se totale >= 50 spedizione gratuita, altrimenti 9.90.
   Stampa: "Totale carrello: 35€ — Spedizione: 9.90€ — Totale finale: 44.90€"
   Risolvi una volta con if/else.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

let monitor = 21;
let controller = 12;
let mouse = 13;
let totale = monitor + controller + mouse;
let spedizione = 9.90;

if (totale < 50) {
   console.log(`paga spedizione ${totale + spedizione}`);
} else {
   console.log(`Non paghi spedizone ${totale}`);
}


/* ESERCIZIO 7 — typeof check
   Crea un array con 3 valori diversi (es. [42, "ciao", true]).
   Con un for + if, per ogni elemento stampa "x è un numero" o "x non è un numero".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const mixedArray = [42, `ciao`, true]

for (let i = 0; i < mixedArray.length; i++) {
   if (typeof mixedArray[i] === `number`) {
      console.log(`${mixedArray[i]} è un numero`)
   } else {
      console.log(`${mixedArray[i]} non è un numero`)
   }
}



/* ESERCIZIO 8 — Array dei numeri
   Array vuoto. Aggiungi 1..5 con push. Aggiungi 0 all'inizio con unshift.
   Stampa array e length.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const numeri = [];



for (let i = 1; i <= 5; i++) {
   numeri.push(i);
}
numeri.unshift(0);
console.log(numeri);

/* ESERCIZIO 9 — Carrello con splice
   Array ["Penna", "Quaderno", "Zaino", "Astuccio"].
   Con splice: rimuovi "Quaderno", poi inserisci "Diario" al suo posto.
   Stampa dopo ogni operazione.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

const carrello = ['Penna', 'Quaderno', 'Zaino', 'Astuccio'];
console.log(carrello);
carrello.splice(1, 1, 'Diario');
console.log(carrello);


/* ESERCIZIO 10 — Cerca un articolo
   Array prodotti = ["Penna", "Quaderno", "Zaino"].
   cercato = "Zaino".
   Con includes: stampa "Zaino è in carrello: true".
   Con indexOf: stampa la posizione, o "Non in carrello".
*/

/* SCRIVI QUI LA TUA RISPOSTA */

/* SCRIVI QUI LA TUA RISPOSTA */

const prodotti = ['Penna', 'Quaderno', 'Zaino'];
let cercato = 'Astuccio';

if (prodotti.includes(cercato)) {
   console.log(`${cercato} è in carrello: ${prodotti.includes(cercato)}`);
   console.log(`${cercato} è in posizione ${prodotti.indexOf(cercato)}`);
} else {
   console.log(`${cercato} non in carrello`);
}

/* ESERCIZIO 11 — Lista utenti
   Array utenti di 3 oggetti { nome, eta }.
   Con un for, stampa ogni utente: "Mario (25 anni)".
   Aggiungi console.table(utenti) alla fine.
*/

/* SCRIVI QUI LA TUA RISPOSTA */

/* SCRIVI QUI LA TUA RISPOSTA */
const utenti = [
   {
      nome: 'Mario',
      eta: 25
   },
   {
      nome: 'Anna',
      eta: 23
   },
   {
      nome: 'Maria',
      eta: 30
   },
]

for (let i = 0; i < utenti.length; i++) {
   console.log(`${utenti[i].nome} (${utenti[i].eta} anni)`);
}

console.table(utenti);

/* ESERCIZIO 12 — Inventario disponibili
   Array prodotti di 4 oggetti { nome, prezzo, disponibile }.
   Con for, per ogni prodotto:
   - disponibile && prezzo < 10 → "OFFERTA: nome (prezzo€)"
   - disponibile && prezzo >= 10 → "nome — prezzo€"
   - !disponibile → "nome — esaurito"
*/

/* SCRIVI QUI LA TUA RISPOSTA */
const products = [
   {
      nome: 'stampante',
      prezzo: 60,
      disponibile: false,
   },
   {
      nome: 'mouse',
      prezzo: 40,
      disponibile: false,
   },
   {
      nome: 'stampante',
      prezzo: 100,
      disponibile: false,
   },
   {
      nome: 'monitor',
      prezzo: 120,
      disponibile: true,
   },
]
for (let i = 0; i < products.length; i++) {
   if (products[i].disponibile && products[i].prezzo < 50) {
      console.log(`OFFERTA: ${products[i].nome} - ${products[i].prezzo}€`);
   } else if (products[i].disponibile && products[i].prezzo >= 50) {
      console.log(`${products[i].nome} - ${products[i].prezzo}€`);
   } else if (!products[i].disponibile) {
      console.log(`${products[i].nome} esaurito`);
   }
}

/* --EXTRA-- ESERCIZIO 13 — Reverse manuale
   Array [1, 2, 3, 4, 5].
   Nuovo array "inverso", riempilo con un for (dall'ultimo al primo) usando push.
   Stampa "inverso".
   Vincolo: niente metodo .reverse() di JavaScript.
*/

/* SCRIVI QUI LA TUA RISPOSTA */


const myNumbers2 = [1, 2, 3, 4, 5];
const inverso = [];

for (let i = myNumbers2.length; i >= 1; i--) {
   inverso.push(myNumbers2[i - 1]);
}

console.log(inverso);