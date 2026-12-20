def hinge (left right : Nat) (marks choices : List Nat) : Option Nat :=
  choices.find? fun x =>
    !marks.any (fun m => x - left <= m && m <= x + right)
