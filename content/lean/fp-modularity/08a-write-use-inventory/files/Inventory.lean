/-- A stock of named goods. Invariant: every name occurs at most once, and every stored count is above 0.
    Only the functions below make or change an `Inventory`. -/
structure Inventory where
  private mk ::
  private items : List (String × Nat)

namespace Inventory

/-- No goods at all. -/
def empty : Inventory := Inventory.mk []

/-- How many pieces of `name` are in stock (0 if there are none). -/
def count (inv : Inventory) (name : String) : Nat :=
  go inv.items
where
  go : List (String × Nat) -> Nat
    | [] => 0
    | (n, k) :: rest => if n == name then k else go rest

/-- The number of pieces in stock, all names together. -/
def total (inv : Inventory) : Nat :=
  inv.items.foldl (fun acc p => acc + p.2) 0

/-- Puts `k` more pieces of `name` into the stock. `add inv name 0` changes nothing. -/
def add (inv : Inventory) (name : String) (k : Nat) : Inventory :=
  if k == 0 then inv else Inventory.mk (put inv.items)
where
  put : List (String × Nat) -> List (String × Nat)
    | [] => [(name, k)]
    | (n, c) :: rest => if n == name then (n, c + k) :: rest else (n, c) :: put rest

/-- Takes `k` pieces of `name` out of the stock. `none` if there are fewer than `k`. -/
def take? (inv : Inventory) (name : String) (k : Nat) : Option Inventory :=
  if inv.count name < k then none
  else if k == 0 then some inv
  else some (Inventory.mk (drop inv.items))
where
  drop : List (String × Nat) -> List (String × Nat)
    | [] => []
    | (n, c) :: rest =>
      if n == name then (if c == k then rest else (n, c - k) :: rest) else (n, c) :: drop rest

end Inventory
