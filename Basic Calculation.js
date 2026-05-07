// addition
let a = 10, b = 5;
console.log("Addition:", a + b);

// subtraction
let c = 10, d = 5;
console.log("Subtraction:", c - d);

// multiplication
let e = 10, f = 5;
console.log("Multiplication:", e * f);

// division
let g = 10, h = 5;
console.log("Division:", g / h);

// remainder
let i = 10, j = 3;
console.log("Remainder:", i % j);

// square
let num = 4;
console.log("Square:", num * num);

// cube of a number
let num1 = 3;
console.log("Cube:", num1 * num1 * num1);

// swap two mumbers
let k = 5, l = 10;
[k, l] = [l, k];
console.log("a:", k, "b:", l);

// average of 3 numbers
let m = 10, n = 20, o = 30;
let avg = (m + n + o) / 3;
console.log("Average:", avg);

// simple interest
let p = 1000, q = 5, r = 2;
let si = (p * q * r) / 100;
console.log("Simple Interest:", si);

// compound interest
let s = 1000, t = 5, u = 2;
let ci = s * Math.pow((1 + t/100), u) - s;
console.log("Compound Interest:", ci);

// Celsius to Fahrenheit
let v = 25;
let w = (v * 9/5) + 32;
console.log("Fahrenheit:", w);

// Fahrenheit to Celsius
let x = 77;
let y = (x - 32) * 5/9;
console.log("Celsius:", y);

// Area of Rectangle
let length = 10, width = 5;
console.log("Area:", length * width);

// Area of Circle
let z = 7;
let area = Math.PI * z * z;
console.log("Area of Circle:", area);

// Perimeter of Rectangle
let length1 = 10, width1 = 5;
console.log("Perimeter:", 2 * (length1 + width1));

// Area of Triangle
let base = 10, height = 5;
console.log("Area:", (base * height) / 2);

// BMI Calculator
let weight2 = 70; // kg
let height2 = 1.75; // meters
let bmi = weight2 / (height2 * height2);
console.log("BMI:", bmi);

// Seconds to Minutes
let seconds = 120;
console.log("Minutes:", seconds / 60);

// Number Reverse
let num2 = 123;
let reverse = num2.toString().split('').reverse().join('');
console.log("Reverse:", reverse);