Write `findValue(buckets, key)`. `buckets` is an array of buckets, and each bucket is an array of `[key, value]` pairs. A pair was stored in the bucket with the number `key.length % buckets.length`, the toy rule from the concept lesson.

Return the value stored for `key`, or `undefined` if the key is missing. Look only into the bucket the rule points to. Keys with the same length share a bucket, so compare the keys inside it. A bucket can also be empty.
