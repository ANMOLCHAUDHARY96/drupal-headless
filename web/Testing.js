//normal function
function iseven($number) {
  return $number % 2 === 0;
}

//arrow function
var isnumEven = (Number) => {
return Number % 2 === 0;
};
console.log(iseven(3));

// callback function without return
var callback = [2, 4, 6, 8].every((num) => 
num % 2 === 0
);
console.log('this is callback 1' + callback);

// callback function with return
var callback2 = [2, 4, 6, 8].every((num) => {
  return num % 2 === 0;
})
console.log('this is callback 2' + callback2);

// fill and filter.
// in below example 2 is inclisive and 5 is exclusive. so it will fill the array with "a" from index 2 to index 4.
var result = [12,13,14,15,16,17,18].fill("a",2,5);
console.log(result);

var result2 = [12,13,14,15,16,17,18].filter((e) => e > 15);
  console.log(result2);

// object
var data = {
  name: 'John',
  age: 30,
  city: 'New York',
  role: 'developer',
  facebookSignIn: true,
};
console.log(data.name);

// object with function
var data1 = {
  name: 'John',
  age: 30,
  city: 'New York',
  role: 'developer',
  facebookSignIn: true,
  courseList: [],
  buycourse: function(cousrsename) {
    this.courseList.push(cousrsename);
  },
  getCourseList: function() {
    return `${this.name} has bought the following courses: ${this.courseList.length}`;
  }
};
data1.buycourse('React JS');
data1.buycourse('angualr');

console.log(data1.getCourseList());


manager = {
  name: 'John',
  age: 30,
  city: 'New York',
  role: 'developer',
  facebookSignIn: true,
  courseList: ['react'],
  getCourseList: function () {
    return `${this.name} has bought the following courses: ${this.courseList.length}`;
  },
  info: function(courseList){
    return `Name: ${this.name}, Age: ${this.age}, Facebook SignIn: ${this.facebookSignIn}, CourseList: ${this.courseList.length}`;
  }
};
manager.info(['React JS', 'Angular']);
console.log(manager.info(manager.name, manager.age, manager.facebookSignIn, manager.courseList.length));