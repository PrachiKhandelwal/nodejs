const fs = require("node:fs");
const content = fs.readFileSync("notes.txt", "utf-8");
console.log(content);

fs.writeFileSync("copy.txt", "I want to write this", "utf-8");
fs.appendFileSync("copy.txt", "add this too", "utf-8");
fs.mkdirSync("test/a/b", { recursive: true });

//delete a folder and its coontent
fs.rmSync("test", { recursive: true});

//delete a file
fs.unlinkSync('copy.txt');