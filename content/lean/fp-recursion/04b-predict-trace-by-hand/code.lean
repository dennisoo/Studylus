def altSum : List Int -> Int
  | [] => 0
  | x :: xs => x - altSum xs

#eval altSum [5, 3, 1]
#eval altSum [4, 4]
#eval altSum []
