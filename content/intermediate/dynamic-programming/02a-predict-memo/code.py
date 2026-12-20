memo = {}


def ways(n):
    if n <= 1:
        return 1
    if n in memo:
        print("known", n)
        return memo[n]
    print("calculate", n)
    memo[n] = ways(n - 1) + ways(n - 2)
    return memo[n]


print(ways(5))
