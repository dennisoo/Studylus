def hookedLedge (board : List (List Nat)) : Option (Nat × Nat × Nat) := Id.run do
  let tileAt := fun r c => board[r]?.bind (fun line => line[c]?)
  let mut best : Option (Nat × Nat × Nat) := none
  for (line,r) in board.zipIdx do
    for (low,c) in line.zipIdx do
      if let some height := tileAt (r+1) c then
        if low < height && c > 0 then
          let left := ((line.take c).reverse.takeWhile (· == height)).length
          let right := ((line.drop (c+1)).takeWhile (· == height)).length
          let size := left+right+1
          if left > 0 && right > 0 &&
              (best.all fun (oldR,oldC,oldSize) =>
                size > oldSize || (size == oldSize && (r < oldR || (r == oldR && c-left < oldC)))) then
            best := some (r,c-left,size)
  return best
