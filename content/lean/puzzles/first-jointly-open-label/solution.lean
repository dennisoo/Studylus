def openBadge (badges : List (Nat × Nat)) (first second reserved : List Nat) : Option Nat := 
  (badges.find? (fun (day,slot) =>
    first.contains day && second.contains day && !reserved.contains slot)).map Prod.snd
