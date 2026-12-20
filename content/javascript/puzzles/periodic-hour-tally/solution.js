function openHours(start, end, days, begin, stop) {
  if (start >= end) return 0;
  const open = (hour) => days[Math.floor(hour / 24) % 7]
    && (begin <= stop ? hour % 24 >= begin && hour % 24 < stop
      : hour % 24 >= begin || hour % 24 < stop);
  const whole = Math.floor((end - start) / 168);
  const hours = (stop - begin + 24) % 24;
  let result = whole * days.filter(Boolean).length * hours;
  for (let hour = start + whole * 168; hour < end; hour++) {
    if (open(hour)) result++;
  }
  return result;
}
