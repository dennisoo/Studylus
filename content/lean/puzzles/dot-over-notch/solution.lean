def notchDots (board : List (List Char)) : List (Nat × Nat × Bool) := 
  board.zipIdx.flatMap fun (row, r) =>
    row.zipIdx.filterMap fun (tile, c) =>
      if tile != 'v' then none else
        match (if r == 0 then none else board[r-1]?) >>= (fun line => line[c]?) with
        | none => some (r,c,false)
        | some '.' => some (r,c,true)
        | _ => none
