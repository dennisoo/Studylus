def run(mod, case):
    case("min_caption_lines('a b cccc')", lambda: mod.min_caption_lines('a b cccc'), 2)
    case("min_caption_lines('abcd')", lambda: mod.min_caption_lines('abcd'), -1)
    case("min_caption_lines('a ! b')", lambda: mod.min_caption_lines('a ! b'), 2)
    case("min_caption_lines('')", lambda: mod.min_caption_lines(''), 0)
    case("min_caption_lines('! abcd')", lambda: mod.min_caption_lines('! abcd'), 2)
    case("min_caption_lines('a ! abcdd b')", lambda: mod.min_caption_lines('a ! abcdd b'), 3)
    case("min_caption_lines('a a a dddd')", lambda: mod.min_caption_lines('a a a dddd'), 4)
    case("min_caption_lines('! ! !')", lambda: mod.min_caption_lines('! ! !'), 3)
