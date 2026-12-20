def shout(function):
    print("decorating")

    def wrapper(name):
        return function(name).upper()

    return wrapper


@shout
def greet(name):
    return f"hi {name}"


print("ready")
print(greet("Ada"))
print(greet.__name__)
