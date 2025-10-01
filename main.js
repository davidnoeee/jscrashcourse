console.log('Hello, World!');
// var (attention its global), let (block-scoped), const (block-scoped, read-only)
// difference in swiftui is that var is mutable and let is immutable
let age = 30;
console.log(age);
let score;
console.log(score);
score = 10;
const rawrconst = 10;
// Strings, Numbers, Boolean, null, undefined, Symbol
const name = "John";
const agee = 30;
const rating = 4.5;
const isCool = true;
const x = null;
const y = undefined;
let z;
console.log(typeof age);

console.log("my name is " + name);
console.log(`my name is ${name}`)

const s = "hello world";

console.log(s.length);
console.log(s.toUpperCase());
console.log(s.substring(0, 5).toUpperCase())
console.log(s.split("")) //split by letter
const tags = "tech, computers, it, code";
console.log(tags.split(", ")) //how to split by comma but also remove the spaces?

const numbers = new Array(1, 2, 3, 4, 5); //new --> constructor
const fruits = ["apples", "oranges", "yomama", 10, true]

console.log(fruits[1]);

fruits.push("mangos")
fruits.unshift("strawberries");
fruits.pop();
console.log(Array.isArray("hello"))
console.log(Array.isArray(fruits))
console.log(fruits.indexOf("oranges"))
console.log(fruits)

// Object Literals
const person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    hobbies: ["music", "movies", "sports"],
    adress: {
        street: "50 main st",
        city: "Boston",
        state: "MA"
    }
}

console.log(person);
console.log(person.firstName, person.lastName)
console.log(person.hobbies[2])
console.log(person.adress.state)

person.email = "johndoe@gmail.com";
console.log(person)

const todos = [
    {
        id: 1,
        text: "take out trash",
        isCompleted: true
    },
        {
        id: 2,
        text: "Meeting with boooooooss",
        isCompleted: true
    },
        {
        id: 3,
        text: "dentist appt",
        isCompleted: false
    }
]

console.log(todos);

console.log(todos[1].text)

// JSON --> SERVER
const todoJSON = JSON.stringify(todos);
console.log(todoJSON)

// LOOPS
// for
for(let i = 0; i < 10; i++) {
    console.log(i);
    console.log(`FoorLoopNumber ${i}`)
}

// While
let i = 0;
while(i < 10) {
    console.log("While")
    i++
}

// inefficient
for(let i = 0; i<todos.length; i++) {
    console.log (todos[i].text)
}

for(let todo of todos) {
    console.log(todo.text)
    console.log(todo.id)
}

//forEach, map, filter

todos.forEach(function(todo) {
console.log(todo.text);
})

const todoText = todos.map(function(todo) {
    return todo.text;

})
console.log(todoText)

// FUNCTIONAL PROGRAMMING - COMBINE MULTIPLE SHIT LIKE FILTER & MAP
const todoCompleted = todos.filter(function(todo) {
    return todo.isCompleted === true
}).map(function(todo) {
    return todo.text
})
console.log(todoCompleted)

// double equal == does not match data type, but only value
// triple equal === matches data type AND value (aka "10" != 10)
const xxx = 3;
const yyy = 20;
if(xxx === 10) {
    console.log("x is 10")
} else if(xxx > 10) {
    console.log("x is greater than 10")
} else {
    console.log("x is less than 10")
}

if(xxx>5 && yyy > 10) {
    console.log("x is more than 5 or y is more than 10")
}

// ternary operator

const g = 20;
const color = g >= 10 ? "red" : "blue"
console.log(color)

switch(color) {
    case "red": 
        console.log("color is red");
        break;
    case "blue":
        console.log("color is blue");
        break;
    default:
        console.log("Color is not red or blue");
        break;
}


// function

function addNums(num1 = 1, num2 = 1) {
    return num1 + num2;
}

addNums(5, 10);
addNums();

const addNumsConst = (num1 = 1, num2 = 1) => num1 + num2;
const num1PlusFive = num1 => num1+5;


addNumsConst(5, 5);
console.log(addNumsConst(10, 10));
console.log(num1PlusFive(5));

todos.forEach((todo) => console.log(todo));








