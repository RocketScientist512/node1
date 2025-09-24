//require('./xyz.js'); //one module to another
//const obj = require('./sum.js');
//const {x, calculateSum} = require('./sum.js'); // using object destructuring
import { x, calculateSum } from './sum.js';
var name ="Namaste Node JS";

var a=10; 
var b=20;
calculateSum(a,b);

console.log(x);
console.log(name);
//console.log(a+b);

//console.log(global); //global object
//saving on github
//console.log(this);//empty object