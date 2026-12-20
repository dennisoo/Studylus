words = ["fig", "plum", "fig", "kiwi", "fig"]
counts = {}
seen = set()
for word in words:
    counts[word] = counts.get(word, 0) + 1
    seen.add(word)

print(counts)
print(len(seen))
print("plum" in seen)
