function clearDustWindows(last, width, loud, quiet) {
  const floor = Math.floor;
  let count = 0;
  for (let start = 0; start <= last; start += 1) {
    const end = start + width - 1;
    const noisy = floor(end / loud) - floor((start - 1) / loud);
    const softly = floor(end / quiet) - floor((start - 1) / quiet);
    if (noisy === 1 && softly === 0) count += 1;
  }
  return count;
}
