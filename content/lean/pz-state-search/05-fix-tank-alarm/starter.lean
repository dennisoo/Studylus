def tankAlarm (mark start : Int) (changes : List Int) : Int × Nat :=
  changes.foldl (fun (state : Int × Nat) change =>
    let next := state.1 + change
    let crossed := state.1 <= mark && mark <= next
    (next, if crossed then state.2 + 1 else state.2)) (start, 0)
