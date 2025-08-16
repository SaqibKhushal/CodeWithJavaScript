// typesOfLoops.js

let numbers = [10, 20, 30, 40, 50];

// 1. Traditional For Loop
console.log("Traditional For Loop:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// 2. For...of Loop (similar to range-based loops in other languages)
console.log("\nFor...of Loop:");
for (let num of numbers) {
    console.log(num);
}

// 3. For...in Loop (used for iterating over object keys)
console.log("\nFor...in Loop:");
let student = { name: "Ali", age: 21, grade: "A" };
for (let key in student) {
    console.log(key, ":", student[key]);
}

// 4. forEach Loop (array method)
console.log("\nforEach Loop:");
numbers.forEach((value, index) => {
    console.log("Index:", index, "Value:", value);
});