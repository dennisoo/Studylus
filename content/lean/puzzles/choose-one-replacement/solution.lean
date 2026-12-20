def replaceGap (xs : List Nat) (digit : Nat) : Option Nat :=
  let good := fun (ys : List Nat) =>
    (ys.zip (ys.drop 1)).all fun (a, b) => a != b
  (List.range xs.length).find? fun i =>
    xs[i]? != some digit && good (xs.set i digit)
