  
  // function type annation  is need to be declare for this define type of argument of return type // 


function  add ( num: number , num1:number):number{
      return num+num1;
}

console.log(add(12 , 0.01));


// object type annotation use to define which type of property is have // 

const user1 : { name:string , age:number} = {
    name: "Vishal",
    age:22
} 

console.log(user1);



const ann: number[] =[2,3,4,6];
console.log(ann);

// class annotation // 

class account{
       
       name:string;
       id:number;
       accNum:number;
       balance:number;
       

       constructor(name:string , id:number , accNum:number , balance:number){
           this.name = name;
           this.id = id;
           this.accNum= accNum;
           this.balance = balance
       }

       widthdrawal(name:string , id:number , accNum:number , balance:number  , widthAm:number){
             
        if(accNum && balance > 0){
              if( balance > widthAm){
                console.log("Available amount is :"  , balance-widthAm);
                
              }
        }
       }

      
}

/// ============inference in TYPESCRIPT ==============// 

// inference means TS is automatically detect type of variable  // 

const age:number =9;
console.log(typeof age);

const user:{name:string , age :number} ={
     
      name:'visal',
      age:21
}

console.log(user);
