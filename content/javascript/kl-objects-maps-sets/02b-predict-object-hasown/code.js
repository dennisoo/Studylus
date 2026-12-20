const obj = { count: 0 };
console.log("toString" in obj);
console.log(Object.hasOwn(obj, "toString"));
console.log(Object.hasOwn(obj, "count"));
