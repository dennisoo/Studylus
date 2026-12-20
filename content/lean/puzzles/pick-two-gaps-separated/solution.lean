def twoGaps (slots : List Bool) (firstMin secondMin : Nat) : Option (Nat × Nat) := 
  let runs := slots.zipIdx.filterMap fun (taken,i) =>
    if taken || (i > 0 && slots[i-1]? == some false) then none else
      some (i,((slots.drop i).takeWhile not).length)
  runs.zipIdx.findSome? fun ((r,len),i) =>
    if len < firstMin then none else
      ((runs.drop (i+1)).find? (fun p => p.2 >= secondMin)).map (fun p => (r,p.1))
