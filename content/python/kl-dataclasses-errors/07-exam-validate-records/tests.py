def run(mod, case):
    case("validate_scores(['Ada:95', 'bad', 'Ben:120', 'Kai:0'])", lambda: mod.validate_scores(["Ada:95", "bad", "Ben:120", "Kai:0"]), [("Ada", 95), ("Kai", 0)])
    case("validate_scores([])", lambda: mod.validate_scores([]), [])
    case("validate_scores([':50', 'Mia:100', 'a:b:10', 'Li:abc', ' Sam : 80 '])", lambda: mod.validate_scores([":50", "Mia:100", "a:b:10", "Li:abc", " Sam : 80 "]), [("Mia", 100), ("Sam", 80)])
