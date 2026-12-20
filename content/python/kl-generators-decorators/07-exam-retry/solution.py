from functools import wraps


def retry(times):
    def decorator(function):
        @wraps(function)
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return function(*args, **kwargs)
                except ValueError:
                    if attempt == times:
                        raise

        return wrapper

    return decorator
