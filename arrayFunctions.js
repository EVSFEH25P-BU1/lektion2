// Map
const arrayNumbers = [1, 2, 3, 4];
const doubled = arrayNumbers.map((element) => element * 2);

const countries = ["Sweden", "Finland", "Norway", "Denmark"];
const countryNameLengths = countries.map((country) => country.length);
const countryFirstLetters = countries.map((country) => country[0]);

console.log(arrayNumbers);
console.log(doubled);

console.log(countryNameLengths);
console.log(countryFirstLetters);

// Filter
const orders = [
  {
    id: "1",
    status: "PENDING",
    product: "Glass",
  },
  {
    id: "2",
    status: "COMPLETED",
    product: "Godis",
  },
  {
    id: "3",
    status: "COMPLETED",
    product: "Gurka",
  },
];

const pendingOrders = orders.filter((order) => order.status === "PENDING");
console.log(pendingOrders);

const ages = [56, 43, 89, 12, 23, 32];
const permittedAges = ages.filter((age) => age > 50);
console.log(permittedAges);

// Sort
ages.sort();

console.log(ages);
