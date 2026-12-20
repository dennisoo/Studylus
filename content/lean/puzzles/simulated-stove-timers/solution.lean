def timerBell (left right : Nat) (steps : List (Nat × Nat)) : Option (Nat × String) :=
  let rec advance : Nat -> Nat -> Nat -> List (Nat × Nat) -> Option (Nat × String)
    | _, _, _, [] => none
    | l, r, i, (a, b) :: rest =>
      let hitL := l != 0 && l <= a
      let hitR := r != 0 && r <= b
      if hitL || hitR then some (i, if hitL && hitR then "both" else if hitL then "left" else "right")
      else advance (l - a) (r - b) (i + 1) rest
  advance left right 1 steps
