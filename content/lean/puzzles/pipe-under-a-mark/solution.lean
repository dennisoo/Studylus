def pipeMatches (board : List (List (Option (Nat × Bool)))) : List (Nat × Nat × Option Nat) := 
  let rec seek (rows : List (List (Option (Nat × Bool)))) (r c want : Nat) : Option Nat :=
    match rows with
    | [] => none
    | line :: rest =>
      match (line[c]?).join with
      | none => none
      | some (v,_) => if v == want then some r else seek rest (r+1) c want
  board.zipIdx.flatMap fun (line,r) =>
    line.zipIdx.filterMap fun (tile,c) =>
      match tile with
      | some (v,true) => some (r,c,seek (board.drop (r+1)) (r+1) c v)
      | _ => none
