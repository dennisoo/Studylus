from functools import wraps


def never_negative(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        return max(0, function(*args, **kwargs))

    return wrapper
