def play {α : Type} (job : StateM Script α) (input output : List String) : α × Script :=
  job.run (Script.mk input output)

def rounds (n : Nat) (input : List String) : Nat × List String :=
  let job : StateT Nat (StateM Script) Unit := addRounds n
  let (((), total), script) := play (job.run 0) input []
  (total, script.output)

#eval Studylus.check "play (Console.say \"c\") [] [\"a\", \"b\"]" (play (Console.say "c") [] ["a", "b"]) (((), Script.mk [] ["a", "b", "c"]))
#eval Studylus.check "play Console.ask [\"x\", \"y\"] []" (play Console.ask ["x", "y"] []) ((some "x", Script.mk ["y"] []))
#eval Studylus.check "play Console.ask [] [\"a\"]" (play Console.ask [] ["a"]) ((none, Script.mk [] ["a"]))
#eval Studylus.check "play (askNumber 2) [\"7\", \"8\"] []" (play (askNumber 2) ["7", "8"] []) ((some 7, Script.mk ["8"] []))
#eval Studylus.check "play (askNumber 3) [\"a\", \"b\", \"5\"] []" (play (askNumber 3) ["a", "b", "5"] []) ((some 5, Script.mk [] ["a is not a number", "b is not a number"]))
#eval Studylus.check "play (askNumber 2) [\"a\", \"b\", \"5\"] []" (play (askNumber 2) ["a", "b", "5"] []) ((none, Script.mk ["5"] ["a is not a number", "b is not a number"]))
#eval Studylus.check "play (askNumber 2) [\"a\"] []" (play (askNumber 2) ["a"] []) ((none, Script.mk [] ["a is not a number"]))
#eval Studylus.check "play (askNumber 0) [\"5\"] []" (play (askNumber 0) ["5"] []) ((none, Script.mk ["5"] []))
#eval Studylus.check "rounds 2 [\"4\", \"8\"]" (rounds 2 ["4", "8"]) ((12, ["total 4", "total 12"]))
#eval Studylus.check "rounds 2 [\"x\", \"y\", \"3\"]" (rounds 2 ["x", "y", "3"]) ((3, ["x is not a number", "y is not a number", "skipped", "total 3"]))
#eval Studylus.check "rounds 3 [\"x\", \"6\"]" (rounds 3 ["x", "6"]) ((6, ["x is not a number", "total 6", "skipped", "skipped"]))
#eval Studylus.check "rounds 0 [\"1\"]" (rounds 0 ["1"]) ((0, []))
