def compassMoves (events : List Nat) : List (Option Bool) := 
  let (_,_,out) := events.foldl (fun (closed,point,out) code =>
    let (sealed,next) :=
      if code == 3 then (false,none) else
      if code == 2 then (true,point) else
      if code <= 1 && !closed then (false,some (code == 1)) else (closed,point)
    (sealed,next,next::out)) (false,none,[])
  out.reverse
