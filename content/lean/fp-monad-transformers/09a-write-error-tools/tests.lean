deriving instance BEq for Except

abbrev Undo := StateT Nat (Except String)
abbrev Keep := ExceptT String (StateM Nat)
def undo {α : Type} (job : Undo α) (s : Nat) : Except String (α × Nat) := job.run s
def keep {α : Type} (job : Keep α) (s : Nat) : Except String α × Nat := job.run.run s

section
variable {m : Type -> Type} [Monad m] [MonadStateOf Nat m] [MonadExceptOf String m]
def add (n : Nat) : m Nat := do
  set (n + (<- get))
  get
def addThenFail (n : Nat) : m Nat := do
  let now <- add n
  throw s!"failed at {now}"
def drop (n : Nat) : m Unit := do
  let s <- get
  if s < n then throw "not enough"
  set (s - n)
end

#eval Studylus.check "undo (attempt (add 5)) 10" (undo (attempt (add 5)) 10) (.ok (some 15, 15))
#eval Studylus.check "undo (attempt (addThenFail 5)) 10" (undo (attempt (addThenFail 5)) 10) (.ok (none, 10))
#eval Studylus.check "keep (attempt (addThenFail 5)) 10" (keep (attempt (addThenFail 5)) 10) ((.ok none, 15))
#eval Studylus.check "keep (firstOf [addThenFail 1, add 5, add 100]) 10" (keep (firstOf [addThenFail 1, add 5, add 100]) 10) ((.ok 16, 16))
#eval Studylus.check "undo (firstOf [addThenFail 1, add 5, add 100]) 10" (undo (firstOf [addThenFail 1, add 5, add 100]) 10) (.ok (15, 15))
#eval Studylus.check "keep (firstOf [addThenFail 1, addThenFail 2]) 10" (keep (firstOf [addThenFail 1, addThenFail 2]) 10) ((.error "nothing worked", 13))
#eval Studylus.check "undo (firstOf ([] : List (Undo Nat))) 10" (undo (firstOf ([] : List (Undo Nat))) 10) (.error "nothing worked")
#eval Studylus.check "keep (countFailures [drop 1, addThenFail 2 >>= fun _ => pure (), drop 3, drop 50]) 10" (keep (countFailures [drop 1, addThenFail 2 >>= fun _ => pure (), drop 3, drop 50]) 10) ((.ok 2, 8))
#eval Studylus.check "undo (countFailures [drop 4, drop 50, drop 4]) 10" (undo (countFailures [drop 4, drop 50, drop 4]) 10) (.ok (1, 2))
#eval Studylus.check "keep (countFailures ([] : List (Keep Unit))) 3" (keep (countFailures ([] : List (Keep Unit))) 3) ((.ok 0, 3))
#eval Studylus.check "keep (restoring (add 5)) 10" (keep (restoring (add 5)) 10) ((.ok 15, 15))
#eval Studylus.check "keep (restoring (addThenFail 5)) 10" (keep (restoring (addThenFail 5)) 10) ((.error "failed at 15", 10))
#eval Studylus.check "undo (restoring (addThenFail 5)) 10" (undo (restoring (addThenFail 5)) 10) (.error "failed at 15")
#eval Studylus.check "keep (firstOf [restoring (addThenFail 1), add 5]) 10" (keep (firstOf [restoring (addThenFail 1), add 5]) 10) ((.ok 15, 15))
