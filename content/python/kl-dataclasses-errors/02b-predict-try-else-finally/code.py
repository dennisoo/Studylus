def divide(a: int, b: int) -> str:
    try:
        res = a // b
    except ZeroDivisionError:
        return "err"
    else:
        return f"ok:{res}"
    finally:
        print("done", end=" ")


print(divide(10, 2))
print(divide(10, 0))
