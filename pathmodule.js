const path = require('path');

const  a = path.basename('C:\\temp\\myfile.html');
const  a_1 = path.dirname('C:\\temp\\myfile.html');

console.log(a)
console.log(a_1)
const b = path.extname(__filename)
console.log(b,__filename)