import pytest


def parse_age(text):
    age = int(text)
    if age < 0:
        raise ValueError("an age cannot be negative")
    return age


with pytest.raises(ValueError):
    print("A", parse_age("7"))
    print("B", parse_age("-1"))
    print("C", parse_age("9"))
print("D")
