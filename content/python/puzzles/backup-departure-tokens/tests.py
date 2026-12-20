def run(mod, case):
    case("service_log('xx..')", lambda: mod.service_log('xx..'), 'AB')
    case("service_log('ax.')", lambda: mod.service_log('ax.'), 'aB')
    case("service_log('abx..')", lambda: mod.service_log('abx..'), 'abA')
    case("service_log('')", lambda: mod.service_log(''), '')
    case("service_log('bx.')", lambda: mod.service_log('bx.'), 'Ab')
    case("service_log('xxa..')", lambda: mod.service_log('xxa..'), 'aBA')
    case("service_log('abx.')", lambda: mod.service_log('abx.'), 'ab')
    case("service_log('x')", lambda: mod.service_log('x'), '')
