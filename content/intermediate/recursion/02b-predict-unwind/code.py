def trace_calls(n):
    if n <= 1:
        print("base", n)
        return
    print("down", n)
    trace_calls(n - 1)
    print("up", n)


trace_calls(3)
