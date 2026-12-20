const stock = new Map();
stock.set("pen", 3);
stock.set("ink", 5);
stock.set("pen", 7);
console.log(stock.size);
console.log(stock.get("pen"));
