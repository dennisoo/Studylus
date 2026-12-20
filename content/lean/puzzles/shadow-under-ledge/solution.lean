def shadowCount (board : List (List Nat)) (minimum : Nat) : Nat × Nat := 
  (board.zip (board.drop 1)).foldl (fun totals (first,second) =>
    (first.zip second).foldl (fun (even,odd) (a,b) =>
      if a > b && a-b >= minimum then
        if b%2 == 0 then (even+1,odd) else (even,odd+1)
      else (even,odd)) totals) (0,0)
