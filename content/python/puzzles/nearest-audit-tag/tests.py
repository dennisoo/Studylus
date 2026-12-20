def run(mod, case):
    case("audit_tag_gaps([1, 2, 1])", lambda: mod.audit_tag_gaps([1, 2, 1]), [2])
    case("audit_tag_gaps([1, 1, 2, 1])", lambda: mod.audit_tag_gaps([1, 1, 2, 1]), [2])
    case("audit_tag_gaps([])", lambda: mod.audit_tag_gaps([]), [])
    case("audit_tag_gaps([1, 1])", lambda: mod.audit_tag_gaps([1, 1]), [])
    case("audit_tag_gaps([1, 2, 2, 1])", lambda: mod.audit_tag_gaps([1, 2, 2, 1]), [3])
    case("audit_tag_gaps([1, 2, 1, 2])", lambda: mod.audit_tag_gaps([1, 2, 1, 2]), [2, 2])
    case("audit_tag_gaps([1, 2, 1, 1])", lambda: mod.audit_tag_gaps([1, 2, 1, 1]), [2])
