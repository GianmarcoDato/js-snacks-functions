/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito (es. "Ciao [nome]") */

// Dichiara la funzione qui.
function myName(name) {
  return `Ciao ${name}`;
}

// Invoca la funzione qui e stampa il risultato in console

const userName = "Mario";
const messaggioSaluto = myName(userName);
console.log(messaggioSaluto);

//Risultato atteso se si passa 'Mario': // ciao Mario
