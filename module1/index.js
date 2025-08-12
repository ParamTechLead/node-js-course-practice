const mathCalc = require('./math-calc');
console.log(mathCalc.add(5, 3)); // Outputs: 8
console.log(mathCalc.subtract(10, 4)); // Outputs: 6
console.log(mathCalc.multiply(7, 6)); // Outputs: 42
try {
  let res = mathCalc.divide(20, 0); // Outputs: 0
  console.log(res);
} catch (error) {
  console.log("Caught an error: ", error.message); // Outputs: Division by zero is not allowed.
}

// module wrapper
// {
//     function(exports, require, module, __filename, __dirname) {
//         // Your code here
//     }
// }