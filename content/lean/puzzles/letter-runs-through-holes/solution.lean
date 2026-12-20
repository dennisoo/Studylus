def matchingTails (board : List (List (Option Char))) : Option (Nat × Nat) := 
  let read := fun (line : List (Option Char)) =>
    let (last,out) := line.foldl (fun (tail,out) item =>
      match item with
      | none => ([],out++tail)
      | some c => ((if tail.length >= 2 then tail.drop 1 else tail)++[c],out)) ([],[])
    out++last
  let rows := (board.map read).zipIdx
  rows.findSome? fun (readout,r) =>
    (rows.find? (fun (other,i) => r < i && readout == other)).map (fun (_,i) => (r,i))
