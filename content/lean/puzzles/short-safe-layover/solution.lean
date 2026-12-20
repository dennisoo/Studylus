def briefLayover (choices : List (Nat × Nat × Nat)) (maxWait : List Nat) : Option Nat := 
  let (_,answer) := choices.zipIdx.foldl (fun (best,answer) ((dest,arrive,depart),i) =>
    let wait := depart-arrive
    if depart >= arrive && (maxWait[dest]?).any (wait <= ·) &&
        best.all (wait < ·) then (some wait,some i) else (best,answer))
    ((none : Option Nat),(none : Option Nat))
  answer
