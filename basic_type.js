"use strict";
// Typescript is  a superset  of javascript  that would be add static typing for type safety //
Object.defineProperty(exports, "__esModule", { value: true });
/*
 Problem is -->  if we create Function of add two number
   in js that would be not have any type
      In JS  -->   function add(n1 ,n2) return n1+n2;
      // --output-- if we call add(1,2) give --> 3;
      // --output-- if we call add("vishal" ,"kumar") give --> vishalkumar
      // ----IMP things is they will call every input without checking type //
      // ----IMP This is main issues if we write code i production //
    */
// ---- Install globally -- npm install -g typescript ---
// ---- run code using --- npm filename.ts ---
// all data type are same but type script provide own type are :
// TS have (any)  data type this not give  data type error
/*   type anotation  ---->   means it is use to declare which type of varialbe is use in code or its for better code readability //
*/
const str = "vishal";
const num = 100;
const array = ['vishal', 'kumar', 100, 'typescript'];
console.log(typeof array);
let dataL = "vishal"; // it allowed to store any value of different data type same like js  //
console.log(typeof dataL);
// ---- unkown data type --- //
let val = "hello";
console.log(typeof val === "string");
// type annotation example //
// Syntax -----  const arr:type[];
const arr = ["vishal", "kumar"];
const arr1 = [1, 3, 5];
console.log(typeof arr);
console.log(typeof arr1);
// function argument or return type //
const name = (nam) => name;
//  ----------TUPLE------------ //
// it is same like structure in array but have fixed type  number with no need to same daya type //
let skill;
skill = [6, "JS"];
let rgb;
rgb = [2, 4, 200];
console.log(rgb);
console.log(typeof rgb);
const a = "Vishal";
console.log(a);
const add = (x, b) => {
    console.log(x + b);
};
add("vishal", 100);
// tup
//# sourceMappingURL=basic_type.js.map