// 1.Task: Array Filtering and Mapping
// -Create an array of objects, each representing a person with properties like name, age, and gender. Write a function to filter out all females and then map the remaining people to an array of names. Print the final result.

const people = [
  { name: "Rahim", age: 25, gender: "male" },
  { name: "Karim", age: 30, gender: "male" },
  { name: "Ayesha", age: 22, gender: "female" },
  { name: "Nadia", age: 28, gender: "female" }
];


function getMaleNames(arr) {
  return arr
    .filter(person => person.gender !== "female")
    .map(person => person.name);
}

const results = getMaleNames(people);
console.log(results); 


// 2.Task: Object Manipulation
// -Create an array of objects representing books with properties like title, author, and year. Write a function that takes the array and returns a new array with only the book titles. Print the result.

const books = [
  { title: "Clean Code", author: "Robert C. Martin", year: 2008 },
  { title: "You Don’t Know JS", author: "Kyle Simpson", year: 2015 },
  { title: "Atomic Habits", author: "James Clear", year: 2018 }
];


function getBookTitles(bookList) {
  return bookList.map(book => book.title);
}


const titles = getBookTitles(books);
console.log(titles); 



// 3.Task: Function Composition
// -Write three functions: one to square a number, one to double a number, and one to add 5 to a number. Compose these functions to create a new function that squares a number, doubles the result, and then adds 5.

function square(num) {
  return num * num;
}

function double(num) {
  return num * 2;
}

function addFive(num) {
  return num + 5;
}


function composedFunction(num) {
  return addFive(double(square(num)));
}

const result = composedFunction(3);
console.log(result); 



// 4.Task: Sorting Objects
// -Create an array of objects representing cars with properties like make, model, and year. Write a function to sort the array of cars by the year of manufacture in ascending order. Print the sorted array.

const cars = [
  { make: "Toyota", model: "Corolla", year: 2018 },
  { make: "Honda", model: "Civic", year: 2016 },
  { make: "Ford", model: "Mustang", year: 2020 },
  { make: "Nissan", model: "Altima", year: 2017 }
];


function sortCarsByYear(carArray) {
  return carArray.sort((a, b) => a.year - b.year);
}


const sortedCars = sortCarsByYear(cars);
console.log(sortedCars);





// 5.Task: Find and Modify
// -Write a function that searches an array of objects for a specific person by name. If found, modify their age property. Print the updated array.



// 6.Task: Array Reduction
// -Create an array of numbers. Write a function that uses the reduce method to calculate the sum of all even numbers in the array.



// 7. Task: Leap Year Checker
// -Write a function that determines whether a given year is a leap year.
// Example: Happy New Year



// 8. Task: Unique Values
// -Create an array of numbers with some duplicate values. Write a function to filter out the duplicate values and return a new array with only unique numbers. Print the result.



// 09.Task: Advanced Sorting
// -Create an array of objects representing students with 'name' and 'grades' properties. Write a function to sort the students by average grade in descending order.



// 10. Task: Functional Programming - Reduce
// -Write a function that uses the reduce function to calculate the total value of an array of objects with a 'quantity' and 'price' property.interview



