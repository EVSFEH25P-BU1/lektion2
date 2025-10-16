const sum = (a, b) => {
  return a + b;
};

// Detta är en förkortning av det som står ovanför
// Detta funkar när man endast har en rad kod och vill returnerna något
const sum2 = (a, b) => a + b;

const result = sum(5, 2);
const result2 = sum2(5, 2);
console.log(result);
console.log(result2);
