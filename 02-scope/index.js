
console.log("JavaScript Scope Practice");

// 1. Global Scope
var employee = "John";

function displayEmployee() {
    console.log(employee);
}

displayEmployee();
console.log(employee);


// 2. Function Scope
function testFunction() {
    var company = "Gorilla Technology";
    console.log(company);
}

testFunction();
//console.log(company); // ReferenceError: company is not defined


// 3. Variable Shadowing
var name = "Global";

function parent() {
    var name = "Local";

    function child() {
        var name = "Child";
        console.log(name);
    }

    child();
    console.log(name);
}

parent();
console.log(name);


// 4. Assignment to an Outer Variable
var count = 10;

function updateCount() {
    count = 20;
    console.log(count);
}

updateCount();
console.log(count);


// 5. var vs let - Block Scope
var a = 10;
let b = 20;

if (true) {
    var a = 50;
    let b = 60;

    console.log(a);
    console.log(b);
}

console.log(a);
console.log(b);


// 6. Nested Function Scope
var value = 5;

function outer() {
    var value = 10;

    function inner() {
        console.log(value);
        value = 20;
    }

    inner();
    console.log(value);
}

outer();
console.log(value);
