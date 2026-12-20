import Inventory

def restock (inv : Inventory) (delivery : List (String × Nat)) : Inventory :=
  match delivery with
  | [] => inv
  | (name, k) :: rest => restock (inv.add name k) rest

def shortages (inv : Inventory) (order : List (String × Nat)) : List String :=
  match order with
  | [] => []
  | (name, k) :: rest =>
    if inv.count name < k then name :: shortages inv rest else shortages inv rest

def fulfil (inv : Inventory) (order : List (String × Nat)) : Option Inventory :=
  match order with
  | [] => some inv
  | (name, k) :: rest =>
    match inv.take? name k with
    | none => none
    | some left => fulfil left rest

def fillable (order : List (String × Nat)) (inv : Inventory) : Bool :=
  match fulfil inv order with
  | some _ => true
  | none => false
