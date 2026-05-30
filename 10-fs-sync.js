const {readFileSync, writeFileSync} = require('fs');
//another way const fs = require('fs') then in another line fs.readFileSync

console.log('start');

const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log(first);
console.log(second);

writeFileSync('./content/result-sync.txt',`Here is the result of creating a file: ${first}, ${second}`, {flag: 'a'});


console.log('done with this task');
console.log('starting next task')