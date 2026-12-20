def riseSamples : List Int -> List Int
  | a :: b :: rest => (b - a) :: riseSamples (b :: rest)
  | _ => []
