## Finding something without searching everywhere

Imagine a coat check with numbered hooks. If coats hang in random places, finding yours means checking hook after hook. If a fixed rule turns your name into a hook number, the attendant walks straight to the right place.

A **hash map** works the same way. It stores pairs of a **key** and a **value** in a row of **buckets**:

- A **hash function** turns the key into a number. The same key always gives the same number.
- The remainder of that number divided by the bucket count picks the bucket.
- Storing and looking up use the same rule, so a lookup only checks one bucket instead of everything.

## When two keys share a bucket

There are more possible keys than buckets, so two different keys can land in the same one. This is a **collision**, and it is normal. The map stores the key next to its value and compares keys inside the bucket to pick the right pair.

The example uses Python, but the idea is the same in every language. Its rule, the length of the word, is deliberately simple:

```python
buckets = [[], [], [], []]
for word in ["fig", "kiwi", "plum"]:
    buckets[len(word) % 4].append(word)

print(buckets)
```

Output:

```text
[['kiwi', 'plum'], [], [], ['fig']]
```

`kiwi` and `plum` both have four letters, so they collide in bucket `0`.

```figure
{"type":"cells","alt":"Four buckets. Bucket 0 holds kiwi and plum, buckets 1 and 2 are empty, bucket 3 holds fig.","caption":"To find `plum`, only bucket 0 is searched.","rows":[{"label":"bucket 0","items":["kiwi","plum"],"on":[1],"note":"length 4, 4 % 4 = 0"},{"label":"bucket 1","items":[]},{"label":"bucket 2","items":[]},{"label":"bucket 3","items":["fig"],"note":"length 3, 3 % 4 = 3"}]}
```

## Why it is fast

With a good hash function and enough buckets, each bucket stays short. A lookup then takes about the same time for ten entries as for a million: **O(1) on average**. If every key landed in one bucket, the map would be back to searching a list: **O(n) in the worst case**. Real maps add space as they fill up to avoid this.

## Sets: keys without values

A **set** uses the same trick but stores only the keys. It answers one question quickly: *is this in here?* Adding a key that is already there changes nothing, so a set never holds duplicates.
