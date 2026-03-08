const countries = [
  'Albania',
  'Bolivia',
  'Canada',
  'Denmark',
  'Ethiopia',
  'Finland',
  'Germany',
  'Hungary',
  'Ireland',
  'Japan',
  'Kenya'
];

const webTechs = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Redux',
  'Node',
  'MongoDB'
];
// ==========================
// 1️⃣ Basic Access & Modification
// ==========================

// 1. Create an array of 5 numbers. Print the first, third, and last element.
let arr = [1,2,3,4,5];
console.log("First: " , arr[0]);
console.log("third:" , arr[2]);
console.log("last element" , arr[arr.length-1]);

// 2. Replace the second element with a new number. Print the updated array.
arr[1] = 24;
console.log(arr);

// 3. Create an array of 5 fruits. Print the number of fruits.
let fruits = ["Banana","cherry","mango","apple","guava"];
console.log(fruits.length);

// 4. Print the last fruit without hardcoding the index.
console.log(fruits[fruits.length-1]);

// ==========================
// 2️⃣ Array Methods
// ==========================

// 5. Create an array of 5 numbers. Add 2 numbers at the end using push.
let array1 = [1,2,3,4,5];
array1.push(8);
array1.push(1);
console.log(array1);

// 6. Remove the first number from the same array using shift.
array1.shift();

// 7. Add a number at the beginning using unshift.
array1.unshift(4);

// 8. Remove the last number using pop.
array1.pop();
console.log(array1);

// ==========================
// 3️⃣ Search & Check
// ==========================

// 9. Create an array of 5 countries. Check if 'India' exists using includes.
for (let coun of countries) {
    if (coun.includes('India')) {
        console.log("India exists");
    }
}

// 10. Find the index of 'Canada' using indexOf.
console.log("Index of canada: " , countries.indexOf('Canada'));

// 11. Find the last index of a number in [1,2,3,2,4,2].
let number = [1,2,3,2,4,2];
console.log("index of last number" , number.lastIndexOf(2)); // use lastIndexOf instead of indexOf

// ==========================
// 4️⃣ Slice, Splice, Concat
// ==========================

// 12. Create an array [10, 20, 30, 40, 50]. Slice elements from index 1 to 3.
let num = [10, 20, 30, 40, 50];
console.log(num.slice(1,4));

// 13. In the same array, remove the third element using splice.
num.splice(2,1);
console.log(num);

// 14. Concatenate two arrays: [1,2,3] and [4,5,6].
let arr1 = [1,2,3];
let arr2 = [4,5,6];
console.log(arr1.concat(arr2));

// ==========================
// 5️⃣ Transform & Join
// ==========================

// 15. Join an array of fruits ['apple','banana','orange'] with ' - ' separator.
console.log(fruits.join("-"));

// 16. Convert an array of numbers [1,2,3,4] to a string using toString().
console.log(number.toString());

// ==========================
// 6️⃣ Advanced / Mixed
// ==========================

// 17. Reverse [1,2,3,4,5] without using a loop.
for (let i = arr.length-1 ; i >= 0 ; i--) {
    console.log(arr[i]);
}

// 18. Sort an array of web technologies ['React','JS','Node','CSS'] in alphabetical order.
let  webTechnologies = ['React','JS','Node','CSS'];
console.log(webTechnologies.sort());

// 19. Create a 2D array: [[1,2],[3,4]]. Print the second element of the first sub-array.
let array2d =  [[1,2],[3,4]];
console.log(array2d[0][1]);

// 20. Split the string "Hello World From JS" into an array of words.
let str =  "Hello World From JS";
console.log(str.split(" ")); // use space instead of comma

// ==========================
// 🟢 Level 1: Basic Array Tasks
// ==========================

// 1. Declare an empty array
let empty = [];

// 2. Declare an array with more than 5 elements
let five = [1,2,3,4,5,6];

// 3. Find the length of your array
console.log(five.length);

// 4. Get the first item, middle item, and last item
console.log(five[0]);
if (five.length % 2 === 0) {
    let middle1 = five.length / 2 - 1;
    let middle2 = five.length / 2;
    console.log(five[middle1], five[middle2]);
} else {
    let middlearr = Math.floor(five.length / 2);
    console.log(five[middlearr]);
}

// 5. Declare an array mixedDataTypes with different data types (>5 elements) and find its length
let mixedDataTypes = [true , "Aniba","Iqra", 1,2,3,4];
console.log(mixedDataTypes.length);

// 6. Declare itCompanies array with: Facebook, Google, Microsoft, Apple, IBM, Oracle, Amazon
let itCompanies = ["Facebook", "Google", "Microsoft", "Apple", "IBM", "Oracle", "Amazon"];

// 7. Print the itCompanies array
console.log(itCompanies);

// 8. Print the number of companies
console.log(itCompanies.length);

// 9. Print the first, middle, and last company
console.log("First country: " , itCompanies[0]);
console.log("Last country: " , itCompanies[itCompanies.length-1]);
 
if (itCompanies.length % 2 !== 0) {
    let middleindex = Math.floor(itCompanies.length / 2);
    console.log("Middle company: " , itCompanies[middleindex]);
} else {
    let midindex1 = itCompanies.length / 2 - 1;
    let midindex2 = itCompanies.length / 2;
    console.log("Middle element 1: " , itCompanies[midindex1]);
    console.log("Middle element 2: " ,  itCompanies[midindex2]);
}

