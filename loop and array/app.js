console.log("jsconnected");


// 1. Print 0 to 10
for (let i = 0; i < 10; i++) {
    console.log(i);
}

// ---------------------------------------

// 2. Print 10 to 0
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// ---------------------------------------

// 3. Print "Hello, JavaScript!" 5 times
for (let i = 1; i <= 5; i++) {
    console.log("Hello, JavaScript!");
}

// ---------------------------------------

// 4. Print all fruits
var fruits = ["Apple", "Banana", "Mango", "Orange"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// ---------------------------------------

// 5. Calculate total marks
var marks = [50, 60, 70, 80];
var total = 0;

for (var i = 0; i < marks.length; i++) {
    total += marks[i];
}

console.log("Total marks:", total);

// ---------------------------------------

// 6. Calculate average marks
var marks = [50, 60, 70, 80];
var total = 0;

for (var i = 0; i < marks.length; i++) {
    total += marks[i];
}

var average = total / marks.length;

console.log("Average Marks:", average);

// ---------------------------------------

// 7. Print colors in reverse order
var colors = ["Red", "Green", "Blue", "Yellow"];

for (var i = colors.length - 1; i >= 0; i--) {
    console.log(colors[i]);
}

// ---------------------------------------

// 8. Print index and value
var numbers = [5, 10, 15, 20];

for (var i = 0; i < numbers.length; i++) {
    console.log("Index " + i + ": " + numbers[i]);
}

// ---------------------------------------

// 9. Print total number of cities
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

console.log(cities.length);

// ---------------------------------------

// 10. Print even numbers
var numbers = [2, 5, 8, 11, 14, 17, 20];

for (var i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}


