const fs = require('fs');
// const a = fs.readFile('file.txt','utf8',(err,data)=>{
//     console.log(err,data)
// })

const a_1 = fs.readFileSync('file.txt')

// console.log(a_1.toString())

// const write = fs.writeFile('file.txt',"Hey, I am Rounak Raj",()=>{
//     console.log("written into the file")
// })

const write = fs.writeFileSync('file.txt',"what do you want from your life ?")
console.log(write)
console.log("finished Reading file")