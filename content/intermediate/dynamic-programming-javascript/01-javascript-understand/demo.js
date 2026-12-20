const rows = 3;
const columns = 4;
const table = Array.from({ length: rows }, () => new Array(columns).fill(1));

for (let row = 1; row < rows; row++) {
  for (let column = 1; column < columns; column++) {
    const above = table[row - 1][column];
    const left = table[row][column - 1];
    table[row][column] = above + left;
  }
}

console.log(table[rows - 1][columns - 1]);
