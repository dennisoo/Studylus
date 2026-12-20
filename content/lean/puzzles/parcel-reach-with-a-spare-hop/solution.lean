def spareHop (heights : List Int) (links : List (Nat × Nat)) (start goal : Nat) : Option Nat := 
  let n := heights.length
  if start >= n || goal >= n then none else
    let outgoing := fun (i,down,spent) =>
      links.filterMap fun (a,b) =>
        if a != i then none else
          match heights[a]?,heights[b]? with
          | some before,some after =>
            let normal := before.natAbs%2 != after.natAbs%2
            if normal || (down && !spent) then
              some (b,decide (after < before),spent || !normal)
            else none
          | _,_ => none
    let rec expand (fuel steps : Nat) (level seen : List (Nat × Bool × Bool)) : Option Nat :=
      match fuel with
      | 0 => none
      | k+1 =>
        if level.any (fun (v,_,_) => v == goal) then some steps
        else
          let reached := ((level.flatMap outgoing).filter (fun s => !seen.contains s)).eraseDups
          if reached.isEmpty then none else expand k (steps+1) reached (seen++reached)
    let seed := (start,false,false)
    expand (4*n+1) 0 [seed] [seed]
