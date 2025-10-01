// Constructor function
function Person(firstName, lastName, dob) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.dob = new Date(dob);
    this.getFullName = function() {
        return `${this.firstName} ${this.lastName}`
    }
}

// create prototypes so not each object has all those functions and so on
Person.prototype.getBirthYear = function() {
    return this.dob.getFullYear()
}

Person.prototype.getFirstName = function() {
    return this.firstName
}

// Instantiate Object
const person1 = new Person("John", "Doe", "4-3-1980");
const person2 = new Person("Mary", "Smith", "4-3-1980");
const person3 = new Person("Joe", "Mama", "4-3-1980");

console.log(person1);
console.log(person2);

console.log(person2.dob)
console.log(person2.dob.getFullYear())
console.log(person2.dob.getTimezoneOffset())

console.log(person1.getBirthYear());

console.log(person3.getFullName());

console.log(person1);


// CLASS - syntaxual sugar

class Human {
    constructor(firstName, lastName, dob) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.dob = new Date(dob);
    }
    getBirthYear() {
        return this.dob.getFullYear()
    }
    getFullName() {
        return `${this.firstName} ${this.lastName}`
    }
}

// easier way

const human1 = new Human("John", "Doe", "4-3-1980");
const human2 = new Human("Mary", "Smith", "4-3-1980");
const human3 = new Human("Joe", "Mama", "4-3-1980");

console.log(human1)
console.log (human1.getFullName())

