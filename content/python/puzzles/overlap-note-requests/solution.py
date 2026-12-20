def bid(text, tags):
    scores = {word: i for i, word in enumerate(tags.split(), 1)}
    ends = [{} for _ in range(len(text) + 1)]
    ends[0][""] = 0
    for i in range(len(text)):
        best = max(ends[i].values(), default=0)
        ends[i + 1][""] = best
        for word, points in scores.items():
            if text.startswith(word, i):
                eligible = [v for prev, v in ends[i].items() if prev != word]
                if eligible:
                    end = ends[i + len(word)]
                    end[word] = max(end.get(word, 0), max(eligible) + points)
    return max(ends[-1].values(), default=0)
