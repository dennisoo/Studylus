def recover (board : List (List (Option Nat))) (rowSums colSums : List Nat) : Option (Nat × Nat × Nat) := 
  let h := board.length
  let w := board.headD [] |>.length
  let tiles := board.zipIdx.flatMap fun (line,r) =>
    line.zipIdx.map (fun (item,c) => (r,c,item))
  match tiles.filter (fun (_,_,v) => v.isNone) with
  | [(r,c,_)] =>
    let knownRow := (board[r]?.getD []).foldl (fun n v => n + v.getD 0) 0
    let claimed := rowSums[r]?.getD 0
    if claimed < knownRow then none else
      let value := claimed - knownRow
      let grid := tiles.map fun (a,b,item) => (a,b,item.getD value)
      let sums := fun (size : Nat) (key : Nat → Nat → Nat) =>
        (List.range size).map fun i =>
          grid.foldl (fun n (a,b,v) => if key a b == i then n+v else n) 0
      if sums h (fun a _ => a) == rowSums &&
         sums w (fun a b => (a+b)%w) == colSums then some (r,c,value) else none
  | _ => none
