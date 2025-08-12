console.log('modele1/wrapper-explore.js loaded');
// module wrapper
console.log('This is a module wrapper example.');
console.log(__filename); // Outputs the current file name
console.log(__dirname); // Outputs the directory name of the current module

module.exports.greet = function(name)  {
  console.log('This is a message from the module wrapper.', name)
}