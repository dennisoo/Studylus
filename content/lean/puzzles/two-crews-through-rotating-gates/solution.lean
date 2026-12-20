def gateMeeting (edges : List (Nat × Nat × Bool × Bool)) (benches : List Nat) (a b limit : Nat) : Option Nat := 
  let step := fun (t : Nat) (states : List (Nat × Option Bool)) =>
    let next : List (Nat × Option Bool) := states.flatMap fun (atStation,_) =>
      let moves := edges.filterMap fun (source,dest,odd,label) =>
        if source == atStation && odd == (t%2==1) then some (dest,some label) else none
      if benches.contains atStation then (atStation,none)::moves else moves
    next.eraseDups
  let rec pursue (t fuel : Nat) (left right : List (Nat × Option Bool)) : Option Nat :=
    match fuel with
    | 0 => none
    | n+1 =>
      let fromA := step t left
      let fromB := step t right
      if fromA.any (fun (station,label) => label.any (fun p => fromB.contains (station,some (!p))))
      then some (t+1) else pursue (t+1) n fromA fromB
  pursue 0 limit [(a,none)] [(b,none)]
