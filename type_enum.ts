 //  type_enum in typescript is feature that we will use to deifne list of constant (without change) and give easy name to remember these variable // 
 
 // there are two type of enum  // 
//    -----First is Strings ,
//   ------Second is Number , 

// Numberic enum is defaulty assigned with intial variable value is 0 or after incerment one // 
 
enum directions {
      
     up,
     right,
     left,
     down
}

const num: directions = directions.up;
console.log(num);
console.log(typeof directions);



// string enum // 

enum move{
      right='move_right',
      left ='move_left'
}

const m:move = move.right

console.log(m);
console.log(typeof move);



// IN Hetrogeneous enum is support both type eum // 

enum Status{
     
    active=1,
    inactive="Inactive",
    pending=0,
    failed="error"
}

const st :Status=Status.inactive;
console.log(st);


// ---------typescript literal-------  //  
//  typescript literal is allow to developer defined exact value of  variable for the type safety by ensuring all varialbe can hold predefind value of variable /// 


type  api = 'hit' | "miss";

let hit : api;
  hit = 'miss'
console.log(hit);


// numeric literal type //  
 
type rolldice = 1|2|3|4|5|6;

let mo:rolldice
mo = 5 ;  // give error because this is not assignable instead of predefined value; 

mo = 4;  // its assignable because its predefiend //  

function dice():rolldice{
    return 4;
}