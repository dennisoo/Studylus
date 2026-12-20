def edgeGlass (board : List (List (Option Nat))) : List (List Bool) := 
  board.zipIdx.map fun (line,r) =>
    line.zipIdx.map fun (tile,c) =>
      let above := r > 0 && ((board[r-1]?).bind (fun other => (other[c]?).join)).isSome
      let below := ((board[r+1]?).bind (fun other => (other[c]?).join)).isSome
      tile.isSome && (above || below)
