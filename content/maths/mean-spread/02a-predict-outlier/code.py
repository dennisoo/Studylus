times = [4, 6, 6, 8, 36]
print(sum(times) / len(times))
print(sorted(times)[len(times) // 2])
times[-1] = 8
print(sum(times) / len(times))
print(sorted(times)[len(times) // 2])
