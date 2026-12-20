def run(mod, case):
    case("render_carriage('=a==')", lambda: mod.render_carriage('=a=='), 'aaa')
    case("render_carriage('a/=b')", lambda: mod.render_carriage('a/=b'), 'a/b')
    case("render_carriage('===')", lambda: mod.render_carriage('==='), '')
    case("render_carriage('')", lambda: mod.render_carriage(''), '')
    case("render_carriage('//=a')", lambda: mod.render_carriage('//=a'), '//a')
    case("render_carriage('ab=c')", lambda: mod.render_carriage('ab=c'), 'abbc')
    case("render_carriage('a=/=')", lambda: mod.render_carriage('a=/='), 'aa/')
