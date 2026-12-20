def wordCuts (words : List (Nat × Bool)) (flags : Nat) : Option (Nat × Nat) := 
  let length := fun (items : List (Nat × Bool)) => items.foldl (fun n (a,_) => n+a) 0
  let choices := (List.range words.length).filter (· > 0)
  choices.findSome? fun first =>
    (choices.find? fun second =>
      second > first &&
        ((words.drop first).take (second-first)).countP Prod.snd == flags &&
        length (words.take first) == length (words.drop second)).map (first,·)
