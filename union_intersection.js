"use strict";
// union type conversion intersection to union   //
Object.defineProperty(exports, "__esModule", { value: true });
// Example object of IntersectionType
const myObject = {
    a: 42,
    b: "hello",
    c: true
};
console.log(myObject);
let tpy;
tpy = 1;
tpy = 'vishal';
tpy = true;
console.log(tpy);
function showId(id) {
    console.log("Your ID is:", id);
}
showId(123); // OK
showId("A22"); // OK
// showId(true);    // not true because type is not defined
//# sourceMappingURL=union_intersection.js.map