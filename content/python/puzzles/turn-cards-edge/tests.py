def run(mod, case):
    case("return_turn(4,[4,-1])", lambda: mod.return_turn(4,[4,-1]), 2)
    case("return_turn(3,[1,-1,0])", lambda: mod.return_turn(3,[1,-1,0]), 0)
    case("return_turn(2,[])", lambda: mod.return_turn(2,[]), 0)
    case("return_turn(5,[-1,1])", lambda: mod.return_turn(5,[-1,1]), 2)
    case("return_turn(3,[7,-1,-1])", lambda: mod.return_turn(3,[7,-1,-1]), 3)
    case("return_turn(4,[-9,0,-1])", lambda: mod.return_turn(4,[-9,0,-1]), 0)
    case("return_turn(5,[2,-1,4])", lambda: mod.return_turn(5,[2,-1,4]), 0)
