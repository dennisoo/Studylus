const m = new Map();
m.set(1, "num");
m.set("1", "str");
console.log(m.size);
console.log(m.get(1), m.get("1"));
