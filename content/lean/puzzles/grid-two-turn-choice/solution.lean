def openBend (start finish : Nat × Nat) (shut : List (Nat × Nat)) : List (Nat × Nat) :=
  if start.1 == finish.1 || start.2 == finish.2 then [] else
    let bends := [(finish.1, start.2), (start.1, finish.2)]
    (bends.find? fun p => !shut.contains p).toList
