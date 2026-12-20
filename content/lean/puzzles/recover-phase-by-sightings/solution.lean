def sightPhases (cycle : List Nat) (sightings : List (Nat × Option Nat)) : List Nat := 
  let known := sightings.filterMap (fun (t,v) => v.map (t,·))
  let size := cycle.length
  if size == 0 || !known.any (fun (t,_) =>
      known.any (fun (u,_) => u != t && u%size == t%size)) then [] else
    (List.range size).filter fun offset =>
      known.all (fun (t,v) => cycle[(offset+t)%size]? == some v)
