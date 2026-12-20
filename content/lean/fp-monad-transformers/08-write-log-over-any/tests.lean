deriving instance BEq for Except

def threeNotes : WithLog (Except String) Nat := do
  note "a"
  note "b"
  note "c"
  pure 3

def tick : StateM Nat Nat := do
  let n <- get
  set (n + 1)
  pure n

def tickTwice : WithLog (StateM Nat) (List Nat) := do
  let a <- tick
  note "tick"
  let b <- tick
  note "tock"
  pure [a, b]

def ticksFrom (start : Nat) : (List Nat × List String) × Nat :=
  tickTwice.run.run start

#eval Studylus.check "(pure 4 : WithLog (Except String) Nat).run" ((pure 4 : WithLog (Except String) Nat).run) (.ok (4, []))
#eval Studylus.check "(note \"hi\" : WithLog (Except String) Unit).run" ((note "hi" : WithLog (Except String) Unit).run) (.ok ((), ["hi"]))
#eval Studylus.check "threeNotes.run" (threeNotes.run) (.ok (3, ["a", "b", "c"]))
#eval Studylus.check "ticksFrom 5" (ticksFrom 5) ((([5, 6], ["tick", "tock"]), 7))
#eval Studylus.check "(halve 12).run" ((halve 12).run) (.ok (6, ["halve 12"]))
#eval Studylus.check "(halve 7).run" ((halve 7).run) (.error "7 is odd")
#eval Studylus.check "(halve 0).run" ((halve 0).run) (.ok (0, ["halve 0"]))
#eval Studylus.check "(halveTimes 2 12).run" ((halveTimes 2 12).run) (.ok (3, ["halve 12", "halve 6"]))
#eval Studylus.check "(halveTimes 0 12).run" ((halveTimes 0 12).run) (.ok (12, []))
#eval Studylus.check "(halveTimes 3 12).run" ((halveTimes 3 12).run) (.error "3 is odd")
#eval Studylus.check "(halveTimes 3 40).run" ((halveTimes 3 40).run) (.ok (5, ["halve 40", "halve 20", "halve 10"]))
