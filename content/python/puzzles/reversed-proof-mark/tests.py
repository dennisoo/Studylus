def run(mod, case):
    case("decode_proof_marks('x~ab')", lambda: mod.decode_proof_marks('x~ab'), 'xba')
    case("decode_proof_marks('~~~ab')", lambda: mod.decode_proof_marks('~~~ab'), '~ba')
    case("decode_proof_marks('~a~')", lambda: mod.decode_proof_marks('~a~'), '~a~')
    case("decode_proof_marks('')", lambda: mod.decode_proof_marks(''), '')
    case("decode_proof_marks('~~')", lambda: mod.decode_proof_marks('~~'), '~')
    case("decode_proof_marks('~a')", lambda: mod.decode_proof_marks('~a'), '~a')
    case("decode_proof_marks('a~bc~de')", lambda: mod.decode_proof_marks('a~bc~de'), 'acbed')
