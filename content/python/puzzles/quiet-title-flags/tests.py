def run(mod, case):
    case("flag('')", lambda: mod.flag(''), '')
    case("flag(':')", lambda: mod.flag(':'), ':|')
    case("flag('::a:b:c')", lambda: mod.flag('::a:b:c'), '::a:|b:c')
    case("flag(':|//:')", lambda: mod.flag(':|//:'), ':||//:|')
    case("flag(':::')", lambda: mod.flag(':::'), ':::')
    case("flag('x:y:z')", lambda: mod.flag('x:y:z'), 'x:|y:z')
    case("flag(':/::/:')", lambda: mod.flag(':/::/:'), ':|/::/:|')
    case("flag('abc/::')", lambda: mod.flag('abc/::'), 'abc/::')
