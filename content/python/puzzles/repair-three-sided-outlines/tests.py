def run(mod, case):
    case("slant_frame_count('xx../.xx./..xx')", lambda: mod.slant_frame_count('xx../.xx./..xx'), 1)
    case("slant_frame_count('xx../.x../..xx')", lambda: mod.slant_frame_count('xx../.x../..xx'), 0)
    case("slant_frame_count('xxx../.xxx./..xxx')", lambda: mod.slant_frame_count('xxx../.xxx./..xxx'), 3)
    case("slant_frame_count('')", lambda: mod.slant_frame_count(''), 0)
    case("slant_frame_count('xx/xx')", lambda: mod.slant_frame_count('xx/xx'), 0)
    case("slant_frame_count('xx../..x./..xx')", lambda: mod.slant_frame_count('xx../..x./..xx'), 0)
    case("slant_frame_count('xx.../.xx../..xx./...xx')", lambda: mod.slant_frame_count('xx.../.xx../..xx./...xx'), 3)
    case("slant_frame_count('xx../.xx./..x.')", lambda: mod.slant_frame_count('xx../.xx./..x.'), 0)
