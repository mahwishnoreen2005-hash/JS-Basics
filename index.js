// /**
//  * Example 1 - Variable Declaration
//  */
// var a;
// console.log(a);

// // console.log(b); Uncaught ReferenceError: b is not defined

// let c;
// console.log(c);

// // const d; Uncaught SyntaxError: Missing initializer in const declaration


// /** 
//  * Example 2 - let
//  */

// let myNumber = 10;
// console.log(myNumber);

// // declaration
// let myString;

// console.log(myString);

// // assignment
// myString = "Hello from String";

// console.log(myString);

// // re-assignment
// myString = "New value for mystring variable";

// console.log(myString);


// /** 
//  * Example 3 - var
//  */

// var myNumber = 10;
// console.log(myNumber);

// // declaration
// var myString;

// console.log(myString);

// // assignment
// myString = "Hello from String";

// console.log(myString);

// // re-assignment
// myString = "New value for mystring variable";

// console.log(myString);

// /**
//  * Example 4 - const 
//  */

// const myBoolean = true;

// console.log(myBoolean);

// // myBoolean = false; Uncaught TypeError: Assignment to constant variable.

// // const myBoolean = false; Uncaught SyntaxError:  Identifier 'myBoolean' has already been declared

// /**
//  * CHALLENGE 1
//  * 
//  * declare variable "myobject" and assign value {}
//  * print this variable to the console.
//  * Note: variable "myobject" will not be reassigned in the future.
//  */

// const myObject ={};
// console.log(myObject);

// // myObject = {};  Uncaught TypeError: Assignment to constant variable.


// /**
//  * Challenge 2
//  * Declare "x" and assign value 10 to it.
//  * Declare "y" and assign value true to it.
//  * Declare "myObject" and assign object with two name-value pair
//  * Declare "anotherobject".
//  * Later assign value to it - object with three name-value pairs 
//  */
// let x = 10;
// const y = true;
// const myObject = {
//     a:x,
//     b:y
// };
// console.log(myObject);
// /**
//  * {a:10, b:true, __proto__:Object}
//  */

// let anotherObject;
// anotherObject = {
//     newA: 20,
//     b:y,
//     c:myObject
// };
// console.log(anotherObject);
// /**
//  * {
//  * newA: 20,
//  * b: true,
//  * c: {a:10, b:true, __proto__:Object},
//  * __proto__: Object,
//  * 
//  * }
//  */

/**
 * Challenge 2
 * create variable "myObject" and add property "a" - 10.
 * create another variable "copyOfMyObject" and its value should be myObject.
 * Add new property "b" with value false to the "copyOfMyObject".
 * Print to the console "myObject" and "copyOfMyObject" and iterpret results.
 */
// let myObject ={
//     a:10,

// }
// var copyOfMyObject = myObject;
// copyOfMyObject["b"] = false;
// console.log(myObject);
// console.log(copyOfMyObject);


/**
 * Challenge 3
 * 
 * Create object "objectWithNestedObject" with initial value {}.
 * Add property "nestedObject" with initial value {}.
 * Add Property "a " with value "null" to "nestedObject". use dot notation
 * Add property "b " with value "true" to "nestedObject". use baracket notation.
 * Create new variable with property name
 */

// let objectWithNestedObject ={};
// objectWithNestedObject.nestedObject = {};
// objectWithNestedObject.nestedObject.a = null;
// const newpropertyName = "b";
// objectWithNestedObject.nestedObject[newpropertyName] = true;
// console.log(objectWithNestedObject);

/**
 * Example 
 * Simplest Function in Javascript
 */

// function myFunction() {}

// console.log(myFunction);

// myFunction();

// const functionResult = myFunction();

// console.log(functionResult);//undefined

// console.log(myFunction());//undefined

// console.log(myFunction(true,10));//undefined

/**
 * Example 
 * Parameter of the function
 */
// function myFunction(a,b){
//     console.log(a);
//     console.log(b);
// }
// myFunction(10,5); //10 5

