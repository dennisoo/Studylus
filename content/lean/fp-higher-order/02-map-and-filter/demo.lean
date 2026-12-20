def myMap {α β : Type} (f : α -> β) : List α -> List β
  | [] => []
  | x :: xs => f x :: myMap f xs

def numbers : List Nat := [1, 2, 3, 4, 5, 6]

#eval myMap (fun x => x * 2) numbers
#eval numbers.map (fun x => x * 2)
#eval numbers.filter (fun x => x % 2 == 0)
#eval numbers |>.filter (fun x => x % 2 == 1) |>.map (fun x => x * 3)
