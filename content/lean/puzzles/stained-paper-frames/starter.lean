def stained (board : List (List Nat)) : Nat := 
  let h := board.length
  let w := board.headD [] |>.length
  let tile := fun r c => (board[r]?.getD [])[c]?.getD 0
  let locations := (List.range (h-2)).flatMap fun r =>
    (List.range (w-2)).map fun c => (r,c)
  let frames := locations.filterMap fun (r,c) =>
    let edges := [(0,0),(0,1),(0,2),(1,0),(1,2),(2,0),(2,1),(2,2)]
    if edges.all (fun (dr,dc) => tile (r+dr) (c+dc) == tile r c) then
      some (r,c,tile (r+1) (c+1))
    else none
  frames.zipIdx.foldl (fun total ((r,c,key),i) =>
    total + (frames.drop (i+1)).countP (fun (a,b,value) =>
      key == value && (r+2 <= a || a+2 <= r || c+2 <= b || b+2 <= c))) 0
