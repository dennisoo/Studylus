def run(mod, case):
    case("is_palindrome('Race car!')", lambda: mod.is_palindrome("Race car!"), True)
    case("is_palindrome('hello')", lambda: mod.is_palindrome("hello"), False)
    case("is_palindrome('')", lambda: mod.is_palindrome(""), True)
