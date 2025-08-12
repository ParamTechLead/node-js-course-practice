const fs = require('fs');
const path = require('path');
// create new folder
const newFolderPath = path.join(__dirname, 'new-folder');
if (!fs.existsSync(newFolderPath)) {
  fs.mkdirSync(newFolderPath);
  console.log('New folder created:', newFolderPath);
}

const filePath = path.join(newFolderPath, 'example.js');
// create new file
fs.writeFileSync(filePath, '// This is an example file created by Node.js\nconsole.log("Hello from the new file!");');
console.log('New file created:', filePath);
const fileContent = fs.readFileSync(filePath, 'utf8')
console.log('File Content:', fileContent); // Outputs the content of the new file
fs.appendFileSync(filePath, '\nconsole.log("This is an appended message.");');
console.log('File updated with appended message.');

const asyncFilePath = path.join(newFolderPath, 'async-example.js');
// create new file asynchronously
fs.writeFile(asyncFilePath, '// This is an async example file created by Node.js\nconsole.log("Hello from the async new file!");', (err) => {
  if (err) {
    console.error('Error creating async file:', err);
  } else {
    console.log('Async file created:', asyncFilePath);
  }
});
fs.readFile(asyncFilePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading async file:', err);
  } else {
    console.log('Async File Content:', data); // Outputs the content of the async new file
  }
});