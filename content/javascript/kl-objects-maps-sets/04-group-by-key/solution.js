function groupByKey(items, keyName) {
  const groups = new Map();
  for (const item of items) {
    const key = item[keyName];
    let bucket = groups.get(key);
    if (!bucket) {
      bucket = [];
      groups.set(key, bucket);
    }
    bucket.push(item);
  }
  return groups;
}
