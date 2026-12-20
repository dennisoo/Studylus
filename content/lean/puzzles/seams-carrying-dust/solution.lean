def dustSeams (board : List (List (Option Nat))) : List Nat := 
  let dusty := fun (a,b) => a.isSome && b.isSome && a != (b : Option Nat)
  (board.zip (board.drop 1)).map fun (upper,lower) =>
    let (run,total) := (upper.zip lower).foldl (fun (run,total) pair =>
      if dusty pair then (run+1,total) else (0,total+if run%2 == 1 then run else 0)) (0,0)
    total + if run%2 == 1 then run else 0
