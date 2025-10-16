function greet() {
  console.log("Hej!");
}

function printSum() {
  const a = 3;
  const b = 8;
  const sum = a + b;
  console.log(sum);
}

// Säger till JavaScript att köra koden innanför 'greet' funktionen
greet();
greet();
greet();

printSum();

/*

Utan funktioner måste vi upprepa samma kod flera gånger
Det blir rörigt och mycket kod att skriva

const numbersArray1 = [1, 2, 3, 4];
const arraySum =
  numbersArray1[0] + numbersArray1[1] + numbersArray1[2] + numbersArray1[3];
console.log("arraySum: ", arraySum);

const numbersArray2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let arraySum2 = 0;
for (let i = 0; i < numbersArray2.length; i++) {
  const value = numbersArray2[i];
  arraySum2 += value;
}
console.log("arraySum2: ", arraySum2);

const numbersArray3 = [-4, -3, -6, -100, -34];
let arraySum3 = 0;
for (let i = 0; i < numbersArray3.length; i++) {
  const value = numbersArray3[i];
  arraySum3 += value;
}
console.log("arraySum3: ", arraySum3);

*/

const numbersArray1 = [1, 2, 3, 4];
const numbersArray2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const numbersArray3 = [-4, -3, -6, -100, -34];

// arrayOfNumbers kallas för 'parameter'
function calculateSumOfNumbers(arrayOfNumbers) {
  // Avsluta funktionen tidigt om det inte finns några nummer i arrayen
  if (arrayOfNumbers.length === 0) {
    return;
  }

  let arraySum = 0;
  for (let i = 0; i < arrayOfNumbers.length; i++) {
    const value = arrayOfNumbers[i];
    arraySum += value;
  }

  return arraySum;
  // console.log("calculateSum: ", arraySum);
}

// När vi anger värden TILL en parameter, kallas det 'argument' (arg, args)
const result1 = calculateSumOfNumbers(numbersArray3);
const result2 = calculateSumOfNumbers([5, 0.4, 0.2, 0.6]);
calculateSumOfNumbers(numbersArray1);
console.log(calculateSumOfNumbers(numbersArray2));
console.log(calculateSumOfNumbers([]));

console.log("Result 1:", result1);
//sendEmail(result2); På låtsas

// Funktioner och metoder är samma sak (bara olika namn)
