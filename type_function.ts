//-------typescript function ----- // 
 
function add(a:number , b:number):number{
    return a+b;
}


const sub  = function(x:number , y:number):number{
    return x-y;
}

console.log(sub(10,4));

const mul = (a:number , b:number):number => a*b;

console.log(mul(10,20));

const concat = (f:string , s:string='kushwaha')=> `Hello ${f} ${s}`;
console.log(concat("vishal"));
console.log(concat("vishal" , "kumar"));


function logmsg(msg:string) :void {
     console.log("msg logged : " , msg);
}

logmsg("hi Vishal");


function sum(...numbers:number[]):number {
    return numbers.reduce((acc, curr)=> acc+curr , 0);
}

console.log(sum(1,3,4,5,5,6,6));
