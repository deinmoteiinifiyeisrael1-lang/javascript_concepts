/* Classes in JavaScript are blueprints for creating objects with properties and methods.
They are often used in React (older syntax) for creating component */

//Example of a class

class Person {
    constructor(name, age) {
      this.name = name;
      this.age = age;
    }
  
    greet() {
      return `Hi, my name is ${this.name} and I'm ${this.age} years old.`;
    }
  }
  
  const p1 = new Person("Amaechi", 17);
  console.log(p1.greet()); // Hi, my name is Amaechi and I'm 17 years old
  