// 10. Print each company using a loop
for (let comp of itCompanies) {
    console.log(comp);
}

// 11. Change each company to uppercase and print
for (let comp of itCompanies) {
    console.log(comp.toUpperCase());
}

// 12. Print the array as a sentence: "Facebook, Google, Microsoft, Apple, IBM, Oracle and Amazon are big IT companies."
console.log(itCompanies.join(", ") , "are big it companies");

// 13. Check if a certain company exists; if yes, return the company, else return "company not found"
let companyExist;
for (let comp of itCompanies) {
    if (comp.includes('Amazon')) {
        companyExist = comp;
    }
}
if (companyExist) {
    console.log("Company found");
} else {
    console.log("Company doesn't exist");
}

// 14. Filter companies which have more than one 'o' (without filter method)
let companiesWithO = [];
for (let comp of itCompanies) {
    let countO = 0;
    for (let inside of comp.toLowerCase()) {
        if (inside === "o") countO++;
    }
    if (countO > 1) companiesWithO.push(comp);
}
console.log(companiesWithO);

// 15. Sort the array using sort()
console.log(itCompanies.sort());

// 16. Reverse the array using reverse()
console.log(itCompanies.slice().reverse());

// 17. Slice out the first 3 companies
console.log(itCompanies.slice(0,3));

// 18. Slice out the last 3 companies
console.log(itCompanies.slice(-3));

// 19. Slice out the middle company or companies
if (itCompanies.length % 2 !== 0) {
    let middleindex = Math.floor(itCompanies.length/2 );
    console.log(itCompanies[middleindex]);
} else {
    let mid1 = Math.floor(itCompanies.length / 2) - 1;
    let mid2 = mid1 + 1;
    console.log("Middle companies: " , itCompanies[mid1] , itCompanies[mid2]);
}

// 20. Remove the first company
console.log(itCompanies);
itCompanies.shift();

// 21. Remove the middle company or companies
if (itCompanies.length % 2 !== 0) {
    let middleindex = Math.floor(itCompanies.length / 2);
    itCompanies.splice(middleindex,1);
} else {
    let mid1 = Math.floor(itCompanies.length / 2) - 1;
    itCompanies.splice(mid1 , 2);
}

// 22. Remove the last company
itCompanies.splice(itCompanies.length-1 , 1);

// 23. Remove all companies
itCompanies.length = 0;

// ==========================
// 🟡 Level 2: Intermediate Array Tasks
// ==========================

// 2. convert into array and count words
let text = 'I love teaching and empowering people. I teach HTML, CSS, JS, React, Python.';
let arrText = text.split(" ");
console.log(arrText.length);

// 3. Shopping cart operations:
const shoppingCart = ['Milk', 'Coffee', 'Tea', 'Honey'];
shoppingCart.unshift("Meat"); // add meat at beginning
shoppingCart.push("Sugar");   // add sugar at end
shoppingCart.splice(shoppingCart.indexOf("Honey"),1); // remove honey
shoppingCart[shoppingCart.indexOf("Tea")] = 'Green Tea'; // modify tea
console.log(shoppingCart);

// 4. Check if 'Ethiopia' exists in countries array
if (countries.includes('Ethiopia')) {
    console.log('ETHIOPIA');
} else {
    countries.push('Ethiopia');
}

// 5. Check if 'Sass' exists in webTechs array
if (webTechs.includes('Sass')) {
    console.log('Sass exists');
} else {
    webTechs.push('Sass');
    console.log(webTechs);
}

// 6. Concatenate frontEnd and backEnd arrays
const frontEnd = ['HTML', 'CSS', 'JS', 'React', 'Redux'];
const backEnd = ['Node','Express', 'MongoDB'];
let fullStack = frontEnd.concat(backEnd);
console.log(fullStack);

// ==========================
// 🔴 Level 3: Advanced Array Tasks
// ==========================

let Ages = [19, 22, 19, 24, 20, 25, 26, 24, 25, 24];
let sortedAges = Ages.slice().sort((a,b)=>a-b); // numeric sort
console.log(sortedAges);

let min = sortedAges[0];
let max = sortedAges[sortedAges.length -1];
console.log("Minimum " , min );
console.log("Max age" , max);

// Median
if (sortedAges.length % 2 !== 0) {
    let middleind = Math.floor(sortedAges.length / 2);
    console.log("Median:" , sortedAges[middleind]);  
} else {
    let midind1 = sortedAges.length / 2 - 1;
    let midind2 = sortedAges.length / 2;
    console.log("Median ages: " , sortedAges[midind1] , sortedAges[midind2]);
}

// Average
let avgAge = sortedAges.reduce((a,b)=>a+b,0)/sortedAges.length;
console.log("Average age: ", avgAge);

// Range
let range = max - min;
console.log("Range: " , range);

// Compare abs(min-average) and abs(max-average)
console.log("Abs(min-avg):", Math.abs(min-avgAge));
console.log("Abs(max-avg):", Math.abs(max-avgAge));

// Slice first 10 countries
console.log(countries.slice(0,10));

// Divide countries into two halves
let mid = Math.ceil(countries.length/2);
let firstHalf = countries.slice(0, mid);
let secondHalf = countries.slice(mid);
console.log("First half:", firstHalf);
console.log("Second half:", secondHalf);