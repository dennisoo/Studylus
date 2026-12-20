def tuck (row : List (Option Nat)) (holes : List Nat) (left right : Nat) : Option Nat := 
  holes.find? fun i =>
    i > 0 && row[i]? == some none &&
      row[i-1]? == some (some left) && row[i+1]? == some (some right)
