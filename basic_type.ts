// Typescript is  a superset  of javascript  that would be add static typing for type safety //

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

const str:string = "vishal";
const num:number = 100;

const array:(number|string)[] = ['vishal' ,'kumar' , 100 , 'typescript'] 
 
 console.log(typeof array);
 
let dataL: any = "vishal"; // it allowed to store any value of different data type same like js  //
console.log(typeof dataL);

// ---- unkown data type --- //

let val: unknown = "hello";
console.log(typeof val === "string");

// type annotation example //

// Syntax -----  const arr:type[];

const arr: string[] = ["vishal", "kumar"];
const arr1: number[] = [1, 3, 5];

console.log(typeof arr);
console.log(typeof arr1);

// function argument or return type //
const name = (nam: string) => name;

//  ----------TUPLE------------ //

// it is same like structure in array but have fixed type  number with no need to same daya type //

let skill: [number, string];
skill = [6, "JS"];

let rgb: [number, number, number];
rgb = [2, 4, 200];

console.log(rgb);
console.log(typeof rgb);

const a: string = "Vishal";

console.log(a);

const add = (x: string, b: number) => {
  console.log(x + b);
};

add("vishal", 100);


// tup