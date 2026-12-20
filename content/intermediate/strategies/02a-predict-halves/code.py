def power(base, exponent):
    print(exponent)
    if exponent == 0:
        return 1
    half = power(base, exponent // 2)
    if exponent % 2 == 0:
        return half * half
    return half * half * base


print(power(2, 10))
