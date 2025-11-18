
// union type conversion intersection to union   //


//  this is Unio type or // 
type  U= {a:number}  | {b : string};  

// this is Union type (AND)  //

type A ={a:number} & {b:string};

type UnionToIntersection<U>=(
    U extends any ? (k:U) => void :never
)  extends (k: infer I) => void ? I :never;

// Example usage
type UnionType = { a: number } | { b: string } | { c: boolean };

type IntersectionType = UnionToIntersection<UnionType>;

// Example object of IntersectionType
const myObject: IntersectionType = {
    a: 42,
    b: "hello",
    c: true
};

console.log(myObject);



///  ----------type-alias in typescript-----------//// 

//// means -> it use to provide different name  of function or objects // 

type name = number | string |boolean;

let tpy :name;

tpy = 1; 
tpy =  'vishal';
tpy= true;


console.log(tpy);


type IdType = number | string;

function showId(id: IdType) {
  console.log("Your ID is:", id);
}

showId(123);      // OK
showId("A22");    // OK
// showId(true);    // not true because type is not defined
