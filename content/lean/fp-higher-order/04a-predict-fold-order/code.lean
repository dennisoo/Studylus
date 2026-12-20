#eval [1, 2, 3].foldr (fun x acc => x - acc) (0 : Int)
#eval [1, 2, 3].foldl (fun acc x => acc - x) (0 : Int)
#eval ["a", "b", "c"].foldr (fun x acc => acc ++ x) ""
#eval ["a", "b", "c"].foldl (fun acc x => acc ++ x) ""
