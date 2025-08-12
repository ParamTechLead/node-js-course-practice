const path = require('path');
const filePath = path.join(__dirname, 'module1', 'math-calc.js');
console.log('File Path:', filePath); // Outputs the absolute path to math-calc.js
console.log('Directory Name:', path.dirname(__filename)); // Outputs the directory name of the current module
console.log('File Name:', path.basename(__filename)); // Outputs the file name of math-calc.js
console.log('File Extension:', path.extname(__filename)); // Outputs the file extension of math-calc.js

const joinedPath = path.join('users', 'module1', 'wrapper-demo.js');
console.log('Joined Path:', joinedPath); // Outputs the joined path to wrapper-demo.js
const resolvedPath = path.resolve('users', 'module1', 'wrapper-demo.js');
console.log('Resolved Path:', resolvedPath); // Outputs the absolute path to wrapper-demo.js
const normalizedPath = path.normalize('/users//module1/../wrapper-demo.js');
console.log('Normalized Path:', normalizedPath); // Outputs the normalized path to wrapper-demo.js