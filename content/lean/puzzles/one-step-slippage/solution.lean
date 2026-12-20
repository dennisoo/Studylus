def traceSlip (board : List (List Nat)) (trace : List (Nat × Nat)) : List (Option (Nat × Nat)) := 
  let (_,rev) := trace.foldl (fun (last,out) (r,c) =>
    let now := if (board[r]?.bind (fun line => line[c]?)).isSome then some (r,c) else last
    (now, now::out)) (none,[])
  rev.reverse
