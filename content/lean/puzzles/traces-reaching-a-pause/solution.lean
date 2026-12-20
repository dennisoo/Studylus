def pauseWitness (traces : List (List (Option Nat))) : Option (Nat × Nat) := 
  traces.zipIdx.findSome? fun (line,r) =>
    let triples := line.zip ((line.drop 1).zip (line.drop 2))
    (triples.findIdx? (fun (a,b,c) => a.isSome && b.isNone && a == c)).map (fun i => (r,i+1))
