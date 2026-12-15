
// ==================================
// JAVASCRIPT VARIABLES
// var, let, const and Hoisting
// Total Questions: 25
// ==================================

// Q1
var name = "Mahesh";
console.log(name);

// Q2
let age = 22;
age = 23;
console.log(age);

// Q3
const country = "India";
console.log(country);

// Q4
var x = 10;
var x = 20;
console.log(x);

// Q5
let score = 50;
score = 100;
console.log(score);

// ==================================
// PART 2: REDECLARATION & REASSIGNMENT
// ==================================

// Q6: let redeclaration
// Expected: SyntaxError
let city = "Hyderabad";
let city = "Mumbai";
console.log(city);

// Q7: const reassignment
// Expected: TypeError
const price = 500;
price = 700;
console.log(price);

// Q8: var redeclaration
// Expected: 50
var number = 10;
var number = 30;
number = 50;
console.log(number);

// Q9: Mixing let and var
// Expected: 15
let a = 5;
var b = 10;
console.log(a + b);

// Q10: Multiple const variables
// Expected: MCA 2
const course = "MCA";
const duration = 2;
console.log(course, duration);

// ==================================
// PART 3: HOISTING
// ==================================

// Q11: var hoisting
// Expected: undefined
console.log(a);
var a = 10;

// Q12: let hoisting
// Expected: ReferenceError
console.log(b);
let b = 20;

// Q13: const hoisting
// Expected: ReferenceError
console.log(c);
const c = 30;

// Q14: var declaration
// Expected: 100, 200
var x = 100;
console.log(x);

var x = 200;
console.log(x);

// Q15: var hoisting with two logs
// Expected: undefined, Mahesh
console.log(studentName);
var studentName = "Mahesh";
console.log(studentName);

// ==================================
// PART 4: SCOPE & TRICKY HOISTING
// ==================================

// Q16: Function scope
// Expected: undefined
var value = 10;

function test() {
    console.log(value);
    var value = 20;
}

test();

// Q17: let block scope
// Expected: 20, 10
let marks = 10;

{
    let marks = 20;
    console.log(marks);
}

console.log(marks);

// Q18: var block scope
// Expected: 20
var score = 10;

{
    var score = 20;
}

console.log(score);

// Q19: let and var conflict
// Expected: SyntaxError
let result = 10;

{
    var result = 20;
}

console.log(result);

// Q20: Global and function scope
// Expected: undefined, 20
console.log(total);

var total = 10;

function demo() {
    var total = 20;
    console.log(total);
}

demo();

// ==================================
// PART 5: REAL-WORLD CHALLENGES
// ==================================

// Q21: Student registration
// Expected: Mahesh, 90
const student = "Mahesh";
let studentMarks = 75;

studentMarks = 90;

console.log(student);
console.log(studentMarks);

// Q22: Shopping cart
// Expected: 3000
let productPrice = 1000;
let quantity = 3;

const totalPrice = productPrice * quantity;

console.log(totalPrice);

// Q23: User login
// Expected: true
var isLoggedIn = false;

isLoggedIn = true;

console.log(isLoggedIn);

// Q24: Variable scope
// Expected: Rahul, Mahesh
var userName = "Mahesh";

function display() {
    let userName = "Rahul";
    console.log(userName);
}

display();
console.log(userName);

// Q25: Final hoisting challenge
// Expected: undefined, then ReferenceError
console.log(finalValue);

var finalValue = 10;

function finalTest() {
    console.log(finalValue);
    let finalValue = 20;
    console.log(finalValue);
}

finalTest();

console.log(finalValue);
