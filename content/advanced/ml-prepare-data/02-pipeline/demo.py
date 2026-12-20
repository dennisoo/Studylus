train = [20, 30, 40]
test = [90]
mean = sum(train) / len(train)
spread = (sum((value - mean) ** 2 for value in train) / len(train)) ** 0.5
print("train scaled:", [round((value - mean) / spread, 2) for value in train])
print("test scaled:", [round((value - mean) / spread, 2) for value in test])
leaky_mean = sum(train + test) / len(train + test)
print("mean with a leak:", leaky_mean, "instead of", mean)
