def loneCorners (board : List (List Nat)) (marks : List (Nat × Nat)) : List Nat := 
  let tileAt := fun r c => board[r]?.bind (fun line => line[c]?)
  marks.map fun (r,c) =>
    match tileAt r c with
    | none => 0
    | some tint =>
      let rs := if r == 0 then [r] else [r-1,r]
      let cs := if c == 0 then [c] else [c-1,c]
      rs.foldl (fun n u => cs.foldl (fun n v =>
        let window := [tileAt u v,tileAt (u+1) v,tileAt u (v+1),tileAt (u+1) (v+1)]
        if window.all Option.isSome && window.count (some tint) == 1 then n+1 else n) n) 0
