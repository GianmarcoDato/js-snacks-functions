/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = "javascript";

// Dichiara la funzione qui.
function countVowels(word) {
  const vocali = "aai";
  let contatore = 0;
  for (let i = 0; i < word.length; i++) {
    if (vocali.includes(word[i])) {
      contatore++;
    }
  }
  return contatore;
}
console.log(countVowels("javaScript"));
console.log();

// Invoca la funzione qui e stampa il risultato in console

//Risultato atteso se si passa 'javascript': 3 (a, a, i)
