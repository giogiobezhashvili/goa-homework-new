// 1

// String
console.log("Hello");
console.log("JavaScript");

// Number
console.log(10);
console.log(3.14);

// Boolean
console.log(true);
console.log(false);



// 2

console.log(5 + 3);
console.log(7 + 4);
console.log(2 + 3);

console.log(6 - 2);
console.log(10- 3);
console.log(9 - 2);

console.log(5 * 2);
console.log(8 * 4);
console.log(7 * 9);

console.log(20 / 4);
console.log(15 / 3);
console.log(100 / 10);

console.log(10 % 3);
console.log(15 % 4);
console.log(20 % 6);

// 3

console.log(5 < 10);
console.log(3 < 2);
console.log(7 < 8);

console.log(10 > 5);
console.log(4 > 9);
console.log(12 > 11);

console.log(5 <= 5);
console.log(4 <= 7);
console.log(9 <= 2);

console.log(10 >= 10);
console.log(8 >= 3);
console.log(1 >= 5);

console.log(5 == "5");
console.log(10 == 10);
console.log(true == 1);


console.log(5 !== "5");
console.log(10 !== 10);
console.log(true !== false);

// 4

// ორი ტოლობა არ აქცევს ყურადღებას მონაცემთა ტიპს და არ ამოწმებს მკაცრად
//  ხოლო სამი ტოლობა აქცევს ყურადღებას მონაცემთა ტიპს და მკაცრად ამოწმებს მას

// 5

// let-ში შესაძლებალელია შეცვალო მნიშვნელობა ხოლო const-ში არა

// 6

// increment-ი ზრდის ცვლადის მნიშვნელობას ერთით
// Decrement-ი ამცირებს ცვლადის მნიშვნელობას ერთით


// 7
// Truthy არის ისეთი მნიშვნელობები, რომლებიც if-ში true-დ ითვლება.
// მაგალითები:
// "Hello"
// 1
// true

// Falsy არის ისეთი მნიშვნელობები, რომლებიც false-დ ითვლება.
// მაგალითები:
// false
// 0
// null
// undefined
// NaN


// 8

const weekDay = "Saturday";
console.log(weekDay);


// 9)
console.log(Math.PI);

// 10
let random1 = Math.floor(Math.random() * 10) + 1;
let random2 = Math.floor(Math.random() * 30) + 1;

console.log(random1 / random2);

// 11

let age = 20;
age >= 18 ? console.log("Adult") : console.log("Minor");


// 12

let name = "giorgi";

switch (name) {
  case "davit":
    console.log("გამარჯობა დავით!");
    break;

  case "nikolozi":
    console.log("გამარჯობა ნიკოლოზ!");
    break;

  case "vazha":
    console.log("გამარჯობა ვაჟა!");
    break;

  default:
    console.log("გამარჯობა სტუმარო!");
}


