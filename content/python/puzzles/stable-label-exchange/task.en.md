`mix(labels, edits)` takes integer labels and an even-length list of labels grouped into consecutive pairs. Return the labels after applying each pair in order.

- For each pair, swap the first current occurrence of its left label with the first current occurrence of its right label.
- If a label is absent or the pair names the same label twice, nothing changes.
- Later pairs use the updated positions. Leave every other occurrence in place. Either list may be empty.
