def prefixInk (goal : Int) (slots : List (Option Int)) : List (Nat × Nat) :=
  let fill := fun (known : Int) (holes : Nat) =>
    let gap := goal - known
    if holes == 0 then if gap == 0 then some 0 else none
    else if gap >= 0 && gap.toNat % holes == 0 then some (gap.toNat / holes) else none
  let rec read (i holes : Nat) (known : Int) : List (Option Int) → List (Nat × Nat)
    | [] => []
    | x :: xs =>
      let h := holes + if x.isNone then 1 else 0
      let k := known + x.getD 0
      let rest := read (i + 1) h k xs
      match fill k h with
      | some v => (i, v) :: rest
      | none => rest
  read 1 0 0 slots
