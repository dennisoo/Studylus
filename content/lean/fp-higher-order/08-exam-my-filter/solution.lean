def myFilter {α : Type} (p : α -> Bool) (xs : List α) : List α :=
  match xs with
  | [] => []
  | x :: rest => if p x then x :: myFilter p rest else myFilter p rest
