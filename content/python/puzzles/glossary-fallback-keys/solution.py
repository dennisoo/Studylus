from functools import cache


def fallback_keys(words, glossary):
    dictionary = set(glossary.split(' ')) - {''}
    requests = words.split()
    options = [
        [] if word in dictionary else [
            word[:cut] for cut in range(1, len(word))
            if word[:cut] in dictionary and word[cut:] in dictionary
        ]
        for word in requests
    ]

    def rank(assignment):
        return sum(bool(key) for key in assignment), tuple(map(len, assignment))

    future = [set() for _ in range(len(requests) + 1)]
    for i in range(len(requests) - 1, -1, -1):
        future[i] = future[i + 1].union(options[i])

    @cache
    def best(i, used):
        if i == len(requests):
            return ()
        choices = [('',) + best(i + 1, used & future[i + 1])]
        for key in options[i]:
            if key not in used:
                choices.append((key,) + best(i + 1, (used | {key}) & future[i + 1]))
        return max(choices, key=rank)

    return list(best(0, frozenset()))
