def sharedArc (size a radiusA b radiusB : Nat) : List Nat :=
  let within := fun center radius i =>
    let distance := if i > center then i - center else center - i
    min distance (size - distance) ≤ radius
  (List.range size).filter (fun i => within a radiusA i && within b radiusB i)
