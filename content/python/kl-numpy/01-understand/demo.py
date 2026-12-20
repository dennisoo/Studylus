import numpy as np

temps = np.array([10, 20, 30, 40])
warm = temps[temps >= 20] + 5
window = temps[1:3]
window[0] = 99
print(temps.tolist(), warm.tolist())
