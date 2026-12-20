def wetMargins (board : List (List Nat)) : List Nat := 
  board.map fun line =>
    let positives := line.zipIdx.filter (fun (n,_) => n > 0)
    match positives.head?,positives.getLast? with
    | some (a,i),some (b,j) =>
      let left := a*(i+1)
      let right := b*(line.length-j)
      if i == j then max left right else left+right
    | _,_ => 0
