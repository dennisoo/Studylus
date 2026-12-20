def hookedLedge (board : List (List Nat)) : Option (Nat × Nat × Nat) := Id.run do
  let mut best : Option (Nat × Nat × Nat) := none
  for (line,r) in board.zipIdx do
    let below := board[r+1]?.getD []
    for (height,start) in line.zipIdx do
      for size in (List.range (line.length-start-2)).map (·+3) do
        let cells := ((line.drop start).take size).zipIdx
        let unlike := cells.filter (fun (v,_) => v != height)
        if let [(low,i)] := unlike then
          if i > 0 && i < size-1 && low < height && (below[start+i]?).isSome then
            if (best.map (fun (_,_,n) => n)).all (fun n => size > n) then
              best := some (r,start,size)
  return best
