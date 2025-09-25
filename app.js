//require('./xyz.js'); //one module to another
//const obj = require('./sum.js');
//const {x, calculateSum} = require('./calculate/sum.js'); // using object destructuring
//import { x, calculateSum } from './calculate/sum.js';
//const {calculateMultiply} = require('./calculate/multiply.js');
const {calculateMultiply, calculateSum} = require('./calculate/index');
const data = require("./data.json");



var name ="Namaste Node JS";

console.log(data);
 
var a=10; 
var b=20;
calculateSum(a,b);
calculateMultiply(a,b);

//console.log(x);
console.log(name);
//console.log(a+b);

//console.log(global); //global object
//saving on github
//console.log(this);//empty object