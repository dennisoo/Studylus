def run(mod, case):
    case("missing_box_indices(['a', '', 'bb'])", lambda: mod.missing_box_indices(['a', '', 'bb']), [1])
    case("missing_box_indices(['a', '', 'b'])", lambda: mod.missing_box_indices(['a', '', 'b']), [])
    case("missing_box_indices(['b', '', 'b'])", lambda: mod.missing_box_indices(['b', '', 'b']), [1])
    case("missing_box_indices(['', 'a', ''])", lambda: mod.missing_box_indices(['', 'a', '']), [])
    case("missing_box_indices(['bb', '', 'a'])", lambda: mod.missing_box_indices(['bb', '', 'a']), [])
    case("missing_box_indices(['a', '', '', 'b'])", lambda: mod.missing_box_indices(['a', '', '', 'b']), [])
