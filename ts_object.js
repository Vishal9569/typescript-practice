"use strict";
// -----typescript object----- /// 
Object.defineProperty(exports, "__esModule", { value: true });
const S = {
    name: "Vishal",
    roll: 12,
    address: "ghaziabad"
};
const S1 = {
    name: "Vishal",
    roll: 12,
};
console.log(S);
console.log(S1);
const myCar = {
    make: "Tesla",
    model: "Model S",
    year: 2022,
    electric: true
};
console.log(`I drive a ${myCar.year} ${myCar.make} ${myCar.model}.`);
class Manager {
    name;
    age;
    position;
    constructor(name, age, position) {
        this.name = name;
        this.age = age;
        this.position = position;
    }
}
const manager1 = new Manager("John Doe", 35, "Project Manager");
console.log(manager1);
class SimpleCalculator {
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
}
const calc = new SimpleCalculator();
console.log(calc.add(5, 3));
console.log(calc.subtract(9, 4));
///  differnce between type aliass vs interface // 
//--> type aliases -- it allow to define type with a custom name //
//---> interface it primarily define object type but main difference it can extendable or merged // 
//# sourceMappingURL=ts_object.js.map