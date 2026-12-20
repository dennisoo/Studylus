`collect(log)` takes a parcel desk log. Return the lowercase letters of successful pickups in request order.

- A vertical bar `|` separates minutes, which may be empty. Within each minute, uppercase letters deliver slips, and lowercase letters request pickups. Only English letters occur.
- For each pickup, spend two slips of its letter: one left from an earlier minute and one delivered anywhere in the current minute, even after the request.
- Start with no slips. Process requests in order, including duplicates. A failed request spends nothing. Unused slips carry over to later minutes.
- With no successful requests, return an empty string.
