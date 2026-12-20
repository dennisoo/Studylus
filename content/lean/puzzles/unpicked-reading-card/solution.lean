def bestReading (offered : List Int) (target forbidden : Int) : Option Int := 
  let distance := fun (x : Int) => (x-target).natAbs
  offered.foldl (fun (best : Option Int) x =>
    if x == forbidden then best else
      match best with
      | none => some x
      | some y => if distance x < distance y then some x else best) none