// myFunction(true,null)// true null

// myFunction(); //undefined undefined
// myFunction("abc");// abs undefined

// console.log(myFunction(4,3))//undefined(because no return value)


/**
 * Reuse Parameter name
 * 
 */
// function myFunction1(a,b){
//     console.log(a,b);
// }

// function myFunction2(a,b){
//     console.log(a,b);
// }

// const a = true;
// const b = null;

// myFunction1(2,3);//2 3
// myFunction2(5,7);//5,7

// console.log(a,b); //true , null

/**
 * Example 5
 * Add return
 */

// function sum(a,b){
//     return a+b;
// }

// sum(10,5); 
// console.log(sum(10,5));   

/**
 * example 
 * what happens after return
 */

// function myFunction(a){
//     console.log(a);
//     return a;// function stops here
//     console.log(a);
//     const c = 15;
//     console.log(c);
// }
// myFunction(10); 

//  /**
//   * Challenge  3
//   * without return
//   */

//  function mult(a,b,c){
//     const result = a*b*c;
//     console.log(result);
//  }
//  mult(1,2,3);
//  console.log(mult(1,2,3));

//  mult(2,3,5);

//  mult(2,3,"abc"); // NaN

//  mult();//NaN

// function concatenateStrings(a,b){
//     return a + " " + b;
// }
// const str = concatenateStrings("mah","wish");
// console.log(str);
// concatenateStrings("Hello" , "World");

/**
 * Challenge 3
 */

// function outerfunction(a,b){
//     function innerFunction(c){
//         return c*c;
//     }
//     const sum = a + b;
    
    
//     const result = innerFunction(sum);
//     console.log(result);
// }
// outerfunction(3,4);
// // console.log(outerfunctio);

/**
 * Example 
 * call back Function
 */

// let i = 1;
// setInterval(function(){
//     console.log("Message logged eaach 1 second" + i);
//     i = i + 1;
// }, 1000);

// setTimeout(function(){
//     console.log("Message logged eaach 1 second");
    
// }, 1000);

/**
 * Challange 
 * 
 */

// let i = 1;  
// const myInterval = setInterval(function(){
//     console.log("here is message number " + i);
//     i = i+1;
// },2000);

// setTimeout(function(){
//     clearInterval(myInterval);
// }, 10000);


/** Operators
 * 
 */
// let city;
// const defaultcity = "New York";

// let myCity = city || defaultcity;
// console.log(myCity);

// console.log("___");

// let myothercity = city || console.log("Fill in city Please") || defaultcity;
// console.log(myothercity);


// //AND returns value of the first "falsy" operand
// console.log(true && false);
// console.log("abc" && 10 && false && "abcd");//fasle
// console.log("abc" && 10 && NaN);//NaN


// //All oeprand truthy
// console.log("abc " && true && 10 && 123 && "hello world ")//hello world

// console.log("___");

// //Not operator

// console.log(!"abc");//false
// console.log(!"");//true
// console.log(!0);//true

// let myvariable;
// myvariable = undefined;
// console.log(!myvariable);//true

// // console.log(!!myvariable);//false 

// let a, b;
// b = 3;
// a = b = 5;

// console.log(a,b);

// let variable1 = 10;
// let variable2 = "2";

// console.log(+variable1 <= +variable2);

// variable1 = "23";
// variable2 = 200;
// console.log(+variable1 <= +variable2);


// let myNumber1 = 10;
// let myNumber2 = 3;

// // myNumber1 % myNumber2  
// console.log(myNumber1 % myNumber2);

// const b = 2;
// let d = 10;
// function myFn1(a) {
//     let b;
//     let d = 15;
//     myFn2(b);
// }
// function myFn2(a) {
//     let c = 5;
//     console.log(a, b, c, d);
// }

// myFn1();

"use strict";

    

function myFunction(){
    let a = 2;
    return a;
}

myFunction(); 