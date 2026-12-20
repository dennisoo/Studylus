def receiptsReady (wanted : List Nat) (events : List (Option Nat)) : Bool :=
  let afterReset := ((events.reverse).takeWhile (· != none)).reverse
  let cut := afterReset.foldl (fun (index, stop) event =>
    let unwanted := match event with
      | some label => !wanted.contains label
      | none => false
    (index + 1, if unwanted then index else stop)) (0, afterReset.length)
  wanted.all fun label => (afterReset.take cut.2).contains (some label)
