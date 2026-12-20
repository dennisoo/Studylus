def badgeReceipts (events : List (Sum (Nat × Nat) Nat)) : List Nat :=
  let rec removeFirst (label : Nat) : List (Nat × Nat) → List (Nat × Nat)
    | [] => []
    | card :: tail => if card.1 == label then tail else card :: removeFirst label tail
  let newestFirst := events.foldl (fun live event =>
    match event with
    | .inl card => card :: live
    | .inr label =>
      match live with
      | a :: b :: rest =>
        if a.1 == label && b.1 == label then b :: rest
        else (removeFirst label live.reverse).reverse
      | _ => removeFirst label live) []
  newestFirst.reverse.map Prod.snd
