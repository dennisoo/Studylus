def cartonLabels (bound base maxInk : Nat) : Nat := Id.run do
  if bound == 0 then return 0
  let rec digits (fuel n : Nat) : List Nat :=
    match fuel with
    | 0 => []
    | fuel + 1 => if n == 0 then [] else (n % base) :: digits fuel (n / base)
  let upper := (digits 20 (bound - 1)).reverse
  let ink := min maxInk upper.length
  let offset := fun used previous tight => (used * (base + 1) + previous) * 2 + tight
  let span := (ink + 1) * (base + 1) * 2
  let mut states := (Array.replicate span 0).set! (offset 0 base 1) 1
  for ceiling in upper do
    let mut next := Array.replicate span 0
    for used in [:ink + 1] do
      for previous in [:base + 1] do
        for tight in [:2] do
          let count := states[offset used previous tight]!
          let maximum := if tight == 1 then ceiling else base - 1
          if count > 0 then
            for digit in [:maximum + 1] do
              let spent := used + if digit == 0 then 0 else 1
              if spent ≤ ink && (digit != previous || digit == 0) then
                let stillTight := if tight == 1 && digit == ceiling then 1 else 0
                next := next.modify (offset spent digit stillTight) (· + count)
    states := next
  return states.toList.sum
