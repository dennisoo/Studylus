def glazeLog (width : Nat) (events : List (Bool × Nat × Nat)) : List (List Nat) := 
  let initial := List.replicate width 0
  let (_,_,answers) := events.foldl (fun (current,versions,out) (edit,k,v) =>
    if edit then
      let after := current.zipIdx.map (fun (value,i) => if i == k then v else value)
      (after,versions++[after],out)
    else
      let after := versions[k]?.getD current
      let changed := (current.zip after).zipIdx.filterMap fun ((a,b),i) =>
        if a != b then some i else none
      (after,versions.take (k+1) ++ [after],changed::out)) (initial,[initial],[])
  answers.reverse
