def joinBatchRows (rows : List (List Nat)) : List Nat :=
  let rec append (remaining : List (List Nat)) (earlier : Option Nat) : List Nat :=
    match remaining with
    | [] => []
    | row :: tail =>
      let part := match row, earlier with
        | _ :: b :: rest, some n => if b == n then b :: rest else row
        | _, _ => row
      part ++ append tail row.getLast?
  append rows none
