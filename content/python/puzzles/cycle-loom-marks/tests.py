def run(mod, case):
    case("weave([1,1],6)", lambda: mod.weave([1,1],6), 6)
    case("weave([-1,0,1],5)", lambda: mod.weave([-1,0,1],5), 3)
    case("weave([0],0)", lambda: mod.weave([0],0), 0)
    case("weave([1],1000000000000)", lambda: mod.weave([1],1000000000000), 500000000000)
    case("weave([4,0],5)", lambda: mod.weave([4,0],5), 5)
    case("weave([1,0],5)", lambda: mod.weave([1,0],5), 9)
    case("weave([-3,1],4)", lambda: mod.weave([-3,1],4), 3)
    case("weave([0],17)", lambda: mod.weave([0],17), 17)
