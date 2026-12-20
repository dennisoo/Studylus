names = ["Ada", "Lin"]
scores = [9, 7]
for pos, name in enumerate(names, start=1):
    print(pos, name)
for name, score in zip(names, scores):
    print(f"{name}={score}")
