def myMap {α β : Type} (f : α -> β) (xs : List α) : List β :=
  match xs with
  | [] => []
  | x :: rest => f x :: myMap f rest
