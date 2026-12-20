def bookEdges (left right : List (Nat × Nat × List Nat)) : Option (Nat × Nat) := 
  let ranked := left.zipIdx.flatMap fun ((a,stem,tags),i) =>
    right.zipIdx.filterMap fun ((b,s,other),j) =>
      if s != stem && tags.any other.contains then some (a+b,i,j) else none
  let best := ranked.foldl (fun (old : Option (Nat × Nat × Nat)) (value,i,j) =>
    if old.all (fun (price,_,_) => value < price) then some (value,i,j) else old) none
  best.map (fun (_,i,j) => (i,j))
