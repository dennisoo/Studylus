import numpy as np

a = np.array([10, 20, 30, 40])
view = a[1:3]
view[0] = 99
print(a.tolist())
