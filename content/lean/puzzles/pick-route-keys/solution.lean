def routeKeys (keys : Nat) (stages : List (List (String × Bool))) : Option (List String) :=
  let rec seek (left : Nat) : List (List (String × Bool)) -> Option (List String)
    | [] => if left == 0 then some [] else none
    | options :: rest =>
      options.findSome? fun (label, paid) =>
        if paid && left == 0 then none
        else (seek (if paid then left - 1 else left) rest).map (label :: ·)
  seek keys stages
