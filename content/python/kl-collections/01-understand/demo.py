from collections import Counter, defaultdict, deque

words = ["py", "go", "py", "rs"]
counts = Counter(words)
by_len = defaultdict(list)
for word in ["py", "go", "rust"]:
    by_len[len(word)].append(word)
recent = deque(maxlen=2)
for item in ["a", "b", "c"]:
    recent.append(item)
print(counts["py"], counts["missing"], dict(by_len), list(recent))
