const line = ["ana", "ben"];
line.push("cy");
const served = [];
while (line.length > 0) {
  const name = line.shift();
  served.push(name);
}

console.log(served.join(", "));
console.log(served.pop());
console.log(served.at(-1));
