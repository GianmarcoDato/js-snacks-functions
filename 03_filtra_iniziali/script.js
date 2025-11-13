/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

// Dichiara la funzione qui.
/**
 *
 *
 * @param {string[]} words - The array of words to filter.
 * @param {string} letter - The starting letter to match (case-insensitive).
 * @returns {string[]} An array containing only the matching words.
 */
function filterWordsByStartingLetter(words, letter) {
  const startingChar = letter.charAt(0);
  const filteredArray = words.filter((word) => {
    return word.charAt(0).toLowerCase() === startingChar.toLowerCase();
  });

  return filteredArray;
}

const targetLetter = "A";
const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];
const result = filterWordsByStartingLetter(names, targetLetter);

console.log(`Original list: ${names}`);
console.log(`Words starting with '${targetLetter}': ${result}`);

// Invoca la funzione qui e stampa il risultato in console

//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]
