import { next } from "./counter";
import * as again from "./counter";

console.log(next());
console.log(again.next());
console.log("same function:", next === again.next);
