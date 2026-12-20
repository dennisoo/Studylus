def run(mod, case):
    case("turn_positions('..#.', 'stt')", lambda: mod.turn_positions('..#.', 'stt'), [3, 0])
    case("turn_positions('.#.', 'tts')", lambda: mod.turn_positions('.#.', 'tts'), [-1, -1])
    case("turn_positions('.', 'sst')", lambda: mod.turn_positions('.', 'sst'), [0])
    case("turn_positions('..', '')", lambda: mod.turn_positions('..', ''), [])
    case("turn_positions('...#', 'stt')", lambda: mod.turn_positions('...#', 'stt'), [-1, -1])
    case("turn_positions('#', 'tt')", lambda: mod.turn_positions('#', 'tt'), [-1, -1])
    case("turn_positions('#.', 'st')", lambda: mod.turn_positions('#.', 'st'), [1])
