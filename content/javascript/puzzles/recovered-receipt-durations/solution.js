function recoverUnits(units, packs, limit) {
  if (units === 0 || packs === 0) return [];
  const first = Math.ceil(units / packs);
  const last = Math.min(units,Math.floor((units + limit) / packs),
    packs === 1 ? units : Math.floor((units - 1) / (packs - 1)));
  const result = [];
  for (let size = first; size <= last; size += 1) result.push(size);
  return result;
}
