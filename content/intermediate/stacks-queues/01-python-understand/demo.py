from collections import deque

line = deque(["ana", "ben"])
line.append("cy")
served = []
while line:
    name = line.popleft()
    served.append(name)

print(served)
print(served.pop())
print(served[-1])
