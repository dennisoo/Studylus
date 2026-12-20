const items = ["a", "b", "c"];
let summary = "";
for (const [i, item] of items.entries()) {
  summary += `${i}:${item} `;
}
console.log(summary.trimEnd());
