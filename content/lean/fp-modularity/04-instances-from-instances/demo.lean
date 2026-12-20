structure Item where
  name : String
  price : Nat

class Cost (α : Type) where
  cost : α -> Nat

instance : Cost Item where
  cost i := i.price

def sumList {α : Type} [Cost α] : List α -> Nat
  | [] => 0
  | x :: xs => Cost.cost x + sumList xs

instance {α : Type} [Cost α] : Cost (List α) where
  cost xs := sumList xs

instance {α : Type} [Cost α] : Cost (Option α) where
  cost
    | none => 0
    | some x => Cost.cost x

def tea : Item := Item.mk "tea" 350
def mug : Item := Item.mk "mug" 800

#eval Cost.cost [[tea, mug], [], [tea]]
#eval Cost.cost [some tea, none, some mug]
