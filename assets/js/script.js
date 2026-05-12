//oggetto

const persona = {
    nome: "mario",
    cognome: " rossi",
    eta: 25,
    attivo: true,
    numCorsi: 2,


};

console.log(typeof persona);
console.table(persona);
console.log(`la persona ha ${persona.eta}`);


// DOT notation

persona.attivo = false;  //i valori delle proprietà degli oggetti possono cambiare senza che la costante oggetti cambi natura
console.table(persona);

persona.citta = `milano`;

console.table(persona);

delete persona.attivo;

console.table(persona);

//Bracket notation
console.log(persona[`numCorsi`]);

//propieta di un oggetto che è un oggetto 

const studente = {
    nome: `Aldo`,
    cognome: `Bianchi`,
    eta: 26,
    indirizzo: {
        via: `roma`,
        civico: 20,
        cap: 10100,
        citta: `torino`,
    },
    numCorsi: 3,
    attvi: true,
}

console.log(
    `lo studente ${studente.nome} ${studente.cognome} abita a ${studente.indirizzo.citta}`,);
console.table(studente);


//Arrey
const colors = [`rosso`, `verde`, `giallo`, `verde`]
const number = [8, 3, 5, 6, 1]
const names = [`mario`, `aldo`, `giovanna`, `maria`]
const mixedArrey = [
    `nicola`,
    25,
    { via: `roma`, civico: 25, citta: `napoli` },
    true,
];

console.table(colors);
console.table(number);
console.table(names);
console.table(mixedArrey);

//come legge gli Arrey

console.log(colors[1]);  //prende colore 1
console.log(mixedArrey[2].citta);

//proprietà length

console.log(colors.length);
console.log(names[name.length - 1]);

//toglere elementi dentro arrey
colors.length = 2;


names[1] = `pippo`;
console.log(names);

// possizione vuota, dentro l'arrey si creano posizioni vuote
names[8] = `Dario`;


//push aggiunge infondo, pop rimuove dal fondo

colors.push(`marrone`);


let deletedColor = colors.pop();
console.log(deletedColor);



//shift aggiunge all'inizio unshift toglie all'inizio


console.log(`La posizione del numero 6 è ${number.indexOf(6)}`);
number.unshift(25);
console.log(number);
console.log(`La posizione del numero 6 è ${number.indexOf(6)}`);

let deletedNumber = number.shift();
console.log(deletedNumber);
console.log(number);
console.log(`La posizione del numero 6 è ${number.indexOf(6)}`);



names.length = 4;

//SPLICE
//eliminazione degli elementi con indice 1 e 2 dall arrey names
name.slice(1, 2);
console.log(names);

//inserimento di due elemti in posizione specifica
names.splice(1, 0, `francesco`, `nicola`);
console.log(names)

//nuovo arrey con splice
names.push(`vale`, `alberto`, `lory`, `ange`);

const deletedNames = names.splice(3, 3);
console.log(`nomi cancellati: ${deletedNames}`);
console.log(`nuovo array names: ${names}`);


console.log(names.indexOf(`mario`));


//iterazione lsita dinamica
for (let i = 0; i < names.length; i++) {   //prende i nomi uno alla volta dal valore 0
    console.log(names[i]);
}

//Array di oggetti 
//Pattern

const carrello = [
    {
        articleName: `mouse`,
        category: 'accessories',
        price: 30,
        available: false,
    },
    {
        articleName: `monitor`,
        category: 'hardware',
        price: 120,
        available: false,
    },
    {
        articleName: `keyboards`,
        category: 'accessories',
        price: 20,
        available: false,
    }
]

console.log(`Carrello:`);
for (let i = 0; i < carrello.length; i++) {
    console.log(`articolo: ${carrello[i].articleName}`);
    console.log(`Categoria: ${carrello[i].category}`);
    console.log(`prezzo: ${carrello[i].price}`);
    console.log(`disponibile: ${carrello[i].available}`);
    console.log(`-`);
}


carrello.splice(1, 1);
console.log(`**********************************`);
console.log(`Carrello:`);
for (let i = 0; i < carrello.length; i++) {
    console.log(`articolo: ${carrello[i].articleName}`);
    console.log(`Categoria: ${carrello[i].category}`);
    console.log(`prezzo: ${carrello[i].price}`);
    console.log(`disponibile: ${carrello[i].available}`);
    console.log(`-`);
}


// if/else  if/else

let eta = 20;
if (eta >= 18) {
    console.log(`sei maggiorenne`);
}


let voto = 25;
if (voto >= 18) {
    console.log(`promosso`);
} else {
    console.log(`bocciato`);
}

let availability = 25;
if (availability >= 20) {
    console.log(`Disponibile`);
} else if (avaiblability >= 1 && availability < 20) {
    console.log(`neccesita fornitura`);

} else {
    availability = 0;
    console.log(`non disponibile`);
}




// Carrello condizionato
console.log('***************************************');
console.log('Carrello:');
for (let i = 0; i < carrello.length; i++) {
    if (carrello[i].available === true) {
        console.log(`Articolo: ${carrello[i].articleName}`);
        console.log(`Categoria: ${carrello[i].category}`);
        console.log(`Prezzo: ${carrello[i].price}`);
        console.log('-');
    } else {
        console.log(`Articolo ${carrello[i].articleName} non disponibile`);
        console.log('-');
    }
}


//errore di assegnazione
let myValue = 5;
if (myValue = 10) {    //ATTENZIONE IL SIMBOLO È DI CONFRONTO
    console.log(`il mio valore è 10`);
} else {
    console.log(`il mio valore è ${myValue}`);
}


//Operatore ternario

let frequency = true;
const active = (frequency === true) ? 'Frequentante' : 'Non frequentante';

console.log(active);

//Opertatori logici 

let personAge =17;
let personCan =true;

if (personAge < 18 || !personCan) {
    console.log(`non puo guaidare`);
} else {
    console.log(`puo guidare`);
}

let abbonato = true;
if (personAge >=18 && abbonato) {
    console.log(`puo entrare`)
} else {
    console.log(`non puo entrare`);
}


// Cosa vale come true o false

// 6 valori che valgono come false
// false, 0, "", null, undefined, NaN

// Tutto il resto vale come true
// Anche "0" (stringa non vuota), [] e {} vuoti.

// Pattern comuni
// if (utenti.length) controlla se non zero.
// if (utente.nome) se non vuoto/undefined.

const nome = "";

if (nome) {
    console.log("Nome presente:", nome);
} else {
    console.log("Nome vuoto");
}

// "Nome vuoto"





// Tre trappole frequenti

// Chiave inesistente
// Leggere una proprietà non presente ritorna `undefined`.
// Chiamare un metodo su undefined è un `TypeError`.

const obj = { nome: "Mario" };
console.log(obj.cognome.toUpperCase());
// TypeError


// Indice fuori range
// `arr[10]` su un array più corto ritorna `undefined`,
// senza errore.

const arr = [1, 2, 3];
console.log(arr[10]); // undefined


// Assegnazione invece di confronto
// `if (x = 10)` assegna invece di confrontare.
// Usa sempre `===`.

let x = 5;

if (x = 10) {
    /* sempre vero! */
}




















