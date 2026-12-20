def noteCuts (tokens : List String) (links : List (Nat × Nat)) (groups cap : Nat) : Option Nat :=
  let n := tokens.length
  if groups > n then none else
    let ends := List.range (n+1)
    let costs := ends.map fun b => (links.filter fun edge => edge.1 < b && b <= edge.2).length
    let widths := tokens.foldl (fun (ns : List Nat) w => ((ns.headD 0) + w.length) :: ns) [0]
    let pref := widths.reverse.toArray
    let seed : Array (Option Nat) := (ends.map fun i => if i == 0 then some 0 else none).toArray
    let result := (List.range groups).foldl (fun prev _ =>
      (ends.map fun j =>
        let options := (List.range j).filterMap fun i => do
          if pref[j]! - pref[i]! > cap then none else
            let last ← prev[i]!
            some (last + costs[i]?.getD 0)
        options.min?).toArray) seed
    result[n]!
