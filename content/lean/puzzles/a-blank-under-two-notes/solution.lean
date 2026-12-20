def blankHint (strip : List (Option Nat)) (value : Nat) : Option (Option Nat) := 
  let good := strip.zipIdx.filterMap fun (cell,i) =>
    if i == 0 || cell.isSome then none else
      match (strip[i-1]?).join,(strip[i+1]?).join with
      | some a,some b => if (a == value) != (b == value) then some i else none
      | _,_ => none
  match good with
  | [] => none
  | [i] => some (some i)
  | _ => some none
