incomes = [28000, 35000, None, 52000, 41000, 60000]
known = sorted(value for value in incomes if value is not None)
median = known[len(known) // 2]
filled = [median if value is None else value for value in incomes]
mean = sum(filled) / len(filled)
squares = [(value - mean) ** 2 for value in filled]
spread = (sum(squares) / len(squares)) ** 0.5
scaled = [round((value - mean) / spread, 2) for value in filled]
print(median, scaled)
