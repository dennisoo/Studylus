const tags = new Set();
tags.add("red");
tags.add("blue");
tags.add("red");
console.log(tags.size);
console.log(tags.has("blue"), tags.has("green"));
