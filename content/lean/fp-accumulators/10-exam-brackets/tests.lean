#eval Studylus.check "closerOf '('" (closerOf '(') (some ')')
#eval Studylus.check "closerOf '['" (closerOf '[') (some ']')
#eval Studylus.check "closerOf '{'" (closerOf '{') (some '}')
#eval Studylus.check "closerOf ')'" (closerOf ')') (none : Option Char)
#eval Studylus.check "closerOf 'a'" (closerOf 'a') (none : Option Char)
#eval Studylus.check "isCloser ')'" (isCloser ')') true
#eval Studylus.check "isCloser ']'" (isCloser ']') true
#eval Studylus.check "isCloser '}'" (isCloser '}') true
#eval Studylus.check "isCloser '('" (isCloser '(') false
#eval Studylus.check "isCloser 'a'" (isCloser 'a') false
#eval Studylus.check "isCloser ' '" (isCloser ' ') false
#eval Studylus.check "balanced ([] : List Char)" (balanced ([] : List Char)) true
#eval Studylus.check "balanced ['(', ')']" (balanced ['(', ')']) true
#eval Studylus.check "balanced ['[', ']']" (balanced ['[', ']']) true
#eval Studylus.check "balanced ['{', '}']" (balanced ['{', '}']) true
#eval Studylus.check "balanced ['(', '[', ']', '{', '}', ')']" (balanced ['(', '[', ']', '{', '}', ')']) true
#eval Studylus.check "balanced ['(', ']']" (balanced ['(', ']']) false
#eval Studylus.check "balanced [')', '(']" (balanced [')', '(']) false
#eval Studylus.check "balanced ['(', '(']" (balanced ['(', '(']) false
#eval Studylus.check "balanced ['(', '(', ')']" (balanced ['(', '(', ')']) false
#eval Studylus.check "balanced ['(', ')', ')']" (balanced ['(', ')', ')']) false
#eval Studylus.check "balanced ['(', '[', ')', ']']" (balanced ['(', '[', ')', ']']) false
#eval Studylus.check "balanced ['{', '[', '(', ')', '(', ')', ']', '}']" (balanced ['{', '[', '(', ')', '(', ')', ']', '}']) true
#eval Studylus.check "balanced ['a', '(', 'b', ')', 'c']" (balanced ['a', '(', 'b', ')', 'c']) true
#eval Studylus.check "balanced ['(', ')', '(', ')', '(', ')']" (balanced ['(', ')', '(', ')', '(', ')']) true
#eval Studylus.check "balanced ['{', '[', '(']" (balanced ['{', '[', '(']) false
#eval Studylus.check "balanced ['}']" (balanced ['}']) false
#eval Studylus.check "balanced ['(', 'a', ']']" (balanced ['(', 'a', ']']) false
#eval Studylus.check "balanced ['(', '[', '{', '}', ']', ')', '[', ']']" (balanced ['(', '[', '{', '}', ']', ')', '[', ']']) true
#eval Studylus.check "balanced ['x', '(', 'a', '[']" (balanced ['x', '(', 'a', '[']) false
#eval Studylus.check "deepest ([] : List Char)" (deepest ([] : List Char)) (some 0)
#eval Studylus.check "deepest ['(', ')']" (deepest ['(', ')']) (some 1)
#eval Studylus.check "deepest ['[', ']']" (deepest ['[', ']']) (some 1)
#eval Studylus.check "deepest ['{', '}']" (deepest ['{', '}']) (some 1)
#eval Studylus.check "deepest ['(', '[', ']', '{', '}', ')']" (deepest ['(', '[', ']', '{', '}', ')']) (some 2)
#eval Studylus.check "deepest ['(', ']']" (deepest ['(', ']']) (none : Option Nat)
#eval Studylus.check "deepest [')', '(']" (deepest [')', '(']) (none : Option Nat)
#eval Studylus.check "deepest ['(', '(']" (deepest ['(', '(']) (none : Option Nat)
#eval Studylus.check "deepest ['(', '(', ')']" (deepest ['(', '(', ')']) (none : Option Nat)
#eval Studylus.check "deepest ['(', ')', ')']" (deepest ['(', ')', ')']) (none : Option Nat)
#eval Studylus.check "deepest ['(', '[', ')', ']']" (deepest ['(', '[', ')', ']']) (none : Option Nat)
#eval Studylus.check "deepest ['{', '[', '(', ')', '(', ')', ']', '}']" (deepest ['{', '[', '(', ')', '(', ')', ']', '}']) (some 3)
#eval Studylus.check "deepest ['a', '(', 'b', ')', 'c']" (deepest ['a', '(', 'b', ')', 'c']) (some 1)
#eval Studylus.check "deepest ['(', ')', '(', ')', '(', ')']" (deepest ['(', ')', '(', ')', '(', ')']) (some 1)
#eval Studylus.check "deepest ['{', '[', '(']" (deepest ['{', '[', '(']) (none : Option Nat)
#eval Studylus.check "deepest ['}']" (deepest ['}']) (none : Option Nat)
#eval Studylus.check "deepest ['(', 'a', ']']" (deepest ['(', 'a', ']']) (none : Option Nat)
#eval Studylus.check "deepest ['(', '[', '{', '}', ']', ')', '[', ']']" (deepest ['(', '[', '{', '}', ']', ')', '[', ']']) (some 3)
#eval Studylus.check "deepest ['x', '(', 'a', '[']" (deepest ['x', '(', 'a', '[']) (none : Option Nat)
#eval Studylus.check "deepest ['x', '[', '1', ']', '{', '(', ')', '}']" (deepest ['x', '[', '1', ']', '{', '(', ')', '}']) (some 2)
#eval Studylus.check "scan ([] : List Char)" (scan ([] : List Char)) (Result.ok 0)
#eval Studylus.check "scan ['(', ')']" (scan ['(', ')']) (Result.ok 1)
#eval Studylus.check "scan ['[', ']']" (scan ['[', ']']) (Result.ok 1)
#eval Studylus.check "scan ['{', '}']" (scan ['{', '}']) (Result.ok 1)
#eval Studylus.check "scan ['(', '[', ']', '{', '}', ')']" (scan ['(', '[', ']', '{', '}', ')']) (Result.ok 2)
#eval Studylus.check "scan ['(', ']']" (scan ['(', ']']) (Result.wrongCloser 1)
#eval Studylus.check "scan [')', '(']" (scan [')', '(']) (Result.wrongCloser 0)
#eval Studylus.check "scan ['(', '(']" (scan ['(', '(']) (Result.unclosed 1)
#eval Studylus.check "scan ['(', '(', ')']" (scan ['(', '(', ')']) (Result.unclosed 0)
#eval Studylus.check "scan ['(', ')', ')']" (scan ['(', ')', ')']) (Result.wrongCloser 2)
#eval Studylus.check "scan ['(', '[', ')', ']']" (scan ['(', '[', ')', ']']) (Result.wrongCloser 2)
#eval Studylus.check "scan ['{', '[', '(', ')', '(', ')', ']', '}']" (scan ['{', '[', '(', ')', '(', ')', ']', '}']) (Result.ok 3)
#eval Studylus.check "scan ['a', '(', 'b', ')', 'c']" (scan ['a', '(', 'b', ')', 'c']) (Result.ok 1)
#eval Studylus.check "scan ['(', ')', '(', ')', '(', ')']" (scan ['(', ')', '(', ')', '(', ')']) (Result.ok 1)
#eval Studylus.check "scan ['{', '[', '(']" (scan ['{', '[', '(']) (Result.unclosed 2)
#eval Studylus.check "scan ['}']" (scan ['}']) (Result.wrongCloser 0)
#eval Studylus.check "scan ['(', 'a', ']']" (scan ['(', 'a', ']']) (Result.wrongCloser 2)
#eval Studylus.check "scan ['(', '[', '{', '}', ']', ')', '[', ']']" (scan ['(', '[', '{', '}', ']', ')', '[', ']']) (Result.ok 3)
#eval Studylus.check "scan ['x', '(', 'a', '[']" (scan ['x', '(', 'a', '[']) (Result.unclosed 3)
#eval Studylus.check "scan (List.replicate 100000 '(' ++ List.replicate 100000 ')')" (scan (List.replicate 100000 '(' ++ List.replicate 100000 ')')) (Result.ok 100000)
#eval Studylus.check "deepest (List.replicate 100000 '(' ++ List.replicate 100000 ')')" (deepest (List.replicate 100000 '(' ++ List.replicate 100000 ')')) (some 100000)
#eval Studylus.check "balanced ((List.replicate 100000 '(').map (fun _ => '[') ++ List.replicate 100000 ']')" (balanced ((List.replicate 100000 '(').map (fun _ => '[') ++ List.replicate 100000 ']')) true
#eval Studylus.check "scan (List.replicate 200000 '(')" (scan (List.replicate 200000 '(')) (Result.unclosed 199999)
#eval Studylus.check "scan (List.replicate 100000 '(' ++ [']'])" (scan (List.replicate 100000 '(' ++ [']'])) (Result.wrongCloser 100000)
#eval Studylus.check "deepest (List.replicate 100000 '(' ++ ['x'])" (deepest (List.replicate 100000 '(' ++ ['x'])) (none : Option Nat)
