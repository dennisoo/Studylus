def run(mod, case):
    case("most_meetings([[9, 12], [10, 11], [13, 15], [12, 14], [11, 13]])", lambda: mod.most_meetings([[9, 12], [10, 11], [13, 15], [12, 14], [11, 13]]), 3)
    case("most_meetings([])", lambda: mod.most_meetings([]), 0)
    case("most_meetings([[1, 2]])", lambda: mod.most_meetings([[1, 2]]), 1)
    case("most_meetings([[1, 10], [2, 3], [4, 5]])", lambda: mod.most_meetings([[1, 10], [2, 3], [4, 5]]), 2)
    case("most_meetings([[1, 5], [4, 6], [5, 9]])", lambda: mod.most_meetings([[1, 5], [4, 6], [5, 9]]), 2)
    case("most_meetings([[1, 4], [2, 5], [3, 6]])", lambda: mod.most_meetings([[1, 4], [2, 5], [3, 6]]), 1)
    case("most_meetings([[3, 4], [1, 2], [2, 3]])", lambda: mod.most_meetings([[3, 4], [1, 2], [2, 3]]), 3)
    case("most_meetings([[1, 2], [1, 2]])", lambda: mod.most_meetings([[1, 2], [1, 2]]), 1)
    case("most_meetings([[0, 1], [5, 8], [1, 5]])", lambda: mod.most_meetings([[0, 1], [5, 8], [1, 5]]), 3)
    case("most_meetings([[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [1, 3], [1, 3], [3, 5], [5, 7], [5, 7], [5, 7]])", lambda: mod.most_meetings([[0, 2], [2, 4], [4, 6], [6, 8], [1, 3], [1, 3], [1, 3], [3, 5], [5, 7], [5, 7], [5, 7]]), 4)

    def keeps_input():
        value = [[3, 4], [1, 2]]
        result = mod.most_meetings(value)
        return [result, value]

    case("Input stays unchanged", keeps_input, [2, [[3, 4], [1, 2]]])
