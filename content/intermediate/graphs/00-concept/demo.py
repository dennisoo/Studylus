from collections import deque

graph = {
    "ana": ["ben", "cy"],
    "ben": ["ana", "dia"],
    "cy": ["ana", "dia"],
    "dia": ["ben", "cy", "eli"],
    "eli": ["dia"],
}
queue = deque(["ana"])
seen = {"ana"}
while queue:
    person = queue.popleft()
    print(person)
    for friend in graph[person]:
        if friend not in seen:
            seen.add(friend)
            queue.append(friend)
