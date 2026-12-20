function applyDefaults(records, defaults) {
  return records.map((record) => ({ ...defaults, ...record }));
}
