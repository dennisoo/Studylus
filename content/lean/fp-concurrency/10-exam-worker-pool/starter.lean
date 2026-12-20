def takeNext {β : Type} (queue : IO.Ref (List β)) : IO (Option β) :=
  sorry

def attempt {α : Type} (job : IO α) : IO (Except String α) :=
  sorry

partial def worker {α : Type} (queue : IO.Ref (List (Nat × IO α)))
    (results : IO.Ref (List (Nat × Except String α))) : IO Unit :=
  sorry

def runPool {α : Type} (workers : Nat) (jobs : List (IO α)) : IO (List (Except String α)) :=
  sorry
