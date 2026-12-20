from collections import deque

line = deque(["ana", "ben", "cy"])
first = line.popleft()
line.append(first)
print(line.popleft())
print(len(line), line[0])
