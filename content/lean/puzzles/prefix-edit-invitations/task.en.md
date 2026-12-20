Given names and requests, `inviteCounts names requests` returns one count per request in order.
- Start with an empty prefix. Each request gives text to append to the prefix and an exact name length for this request only.
- Count original names that start with the whole current prefix and have the requested length. Compare characters exactly. Duplicate names count separately.
- Empty text leaves the prefix unchanged. Empty names may match. No requests gives an empty list.
- There are at most 20,000 names and 20,000 requests. Each name and the whole joined prefix have at most 80 Unicode characters.
