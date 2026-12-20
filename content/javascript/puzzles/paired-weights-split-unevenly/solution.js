function splitPaired(weight, first, second, multiple) {
  let copies = Math.floor(weight / (first + second));
  while (copies * second % multiple !== 0) {
    copies -= 1;
  }
  return [copies * first, weight - copies * (first + second)];
}
