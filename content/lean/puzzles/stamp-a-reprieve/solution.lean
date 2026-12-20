def reprieve (capacity initial : Nat) (events : List (Nat × Nat)) : List Nat := 
  let (_,out) := events.foldl (fun (pending,out) (op,n) =>
    let next := if op == 0 then pending-1 else if op == 1 && pending > 0 then min capacity (pending+1)
      else if op == 2 then min capacity n else pending
    (next,next::out)) (min capacity initial,[])
  out.reverse
