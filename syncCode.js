const fs = require("node:fs");

//Synchronous code => blocking
/*
console.log("Start of the script");
const contents = fs.readFileSync("notes.txt", "utf-8");
console.log('contents of the file: ',contents);
console.log("end of the script");
*/

console.log("start of the script");
fs.readFile("notes.txt", "utf-8", (err, data) => {
    if (err) console.error(err);
    else console.log("contents of file: ", data);
});

console.log('end of the script');