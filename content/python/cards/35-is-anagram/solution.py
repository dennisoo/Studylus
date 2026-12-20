def is_anagram(a, b):
    norm = lambda s: sorted(ch for ch in s.lower() if ch != " ")
    return norm(a) == norm(b)
