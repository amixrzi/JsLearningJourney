'use strict';

///////////////////////////////////////
// Constructor Functions and the new Operator
const Person = function (firstName, birthYear) {
  // Instance properties
  this.firstName = firstName;
  this.birthYear = birthYear;

  // Never to this
  // this.calcAge = function () {
  //   console.log(2026 - this.birthYear);
  // };
};

const amir = new Person('Amir', 2007);
console.log(amir);

// 1. new {} is created
// 2. function is called , this = {}
// 3. {} linked to prototype
// 4. function automatically return {}

const mohamad = new Person('Mohamad', 2006);
console.log(mohamad);
const negin = new Person('Negin', 2008);
console.log(negin);

console.log(amir instanceof Person);

///////////////////////////////////////
// Prototypes
console.log(Person.prototype);

Person.prototype.calcAge = function () {
  console.log(2026 - this.birthYear);
};
amir.calcAge();
negin.calcAge();

console.log(amir.__proto__);
console.log(amir.__proto__ === Person.prototype);

console.log(Person.prototype.isPrototypeOf(amir));
console.log(Person.prototype.isPrototypeOf(negin));
console.log(Person.prototype.isPrototypeOf(Person));

// .prototypeOfLinkedObjects

Person.prototype.species = 'Homo Sapiens';
console.log(amir.species, mohamad.species);
console.log(amir.hasOwnProperty('firstName'));
console.log(amir.hasOwnProperty('species'));

///////////////////////////////////////
// Prototypal Inheritance on Built-In Objects
console.log(amir.__proto__);
console.log(amir.__proto__.__proto__);
console.log(amir.__proto__.__proto__.__proto__);

console.dir(Person.prototype.constructor);

const arr = [0, 0, 3, 6, 9, 9];
console.log(arr.__proto__);
console.log(arr.__proto__ === Array.prototype);
console.log(arr.__proto__.__proto__);

Array.prototype.unique = function () {
  return [...new Set(this)];
};
console.log(arr.unique());

const h1 = document.querySelector('h1');
console.dir(x => x + 1);
