def echoWalk (board : List (List (Nat × Int))) (start : Nat) : Nat := 
  let rec walk (current : List (Nat × Int)) (rest : List (List (Nat × Int)))
      (col : Nat) (delayed : Int) : Nat :=
    match current[col]? with
    | none => 0
    | some (color, nextShift) =>
      match rest with
      | [] => 1
      | next :: tail =>
        let moves := if delayed == 0 then [Int.ofNat col] else [Int.ofNat col, Int.ofNat col + delayed]
        moves.foldl (fun total dest =>
          if dest < 0 then total else
            match next[dest.toNat]? with
            | some (other, _) =>
              if color == other then total else total + walk next tail dest.toNat nextShift
            | none => total) 0
  match board with
  | [] => 0
  | row :: rest => walk row rest start 0
