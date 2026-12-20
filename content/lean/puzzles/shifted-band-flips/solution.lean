def oneInBand (a b low high : Int) (radius : Nat) : Nat :=
  let r : Int := radius
  let size (lo hi : Int) := (min hi r - max lo (-r) + 1).toNat
  let overlap := size (max (low-a) (low-b)) (min (high-a) (high-b))
  size (low-a) (high-a) + size (low-b) (high-b) - 2*overlap
