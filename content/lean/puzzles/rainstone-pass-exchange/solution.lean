def rainstones (board : List (List (Bool × Nat))) (band : Nat) : Option (Nat × Nat) := Id.run do
  let diagonal := board.zipIdx.filterMap fun (line,r) =>
    if r > band then none else (line[band-r]?).map (fun stone => (r,stone))
  let good := fun (tiles : List (Bool × Nat)) =>
    (tiles.zip (tiles.drop 1)).all (fun ((c,h),(d,k)) => c != d && h <= k)
  let rec repair (before tail : List (Bool × Nat)) : Bool :=
    match tail with
    | a :: b :: rest => good (before.reverse ++ b :: a :: rest) || repair (a::before) (b::rest)
    | _ => false
  let mut best : Option (Nat × Nat) := none
  for ((r,_),i) in diagonal.zipIdx do
    for size in (List.range (diagonal.length-i)).map (·+1) do
      let tiles := ((diagonal.drop i).take size).map Prod.snd
      if (good tiles || repair [] tiles) && (best.map Prod.snd).all (fun n => size > n) then
        best := some (r,size)
  return best
