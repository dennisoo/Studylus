def seamPrice (board : List (List (Nat × Nat))) : Nat := 
  board.foldl (fun n line =>
    (line.zip (line.drop 1)).foldl (fun n ((a,h),(b,k)) =>
      if a != b then n+(max h k-min h k) else n) n) 0
