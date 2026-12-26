// 1. Normal for loop
let numbers = [10, 20, 30, 40, 50];
let forResult = "";

for (let i = 0; i < numbers.length; i++) {
  forResult += numbers[i] + "\n";
}

document.getElementById("forOutput").textContent = forResult;

// 2. for...in loop
let student = {
  name: "Neev",
  age: 17,
  course: "AI and ML"
};

let forInResult = "";

for (let key in student) {
  forInResult += key + " : " + student[key] + "\n";
}

document.getElementById("forInOutput").textContent = forInResult;

// 3. for...of loop
let fruits = ["Apple", "Mango", "Banana"];
let forOfResult = "";

for (let fruit of fruits) {
  forOfResult += fruit + "\n";
}

document.getElementById("forOfOutput").textContent = forOfResult;

// 4. forEach() method
let marks = [78, 85, 92, 88];
let forEachResult = "";

marks.forEach(function (mark, index) {
  forEachResult += "Index " + index + " : " + mark + "\n";
});

document.getElementById("forEachOutput").textContent = forEachResult;
