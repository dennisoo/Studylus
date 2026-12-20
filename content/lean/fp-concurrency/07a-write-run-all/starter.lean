def startAll {α : Type} (jobs : List (IO α)) : IO (List (Task (Except IO.Error α))) :=
  sorry

def waitAll {α : Type} (tasks : List (Task (Except IO.Error α))) : IO (List (Except IO.Error α)) :=
  sorry

def runAll {α : Type} (jobs : List (IO α)) : IO (List α) :=
  sorry

def runWorking {α : Type} (jobs : List (IO α)) : IO (List α × Nat) :=
  sorry
