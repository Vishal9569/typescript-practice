"use strict";
// function type annation  is need to be declare for this define type of argument of return type // 
Object.defineProperty(exports, "__esModule", { value: true });
function add(num, num1) {
    return num + num1;
}
console.log(add(12, 0.01));
// object type annotation use to define which type of property is have // 
const user1 = {
    name: "Vishal",
    age: 22
};
console.log(user1);
const ann = [2, 3, 4, 6];
console.log(ann);
// class annotation // 
class account {
    name;
    id;
    accNum;
    balance;
    constructor(name, id, accNum, balance) {
        this.name = name;
        this.id = id;
        this.accNum = accNum;
        this.balance = balance;
    }
    widthdrawal(name, id, accNum, balance, widthAm) {
        if (accNum && balance > 0) {
            if (balance > widthAm) {
                console.log("Available amount is :", balance - widthAm);
            }
        }
    }
}
/// ============inference in TYPESCRIPT ==============// 
// inference means TS is automatically detect type of variable  // 
const age = 9;
console.log(typeof age);
const user = {
    name: 'visal',
    age: 21
};
console.log(user);
//# sourceMappingURL=type_annotation.js.map