import numpy as np

scores = np.array([40, 75, 90, 55])
boosted = scores[scores >= 60] + 5
print(boosted.tolist())
