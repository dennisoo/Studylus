import Inventory

def restock (inv : Inventory) (delivery : List (String × Nat)) : Inventory :=
  sorry

def shortages (inv : Inventory) (order : List (String × Nat)) : List String :=
  sorry

def fulfil (inv : Inventory) (order : List (String × Nat)) : Option Inventory :=
  sorry

def fillable (order : List (String × Nat)) (inv : Inventory) : Bool :=
  sorry
