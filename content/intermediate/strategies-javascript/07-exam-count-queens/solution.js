function countQueens(n) {
  const columns = [];

  function safe(column) {
    const row = columns.length;
    for (const [otherRow, other] of columns.entries()) {
      if (other === column || Math.abs(other - column) === row - otherRow) {
        return false;
      }
    }
    return true;
  }

  function place() {
    if (columns.length === n) {
      return 1;
    }
    let count = 0;
    for (let column = 0; column < n; column++) {
      if (safe(column)) {
        columns.push(column);
        count += place();
        columns.pop();
      }
    }
    return count;
  }

  return place();
}
