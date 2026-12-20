def run(mod, case):
    case("amend('#A\\nx=1\\nx=')", lambda: mod.amend('#A\nx=1\nx='), 'A:x=')
    case("amend('#B\\ny=2\\n#A')", lambda: mod.amend('#B\ny=2\n#A'), 'B:y=2;A:')
    case("amend('#A\\ny=2\\nx=1')", lambda: mod.amend('#A\ny=2\nx=1'), 'A:y=2,x=1')
    case("amend('#A\\nx=!\\ny=')", lambda: mod.amend('#A\nx=!\ny='), 'A:y=')
    case("amend('x=1')", lambda: mod.amend('x=1'), '')
    case("amend('#A\\ny=0')", lambda: mod.amend('#A\ny=0'), 'A:y=0')
    case("amend('#A\\n#B\\n#A\\nx=')", lambda: mod.amend('#A\n#B\n#A\nx='), 'A:x=;B:')
