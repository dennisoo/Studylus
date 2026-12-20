function findValue(buckets, key) {
  const bucket = buckets[key.length % buckets.length];
  for (const [storedKey, value] of bucket) {
    if (storedKey === key) {
      return value;
    }
  }
  return undefined;
}
