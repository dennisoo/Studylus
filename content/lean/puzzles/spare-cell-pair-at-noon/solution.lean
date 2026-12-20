def freeSeats (board : List (List Bool)) (distance low high : Nat) : Option (Nat × Nat × Nat) := 
  if distance == 0 then none else
    board.zipIdx.findSome? fun (row,r) =>
      (row.zipIdx.find? (fun (first,c) =>
        let inside := ((row.drop (c+1)).take (distance-1)).count true
        !first && row[c+distance]? == some false && low <= inside && inside <= high)).map
        (fun (_,c) => (r,c,c+distance))
