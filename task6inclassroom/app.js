//haneen   &&& adla

const fs = require("fs");
const path = require("path");
const curPath = path.join(__dirname, "text");
const { randomInt } = require("crypto");

//Create 3 input files with random content
for (let i = 1; i <= 3; i++) {
  let content = "";
  for (let m = 1; m <= randomInt(15); m++) {
    content += String.fromCharCode(96 + i) + m + "\n";
  }
  fs.writeFileSync(`${curPath}/input${i}.txt`, content, "utf-8");
}

let finalOutput = "";
let index = 0; //the line number to start reading from (initially 0)
let round = 1; //how many lines to take from each file
let count = 0; //counts how many files are already finished

// Continue until all 3 files have no more lines
while (count < 3) {
  for (let i = 1; i <= 3; i++) {
    const textin = fs.readFileSync(`${curPath}/input${i}.txt`, "utf-8"); 
    const arr = textin.split("\n"); // Convert file into array of lines
    if (index < arr.length) {
      const slice = arr.slice(index, index + round);
      finalOutput += slice.join("\n") + "\n";
    } else count++;
  }
  index = index + round; // Move starting index forward for next round
  round++; // Next round will take more lines from each file
}

// Write final result to output.txt
fs.writeFileSync(`${curPath}/output.txt`, finalOutput, "utf-8");
