def run(mod, case):
    case("stamp_rotation_log('abc', '>-<')", lambda: mod.stamp_rotation_log('abc', '>-<'), 'bca')
    case("stamp_rotation_log('a', '-b>')", lambda: mod.stamp_rotation_log('a', '-b>'), '.bb')
    case("stamp_rotation_log('', '<a>')", lambda: mod.stamp_rotation_log('', '<a>'), '.aa')
    case("stamp_rotation_log('', '-')", lambda: mod.stamp_rotation_log('', '-'), '.')
    case("stamp_rotation_log('abc', '<-')", lambda: mod.stamp_rotation_log('abc', '<-'), 'ca')
    case("stamp_rotation_log('ab', 'c>')", lambda: mod.stamp_rotation_log('ab', 'c>'), 'ac')
    case("stamp_rotation_log('abc', 'b>')", lambda: mod.stamp_rotation_log('abc', 'b>'), 'ab')
