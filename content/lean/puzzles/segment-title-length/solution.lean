def measured (text : String) (start stop : Char) : Nat :=
  let width := fun (part : String) =>
    let after := (part.toList.dropWhile (· != start)).drop 1
    if after.contains stop then (after.takeWhile (· != stop)).length else 0
  ((text.splitOn "|").map width).sum
