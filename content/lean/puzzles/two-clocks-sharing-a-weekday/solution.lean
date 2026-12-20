def weekdayPair (days : List Nat) : Option (Nat × Nat) := 
  days.zipIdx.findSome? fun (a,i) =>
    (days.zipIdx.find? (fun (b,j) => i < j && a%7 == b%7 && a/7 != b/7)).map
      (fun (_,j) => (i,j))
