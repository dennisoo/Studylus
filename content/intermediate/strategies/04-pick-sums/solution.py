def pick_sums(numbers, target):
    results = []
    picked = []

    def choose(position):
        if position == len(numbers):
            if sum(picked) == target:
                results.append(picked.copy())
            return
        picked.append(numbers[position])
        choose(position + 1)
        picked.pop()
        choose(position + 1)

    choose(0)
    return results
