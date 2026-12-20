def frameKit (parts : List (Nat × Nat)) (target : Nat) : Option (Nat × Nat) := 
  let indexed := parts.zipIdx
  let choices := indexed.flatMap fun ((a,brand),i) =>
    indexed.filterMap fun ((b,maker),j) =>
      if a <= target && target <= b && brand != maker then some (b-a,i,j) else none
  let ordered := choices.mergeSort (fun (d,i,j) (e,k,l) =>
    d < e || (d == e && (i < k || (i == k && j <= l))))
  ordered.head?.map (fun (_,i,j) => (i,j))
