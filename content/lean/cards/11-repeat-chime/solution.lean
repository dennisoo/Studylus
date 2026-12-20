def repeatChime : Nat -> String -> List String
  | 0, _ => []
  | n + 1, chime => chime :: repeatChime n chime
