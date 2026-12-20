def run(mod, case):
    case("format_tag('tasks', 3)", lambda: mod.format_tag("tasks", 3), "tasks (3)")
    case("format_tag('tasks', 0)", lambda: mod.format_tag("tasks", 0), "tasks (empty)")
    case("format_tag('bugs', 1)", lambda: mod.format_tag("bugs", 1), "bugs (1)")
