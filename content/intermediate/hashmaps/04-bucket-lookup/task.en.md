A toy hash map stores pairs in `buckets`, a list of lists of `(key, value)` tuples. A key goes into the bucket with the number `len(key) % len(buckets)`, exactly as in the concept lesson.

Write `find_value(buckets, key)` that returns the value stored for `key`, or `None` if the key is not in the map.

Look only in the bucket the rule points to. Two different keys can share a bucket, so compare the keys inside it. A bucket can also be empty.
