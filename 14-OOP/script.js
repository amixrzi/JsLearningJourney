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
