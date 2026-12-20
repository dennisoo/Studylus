def run(mod, case):
    case("make_greeting('Ada')", lambda: mod.make_greeting("Ada"), "Hello, Ada!")
    case("make_greeting('Ada', greeting='Hi')", lambda: mod.make_greeting("Ada", greeting="Hi"), "Hi, Ada!")
