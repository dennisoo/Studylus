import matplotlib.pyplot as plt

values = [1, 2, 4, 5, 8, 8, 10, 10, 3]
fig, ax = plt.subplots()
counts, edges, _ = ax.hist(values, bins=[0, 4, 8, 10])
print([int(c) for c in counts])
print(edges.tolist())
