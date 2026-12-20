def neighborCredit (credits marked : List Nat) : Nat :=
  let n := credits.length
  ((credits.zipIdx).map fun (credit, i) =>
    let left := i > 0 && marked.contains (i - 1)
    let right := i + 1 < n && marked.contains (i + 1)
    if left && right then credit / 4 else if left || right then credit / 2 else credit).sum
