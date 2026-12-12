const fs=require("fs");
console.log("Hello from Node.js!");
const course = "Backend Development";
console.log(course);

const iskudar=require("./mathstest");

console.log(iskudar(5,6));
fs.writeFileSync("test.txt","My Name is Hamse mohamed ahmed ");
console.log("File created successfully");
fs.writeFileSync("test.txt","Qoraalka waa la badala")
