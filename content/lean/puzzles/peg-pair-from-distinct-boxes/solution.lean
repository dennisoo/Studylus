def pegPair (left right : List (Int × Nat)) (total : Int) : Option (Nat × Nat) := 
  left.zipIdx.findSome? fun ((value,tag),i) =>
    (right.zipIdx.find? (fun ((other,key),_) => value+other == total && tag != key)).map
      (fun (_,j) => (i,j))
