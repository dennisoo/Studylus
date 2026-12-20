function traceCalls(n) {
  if (n <= 1) {
    console.log("base", n);
    return;
  }
  console.log("down", n);
  traceCalls(n - 1);
  console.log("up", n);
}

traceCalls(3);
