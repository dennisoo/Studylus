def run(mod, case):
    case("reverse_list([1, 2, 3])", lambda: mod.reverse_list([1, 2, 3]), [3, 2, 1])
    case("reverse_list([])", lambda: mod.reverse_list([]), [])
    case("reverse_list(['a'])", lambda: mod.reverse_list(["a"]), ["a"])
    def keeps_input():
        original = [10, 20, 30]
        res = mod.reverse_list(original)
        return (res, original)
    case("Original list stays unchanged", keeps_input, ([30, 20, 10], [10, 20, 30]))
