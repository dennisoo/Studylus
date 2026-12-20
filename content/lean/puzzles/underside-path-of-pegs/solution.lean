def undersidePaths (letters : List Char) (edges : List (Nat × Nat)) (pattern : List Char) (starts : List Nat) : List (Option Nat) := 
  let n := letters.length
  let forward := fun i => (edges.filterMap (fun (a,b) => if a == i && b < n then some b else none)).eraseDups
  let backward := fun i => (edges.filterMap (fun (a,b) => if b == i && a < n then some a else none)).eraseDups
  let rec build (tail : List Char) : List (Option Nat × Option Nat) :=
    match tail with
    | [] => List.replicate n (some 0,some 0)
    | label :: rest =>
      let table := build rest
      letters.zipIdx.map fun (given,i) =>
        let cost := if given == label then 0 else 1
        if rest.isEmpty then (some cost,some cost) else
          let moves := forward i
          let notYet := moves.filterMap (fun j => table[j]?.bind Prod.fst)
          let spent := moves.filterMap (fun j => table[j]?.bind Prod.snd)
          let backwardChoices := (backward i).filterMap (fun j => table[j]?.bind Prod.snd)
          ((notYet++backwardChoices).min?.map (·+cost),spent.min?.map (·+cost))
  if pattern.isEmpty then starts.map (fun _ => some 0) else
    let table := build pattern
    starts.map (fun i => table[i]?.bind Prod.fst)
