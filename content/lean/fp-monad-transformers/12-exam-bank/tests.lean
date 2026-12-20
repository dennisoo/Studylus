deriving instance BEq for Except

def start : Accounts := [("ada", 100), ("bob", 20), ("cy", 0)]

#eval Studylus.check "runBank 1 start (do journal \"a\"; journal \"b\")" (runBank 1 start (do journal "a"; journal "b")) ((.ok ((), start), ["a", "b"]))
#eval Studylus.check "runBank 1 start (balance \"bob\")" (runBank 1 start (balance "bob")) ((.ok (20, start), []))
#eval Studylus.check "runBank 1 start (balance \"eve\")" (runBank 1 start (balance "eve")) ((.error "no account eve", []))
#eval Studylus.check "runBank 1 start (setBalance \"bob\" 7)" (runBank 1 start (setBalance "bob" 7)) ((.ok ((), [("ada", 100), ("bob", 7), ("cy", 0)]), []))
#eval Studylus.check "runBank 2 start (transfer \"ada\" \"bob\" 30)" (runBank 2 start (transfer "ada" "bob" 30)) ((.ok ((), [("ada", 68), ("bob", 50), ("cy", 0)]), ["ada -> bob: 30"]))
#eval Studylus.check "runBank 1 start (transfer \"bob\" \"cy\" 19)" (runBank 1 start (transfer "bob" "cy" 19)) ((.ok ((), [("ada", 100), ("bob", 0), ("cy", 19)]), ["bob -> cy: 19"]))
#eval Studylus.check "runBank 1 start (transfer \"bob\" \"cy\" 20)" (runBank 1 start (transfer "bob" "cy" 20)) ((.error "bob has only 20", ["bob -> cy: 20"]))
#eval Studylus.check "runBank 5 start (transfer \"ada\" \"ada\" 10)" (runBank 5 start (transfer "ada" "ada" 10)) ((.ok ((), [("ada", 95), ("bob", 20), ("cy", 0)]), ["ada -> ada: 10"]))
#eval Studylus.check "runBank 1 start (transfer \"ada\" \"eve\" 10)" (runBank 1 start (transfer "ada" "eve" 10)) ((.error "no account eve", ["ada -> eve: 10"]))
#eval Studylus.check "runBank 1 start (transferAll [(\"ada\", \"eve\", 10), (\"bob\", \"cy\", 4)])" (runBank 1 start (transferAll [("ada", "eve", 10), ("bob", "cy", 4)])) ((.ok (1, [("ada", 100), ("bob", 15), ("cy", 4)]), ["ada -> eve: 10", "failed: no account eve", "bob -> cy: 4"]))
#eval Studylus.check "runBank 0 start (transferAll [(\"cy\", \"ada\", 1), (\"ada\", \"cy\", 5), (\"cy\", \"ada\", 1)])" (runBank 0 start (transferAll [("cy", "ada", 1), ("ada", "cy", 5), ("cy", "ada", 1)])) ((.ok (2, [("ada", 96), ("bob", 20), ("cy", 4)]), ["cy -> ada: 1", "failed: cy has only 0", "ada -> cy: 5", "cy -> ada: 1"]))
#eval Studylus.check "runBank 0 start (transferAll [])" (runBank 0 start (transferAll [])) ((.ok (0, start), []))
