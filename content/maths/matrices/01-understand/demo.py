prices = [[3, 2, 5], [4, 1, 6]]
amounts = [2, 1, 3]
rows = len(prices)
columns = len(prices[0])
print(rows, columns)
print(prices[1][2])
totals = []
for row in prices:
    total = 0
    for price, amount in zip(row, amounts):
        total += price * amount
    totals.append(total)
print(totals)
