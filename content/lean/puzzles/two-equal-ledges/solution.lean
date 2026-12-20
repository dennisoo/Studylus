def unequalLedges (left right : List (List (Option Nat))) (masked : List Nat) (width : Nat) : Option (Nat × Option Nat × Option Nat) := 
  let visible := fun (board : List (List (Option Nat))) c =>
    board.zipIdx.findSome? fun (line,r) =>
      if masked.contains r then none else (line[c]?).join.map (fun v => (v,r))
  (List.range width).findSome? fun c =>
    let a := visible left c
    let b := visible right c
    if a.map Prod.fst != b.map Prod.fst then some (c,a.map Prod.snd,b.map Prod.snd) else none
