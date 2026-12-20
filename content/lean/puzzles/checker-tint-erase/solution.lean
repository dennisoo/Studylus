def checkerErase (board : List (List Bool)) (odd : Bool) : List (List Bool) := 
  board.zipIdx.map fun (line,r) =>
    line.zipIdx.map fun (tile,c) =>
      let mate := line.length-1-c
      tile && !(mate != c && (r+c)%2 == odd.toNat && line[mate]? == some true)
