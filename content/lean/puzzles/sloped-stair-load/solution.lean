def stairs (board : List (List Nat)) (starts : List (Nat × Nat)) (limit : Nat) : List (Option (Nat × Nat × Nat)) := 
  let climb := fun (start : Nat × Nat) =>
    let rec run (fuel r c : Nat) (up : Bool)
        (last : Option (Nat × Nat × Nat)) : Option (Nat × Nat × Nat) :=
      match fuel with
      | 0 => last
      | n+1 =>
        match board[r]?.bind (fun row => row[c]?) with
        | none => last
        | some h =>
          if h > limit then last else
            let here := some (r,c,h)
            if up && r == 0 then here
            else run n (if up then r-1 else r) (c+1) (!up) here
    let width := board.foldl (fun w line => max w line.length) 0
    run (width + 1) start.1 start.2 false none
  starts.map climb
