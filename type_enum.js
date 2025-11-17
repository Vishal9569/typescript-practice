"use strict";
//  type_enum in typescript is feature that we will use to deifne list of constant (without change) and give easy name to remember these variable // 
Object.defineProperty(exports, "__esModule", { value: true });
// there are two type of enum  // 
//    -----First is Strings ,
//   ------Second is Number , 
// Numberic enum is defaulty assigned with intial variable value is 0 or after incerment one // 
var directions;
(function (directions) {
    directions[directions["up"] = 0] = "up";
    directions[directions["right"] = 1] = "right";
    directions[directions["left"] = 2] = "left";
    directions[directions["down"] = 3] = "down";
})(directions || (directions = {}));
const num = directions.up;
console.log(num);
console.log(typeof directions);
// string enum // 
var move;
(function (move) {
    move["right"] = "move_right";
    move["left"] = "move_left";
})(move || (move = {}));
const m = move.right;
console.log(m);
console.log(typeof move);
var Status;
(function (Status) {
    Status[Status["active"] = 1] = "active";
    Status["inactive"] = "Inactive";
    Status[Status["pending"] = 0] = "pending";
    Status["failed"] = "error";
})(Status || (Status = {}));
const st = Status.inactive;
console.log(st);
//# sourceMappingURL=type_enum.js.map