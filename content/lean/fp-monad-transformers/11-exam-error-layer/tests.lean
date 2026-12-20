deriving instance BEq for Except

abbrev Job := WithError String (StateM (List String))

def say (text : String) : StateM (List String) Unit := modify (fun log => log ++ [text])

def small (n : Nat) : Job Nat := do
  say s!"got {n}"
  if n > 20 then WithError.fail s!"{n} is too big" else pure (n * 2)

def backup (e : String) : Job Nat := do
  say s!"handled: {e}"
  pure 0

def checkItem (n : Nat) : Job Unit := do
  let _ <- small n
  pure ()

def logged {α : Type} (job : Job α) : Except String α × List String := job.run.run []

def failuresOf (items : List Nat) : List String × List String := (failures checkItem items).run []

#eval Studylus.check "logged (pure 3 : Job Nat)" (logged (pure 3 : Job Nat)) ((.ok 3, []))
#eval Studylus.check "logged (WithError.fail \"no\" : Job Nat)" (logged (WithError.fail "no" : Job Nat)) ((.error "no", []))
#eval Studylus.check "logged (small 4)" (logged (small 4)) ((.ok 8, ["got 4"]))
#eval Studylus.check "logged (small 40)" (logged (small 40)) ((.error "40 is too big", ["got 40"]))
#eval Studylus.check "logged (do let a <- small 1; small a)" (logged (do let a <- small 1; small a)) ((.ok 4, ["got 1", "got 2"]))
#eval Studylus.check "logged (do let a <- small 40; small a)" (logged (do let a <- small 40; small a)) ((.error "40 is too big", ["got 40"]))
#eval Studylus.check "logged (recover (small 4) backup)" (logged (recover (small 4) backup)) ((.ok 8, ["got 4"]))
#eval Studylus.check "logged (recover (small 40) backup)" (logged (recover (small 40) backup)) ((.ok 0, ["got 40", "handled: 40 is too big"]))
#eval Studylus.check "logged (recover (small 40) (fun e => WithError.fail (e ++ \"!\")))" (logged (recover (small 40) (fun e => WithError.fail (e ++ "!")))) ((.error "40 is too big!", ["got 40"]))
#eval Studylus.check "logged (always (small 4) (say \"bye\"))" (logged (always (small 4) (say "bye"))) ((.ok 8, ["got 4", "bye"]))
#eval Studylus.check "logged (always (small 40) (say \"bye\"))" (logged (always (small 40) (say "bye"))) ((.error "40 is too big", ["got 40", "bye"]))
#eval Studylus.check "failuresOf [3, 50, 4, 60]" (failuresOf [3, 50, 4, 60]) ((["50 is too big", "60 is too big"], ["got 3", "got 50", "got 4", "got 60"]))
#eval Studylus.check "failuresOf [3, 4]" (failuresOf [3, 4]) (([], ["got 3", "got 4"]))
#eval Studylus.check "failuresOf []" (failuresOf []) (([], []))
