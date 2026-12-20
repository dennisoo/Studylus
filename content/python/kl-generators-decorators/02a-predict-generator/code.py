def numbers():
    print("start")
    yield 1
    print("more")
    yield 2


stream = numbers()
print("created")
print(next(stream))
print(list(stream))
print(list(stream))
