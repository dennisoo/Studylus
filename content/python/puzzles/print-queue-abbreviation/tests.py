def run(mod, case):
    case("collapse_capital_lines(' A  b ')", lambda: mod.collapse_capital_lines(' A  b '), ' A b ')
    case("collapse_capital_lines('a  B/A  b')", lambda: mod.collapse_capital_lines('a  B/A  b'), 'a  B/A b')
    case("collapse_capital_lines('  /')", lambda: mod.collapse_capital_lines('  /'), '  /')
    case("collapse_capital_lines('')", lambda: mod.collapse_capital_lines(''), '')
    case("collapse_capital_lines('A  B  C')", lambda: mod.collapse_capital_lines('A  B  C'), 'A B C')
    case("collapse_capital_lines(' a  B ')", lambda: mod.collapse_capital_lines(' a  B '), ' a  B ')
    case("collapse_capital_lines('A  ')", lambda: mod.collapse_capital_lines('A  '), 'A  ')
