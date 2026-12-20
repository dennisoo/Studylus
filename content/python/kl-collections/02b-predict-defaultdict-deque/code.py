from collections import defaultdict, deque

groups = defaultdict(list)
for name in ["Ada", "Al", "Bob", "Bea"]:
    groups[name[0]].append(name)
window = deque(maxlen=2)
for item in [10, 20, 30]:
    window.append(item)
print(dict(groups))
print(list(window))
