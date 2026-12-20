def pairedShelves (rows : List (List (Nat × Nat × Nat))) (budget : Nat) : Option Nat := 
  let choices := rows.zipIdx.flatMap fun (row,i) => row.map (fun entry => (i,entry))
  let scores := choices.flatMap fun (i,a,c,k) =>
    choices.filterMap fun (j,b,d,m) =>
      if i < j && c+d <= budget && k != m then some (a*b) else none
  scores.max?
