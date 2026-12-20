const numbers = [1, 2, 3];
const picked = [];

function choose(position) {
  if (position === numbers.length) {
    console.log(`[${picked.join(", ")}]`);
    return;
  }
  picked.push(numbers[position]);
  choose(position + 1);
  picked.pop();
  choose(position + 1);
}

choose(0);
