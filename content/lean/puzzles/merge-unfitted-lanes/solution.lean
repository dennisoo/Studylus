def creaseStrip (weights : List Int) (creases : List Nat) : List Int :=
  let rec addRows : List Int → List Int → List Int
    | [], ys => ys
    | xs, [] => xs
    | x :: xs, y :: ys => (x + y) :: addRows xs ys
  creases.foldl (fun row c => addRows (row.take c).reverse (row.drop c)) weights
