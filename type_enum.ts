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




enum Status{
     
    active=1,
    inactive="Inactive",
    pending=0,
    failed="error"
}

const st :Status=Status.inactive;
console.log(st);
