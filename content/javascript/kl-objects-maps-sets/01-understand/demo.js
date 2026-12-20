const words = ["red", "blue", "red"];
const counts = new Map();
for (const word of words) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}
const unique = new Set(words);
console.log(counts.get("red"), unique.size);
