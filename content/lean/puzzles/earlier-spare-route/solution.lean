def spareLeg (routes : List (List Nat)) (mark : Nat) : Option (Nat × Nat) := 
  routes.zipIdx.findSome? fun (row,r) =>
    (row.zipIdx.find? (fun (v,c) => c > 0 && c+1 < row.length && v == mark)).map
      (fun (_,c) => (r,c))
