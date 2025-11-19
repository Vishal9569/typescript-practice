"use strict";
//-------typescript function ----- // 
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
const sub = function (x, y) {
    return x - y;
};
console.log(sub(10, 4));
const mul = (a, b) => a * b;
console.log(mul(10, 20));
const concat = (f, s = 'kushwaha') => `Hello ${f} ${s}`;
console.log(concat("vishal"));
console.log(concat("vishal", "kumar"));
function logmsg(msg) {
    console.log("msg logged : ", msg);
}
logmsg("hi Vishal");
function sum(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 3, 4, 5, 5, 6, 6));
//# sourceMappingURL=type_function.js.map