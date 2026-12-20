def repaint (board : List (List Nat)) (old fresh : Nat) : List (List Nat) := 
  board.map fun line =>
    line.zipIdx.map fun (v,c) =>
      if v == old && (c == 0 || line[c-1]? != some old) && line[c+1]? != some old
      then fresh else v
