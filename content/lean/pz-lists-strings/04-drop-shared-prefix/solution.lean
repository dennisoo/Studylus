def unshared : List String -> List String -> List String × List String
  | x :: xs, y :: ys =>
    if x == y then unshared xs ys else (x :: xs, y :: ys)
  | left, right => (left, right)
