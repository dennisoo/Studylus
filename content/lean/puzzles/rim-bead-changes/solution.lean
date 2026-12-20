def rimChanges (board : List (List Nat)) : List Nat := 
  let h := board.length
  let w := board.headD [] |>.length
  let middle := (board.drop 1).take (h-2)
  let rim := if h <= 1 then board.headD [] else if w <= 1 then board.filterMap List.head?
    else (board.headD []) ++ middle.filterMap List.getLast? ++
      (board.getLast?.getD []).reverse ++ middle.reverse.filterMap List.head?
  (rim.zip ((rim.getLast?.toList) ++ rim)).zipIdx.filterMap fun ((a,b),i) =>
    if a == b then none else some i
