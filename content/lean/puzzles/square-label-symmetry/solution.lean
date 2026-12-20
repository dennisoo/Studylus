def oneInk (board : List (List Nat)) : Bool :=
  if !board.all (fun row => row.length == board.length) then false else
    let cells := board.flatten
    let trouble := (cells.zip cells.reverse).filter (fun (a,b) => a != 0 && b != 0 && a != b)
    match trouble.head? with
    | none => true
    | some (a,b) =>
      [a,b].any fun color => trouble.all fun (u,v) => u == color || v == color
