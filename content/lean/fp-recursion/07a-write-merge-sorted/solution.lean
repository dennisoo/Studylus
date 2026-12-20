def mergeSorted : List Nat -> List Nat -> List Nat
  | [], ys => ys
  | xs, [] => xs
  | x :: xs, y :: ys =>
    if x <= y then x :: mergeSorted xs (y :: ys) else y :: mergeSorted (x :: xs) ys
