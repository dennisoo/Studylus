def run(mod, case):
    case("press([0,0,0,3],'abcb')", lambda: mod.press([0,0,0,3],'abcb'), 'acb')
    case("press([0,3],'aa')", lambda: mod.press([0,3],'aa'), 'aa')
    case("press([],'')", lambda: mod.press([],''), '')
    case("press([0,2],'aa')", lambda: mod.press([0,2],'aa'), 'a')
    case("press([0,0,0,1],'caba')", lambda: mod.press([0,0,0,1],'caba'), 'cab')
    case("press([8,8,8],'bab')", lambda: mod.press([8,8,8],'bab'), 'ba')
    case("press([999999999999],'z')", lambda: mod.press([999999999999],'z'), 'z')
    case("press([0,0,3,4],'abab')", lambda: mod.press([0,0,3,4],'abab'), 'abab')
