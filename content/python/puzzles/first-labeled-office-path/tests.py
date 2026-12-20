def run(mod, case):
    case("fewest_sign_steps('ab/cd', 'ad')", lambda: mod.fewest_sign_steps('ab/cd', 'ad'), 2)
    case("fewest_sign_steps('aba', 'aa')", lambda: mod.fewest_sign_steps('aba', 'aa'), 2)
    case("fewest_sign_steps('ab', 'aba')", lambda: mod.fewest_sign_steps('ab', 'aba'), -1)
    case("fewest_sign_steps('', 'a')", lambda: mod.fewest_sign_steps('', 'a'), -1)
    case("fewest_sign_steps('#a', 'a')", lambda: mod.fewest_sign_steps('#a', 'a'), -1)
    case("fewest_sign_steps('ab/cd', 'aba')", lambda: mod.fewest_sign_steps('ab/cd', 'aba'), 4)
    case("fewest_sign_steps('a', 'aa')", lambda: mod.fewest_sign_steps('a', 'aa'), -1)
    case("fewest_sign_steps('a', '')", lambda: mod.fewest_sign_steps('a', ''), 0)
