def scrapLength (length rounds take : Nat) : Nat :=
  let rec descend : Nat → Nat → Nat → Nat
    | 0, n, k => if k == 0 then 0 else n
    | j+1, n, k =>
      let half := 2^j
      if k ≤ half then descend j ((n+1)/2) k
      else (n+1)/2 + descend j (n/2) (k-half)
  descend rounds length take
