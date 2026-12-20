#eval [1, 2, 3].foldr (fun x acc => x + acc) 0
#eval [1, 2, 3].foldl (fun acc x => acc + x) 0
#eval [1, 2, 3].foldr (fun x acc => x :: acc) []
#eval [1, 2, 3].foldl (fun acc x => x :: acc) []
#eval List.foldr (· - ·) (0 : Int) [10, 3, 2]
#eval List.foldl (· - ·) (0 : Int) [10, 3, 2]
