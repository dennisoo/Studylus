from collections import deque

stack = []
queue = deque()
for job in ["A", "B", "C"]:
    stack.append(job)
    queue.append(job)

while stack:
    print("stack gives", stack.pop())
while queue:
    print("queue gives", queue.popleft())
