def divide(a, b=2):
    return a // b, a % b


q, r = divide(7)
print(q, r)
q2, r2 = divide(b=10, a=105)
print(q2, r2)
