/* Scrivi una funzione che accetti un array di nomi e restituisca nuovo un array con le iniziali di ogni parola dell'array fornito */

// Dichiara la funzione qui.
function firstNameLetter(nameList) {
  const arrayFirstLetter = [];
  for (let index = 0; index < nameList.length; index++) {
    const name = nameList[index];

    const firstletter = name[0];

    arrayFirstLetter.push(firstletter);
  }

  return arrayFirstLetter;
}

const names = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"];
const result = firstNameLetter(names);
console.log(result);

// index = 0
// nameList = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"]
// nameList.lenght = 6
// name = "Anna"
// firstLetter = A

// index = 1
// nameList = ["Anna", "Luca", "Marco", "Adele", "Giovanni", "Alessandra"]
// nameList.lenght = 6
// name = "Luca"
// firstLetter = L

function multiplyForTwo(number) {
  const molt = number * 2;
  //console.log(molt);
  return molt;
}

console.log(multiplyForTwo(4));
const r = multiplyForTwo(20);
console.log(r);

//divideForTen e risultato per 2

function divideForTen(number) {
  const result = number / 10;
  return result;
}

const division = divideForTen(50);
console.log(division);
const multiply = multiplyForTwo(division);
console.log(multiply);
