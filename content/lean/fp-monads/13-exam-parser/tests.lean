def headLen : Parser Nat :=
  Parser.mk (fun input =>
    match input with
    | [] => none
    | _ :: rest => some (rest.length, rest))

def pairOf : Parser (Char × Char) := do
  let a <- item
  let b <- item
  pure (a, b)

#eval Studylus.check "(headLen >>= fun a => headLen >>= fun b => pure (a, b)).run \"abcd\".toList" ((headLen >>= fun a => headLen >>= fun b => pure (a, b)).run "abcd".toList) (some ((3, 2), ['c', 'd']))
#eval Studylus.check "(headLen >>= fun _ => headLen).run \"a\".toList" ((headLen >>= fun _ => headLen).run "a".toList) (none)
#eval Studylus.check "(item >>= pure).run \"abc\".toList" ((item >>= pure).run "abc".toList) (some ('a', ['b', 'c']))
#eval Studylus.check "(sat Char.isDigit).run \"7x\".toList" ((sat Char.isDigit).run "7x".toList) (some ('7', ['x']))
#eval Studylus.check "(sat Char.isDigit).run \"x7\".toList" ((sat Char.isDigit).run "x7".toList) (none)
#eval Studylus.check "(orElse (char 'a') (char 'b')).run \"bc\".toList" ((orElse (char 'a') (char 'b')).run "bc".toList) (some ('b', ['c']))
#eval Studylus.check "(orElse (item >>= fun _ => char 'z') (char 'a')).run \"ab\".toList" ((orElse (item >>= fun _ => char 'z') (char 'a')).run "ab".toList) (some ('a', ['b']))
#eval Studylus.check "(manyN 2 (char 'a')).run \"aaaa\".toList" ((manyN 2 (char 'a')).run "aaaa".toList) (some (['a', 'a'], ['a', 'a']))
#eval Studylus.check "(many (char 'a')).run \"aaab\".toList" ((many (char 'a')).run "aaab".toList) (some (['a', 'a', 'a'], ['b']))
#eval Studylus.check "(many (char 'a')).run \"b\".toList" ((many (char 'a')).run "b".toList) (some ([], ['b']))
#eval Studylus.check "(many pairOf).run \"abcde\".toList" ((many pairOf).run "abcde".toList) (some ([('a', 'b'), ('c', 'd')], ['e']))
#eval Studylus.check "(many (char 'a')).run (List.replicate 20 'a')" ((many (char 'a')).run (List.replicate 20 'a')) (some (List.replicate 20 'a', []))
#eval Studylus.check "digit.run \"7a\".toList" (digit.run "7a".toList) (some (7, ['a']))
#eval Studylus.check "number.run \"123abc\".toList" (number.run "123abc".toList) (some (123, ['a', 'b', 'c']))
#eval Studylus.check "number.run \"007\".toList" (number.run "007".toList) (some (7, []))
#eval Studylus.check "number.run \"x1\".toList" (number.run "x1".toList) (none)
#eval Studylus.check "numberList.run \"[1,22,3]\".toList" (numberList.run "[1,22,3]".toList) (some ([1, 22, 3], []))
#eval Studylus.check "numberList.run \"[]\".toList" (numberList.run "[]".toList) (some ([], []))
#eval Studylus.check "numberList.run \"[7]rest\".toList" (numberList.run "[7]rest".toList) (some ([7], ['r', 'e', 's', 't']))
#eval Studylus.check "numberList.run \"[1,]\".toList" (numberList.run "[1,]".toList) (none)
#eval Studylus.check "numberList.run \"[,1]\".toList" (numberList.run "[,1]".toList) (none)
#eval Studylus.check "numberList.run \"[1,2\".toList" (numberList.run "[1,2".toList) (none)
#eval Studylus.check "parseNumbers \"[1,22,3]\"" (parseNumbers "[1,22,3]") (some [1, 22, 3])
#eval Studylus.check "parseNumbers \"[]\"" (parseNumbers "[]") (some [])
#eval Studylus.check "parseNumbers \"[1,22,3]x\"" (parseNumbers "[1,22,3]x") (none)
#eval Studylus.check "parseNumbers \"\"" (parseNumbers "") (none)
