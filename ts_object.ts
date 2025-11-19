// -----typescript object----- /// 

// typescript object define the structure of objects by specifying property type // 

interface Students {
       name:string,
       roll:number,
       address?:string
}


const S: Students ={
     name:"Vishal",
     roll:12,
     address:"ghaziabad"  
}


const S1: Students ={
     name:"Vishal",
     roll:12,
     
}

console.log(S);
console.log(S1);


interface Car {
    make: string;
    model: string;
    year: number;
    electric?: boolean; // Optional property
}

const myCar: Car = {
    make: "Tesla",
    model: "Model S",
    year: 2022,
    electric: true
};

console.log(`I drive a ${myCar.year} ${myCar.make} ${myCar.model}.`);


// ===>An interface in TypeScript is a contract that defines the structure of an object. ---// 

interface Employee {
    name: string;
    age: number;
    position: string;
}

class Manager implements Employee {
    name: string;
    age: number;
    position: string;
    
    constructor(name: string, age: number, position: string) {
        this.name = name;
        this.age = age;
        this.position = position;
    }
}

const manager1 = new Manager("John Doe", 35, "Project Manager");

console.log(manager1);


interface Calculator {
    add(a: number, b: number): number;
    subtract(a: number, b: number): number;
}

class SimpleCalculator implements Calculator {
    add(a: number, b: number): number {
        return a + b;
    }
    
    subtract(a: number, b: number): number {
        return a - b;
    }
}

const calc = new SimpleCalculator();

console.log(calc.add(5, 3));
console.log(calc.subtract(9, 4));



///  differnce between type aliass vs interface // 

//--> type aliases -- it allow to define type with a custom name //
//---> interface it primarily define object type but main difference it can extendable or merged // 