def run(mod, case):
    case("overlay_text('ab', 'X Y', -1)", lambda: mod.overlay_text('ab', 'X Y', -1), 'XaY')
    case("overlay_text('ab', ' Z', 4)", lambda: mod.overlay_text('ab', ' Z', 4), 'ab...Z')
    case("overlay_text('', ' x', -3)", lambda: mod.overlay_text('', ' x', -3), '.x')
    case("overlay_text('ab', '', 10)", lambda: mod.overlay_text('ab', '', 10), 'ab')
    case("overlay_text(' a', 'X ', -1)", lambda: mod.overlay_text(' a', 'X ', -1), 'X a')
    case("overlay_text('', '', 7)", lambda: mod.overlay_text('', '', 7), '')
