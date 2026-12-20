def run(mod, case):
    case("format_line('read')", lambda: mod.format_line("read"), "- read")
    case("format_line('warn', prefix='! ', suffix='!')", lambda: mod.format_line("warn", prefix="! ", suffix="!"), "! warn!")
    case("format_line('ok', suffix='.')", lambda: mod.format_line("ok", suffix="."), "- ok.")
