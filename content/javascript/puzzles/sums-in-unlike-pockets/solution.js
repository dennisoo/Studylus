function unlikeSeam(values) {
  for (let seam = 2; seam + 1 < values.length; seam += 1) {
    if (values[seam - 1] === values[seam]) continue;
    const difference = values[seam - 2] + values[seam - 1] - values[seam] - values[seam + 1];
    return [seam,Math.sign(difference)];
  }
  return [];
}
