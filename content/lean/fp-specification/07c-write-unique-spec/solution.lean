def uniqueOk (f : List Nat -> List Nat) (xs : List Nat) : Bool :=
  let r := f xs
  r.all (fun y => r.count y == 1) && xs.all (fun x => r.contains x) && r.isSublist xs
