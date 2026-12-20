def missingCard (known : Int) (count : Nat) (shown : Int) (limit : Nat) : Option (Int × Int) :=
  let n : Int := count
  let l : Int := limit
  let point := shown*n-known
  let low := max (-l) (if shown ≤ 0 then point-(n-1) else point)
  let high := min l (if shown ≥ 0 then point+(n-1) else point)
  if low ≤ high then some (low, high) else none
