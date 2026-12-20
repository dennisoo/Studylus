def shelfCorrection (first second : Nat × Int × Int) : Int :=
  let rawA := first.2.1 - first.2.2
  let rawB := second.2.1 - second.2.2
  let raws := if first.1 == second.1 then [rawA + rawB] else [rawA, rawB]
  (raws.map (fun x => if x < 0 then 2 * x else x)).sum
