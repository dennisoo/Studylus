numbers = [1, 2, 3]
picked = []


def choose(position):
    if position == len(numbers):
        print(picked)
        return
    picked.append(numbers[position])
    choose(position + 1)
    picked.pop()
    choose(position + 1)


choose(0)
