function singleStroke(candidates, target, index) {
  if (index >= target.length) {
    return -1;
  }
  const changed = target[index] === "0" ? "1" : "0";
  const required = target.slice(0, index) + changed + target.slice(index + 1);
  return candidates.indexOf(required);
}
