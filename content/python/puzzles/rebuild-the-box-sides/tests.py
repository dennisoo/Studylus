def run(mod, case):
    case("assign_vertex_labels([1, 2, 3], [3, 0, 4])", lambda: mod.assign_vertex_labels([1, 2, 3], [3, 0, 4]), [1, 2, 3])
    case("assign_vertex_labels([1, 2, 3], [0, 0, 3])", lambda: mod.assign_vertex_labels([1, 2, 3], [0, 0, 3]), [1, 3, 2])
    case("assign_vertex_labels([1, 2, 3], [7, 0, 0])", lambda: mod.assign_vertex_labels([1, 2, 3], [7, 0, 0]), [])
    case("assign_vertex_labels([3, 1, 2], [3, 5, 4])", lambda: mod.assign_vertex_labels([3, 1, 2], [3, 5, 4]), [1, 2, 3])
    case("assign_vertex_labels([1, 2, 3], [3, 5, 7])", lambda: mod.assign_vertex_labels([1, 2, 3], [3, 5, 7]), [])
    case("assign_vertex_labels([1, 2, 3], [3, 4, 0])", lambda: mod.assign_vertex_labels([1, 2, 3], [3, 4, 0]), [2, 1, 3])
    case("assign_vertex_labels([1, 2, 3], [4, 5, 3])", lambda: mod.assign_vertex_labels([1, 2, 3], [4, 5, 3]), [1, 3, 2])
