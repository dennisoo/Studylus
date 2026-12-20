function creditBeyond(count, reserve, cap, rate) {
  const last = Math.min(count, cap - 1);
  return Math.max(0, last - reserve) * rate;
}
