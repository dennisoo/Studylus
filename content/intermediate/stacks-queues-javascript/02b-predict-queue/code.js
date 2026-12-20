const line = ["ana", "ben", "cy"];
const first = line.shift();
line.push(first);
console.log(line.shift());
console.log(line.length, line[0]);
