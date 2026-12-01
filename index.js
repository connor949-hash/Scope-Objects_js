// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demo() {
  let localCount = "demonstration test";
  console.log("localCount demo", localCount);
}

demo();

// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  globalCount += 5;
  try {
    localCount += 5;
  } catch (error) {
    console.log("Inside modifyVariables - failed to modify localCount:", error.message);
  }
}

modifyVariables();
console.log("After modifyVariables - globalCount outside functions:", globalCount);

// TODO: Create a Student constructor function
function Student(firstName, lastName, age, eye) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.eye = eye;

  this.introduce = function () {
    return `Hi, I'm ${this.firstName} ${this.lastName}, ${this.age} years old, studying ${this.eye}.`;
  };
}

// TODO: Create several student instances
const student1 = new Student("Connor", "Vincent", 23, "brown");
const student2 = new Student("Tony", "stark", 19, "blue");
const student3 = new Student("guy", "gardner", 22, "purple");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());

// TODO: Create an object literal with nested properties
let student = {
  name: 'John',
  last:'stewart',
  age:35,
  eye:'green',
  address:{
    province:'midway city',
    city:'New York',
    suburb:'Oa',
  }
}
console.log(student);