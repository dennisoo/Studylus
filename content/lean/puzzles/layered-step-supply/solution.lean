def orderTags (red blue budget : Nat) : Nat :=
  let tri (n : Nat) := n*(n+1)/2
  let tet (n : Nat) := n*(n+1)*(n+2)/6
  let corner (dx dy : Nat) :=
    let rows := budget+1-(dx+dy)
    tet rows + dx * tri rows
  corner 0 0 + corner (red+1) (blue+1) - (corner (red+1) 0 + corner 0 (blue+1))
