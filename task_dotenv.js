const fs = require('fs');
require('dotenv').config();

const filename = process.env.FILENAME;

const text =
  'Seeing this text in terminal means that this message was successfully delivered to you by dotenv via the txt file.';

fs.writeFileSync(filename, text, 'utf8');

const fileRead = fs.readFileSync(filename, 'utf8');

console.log(
  `You should be able to see the contents of the file "${filename}" below...`,
);
console.log(fileRead);
