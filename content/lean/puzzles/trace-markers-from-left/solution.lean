def maskLabel (left right : List (Option Nat)) (labels : List (List Nat)) : Option (List Nat) :=
  let fits := fun (mask : List (Option Nat)) (xs : List Nat) =>
    mask.length == xs.length &&
      (mask.zip xs).all (fun (want, n) => want.isNone || want == some n)
  labels.find? fun xs => fits left xs && fits right xs
