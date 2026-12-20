class Store (f : Type -> Type) where
  empty {α : Type} : f α
  put {α : Type} : α -> f α -> f α
  items {α : Type} : f α -> List α

structure Stack (α : Type) where
  top : List α

instance : Store Stack where
  empty := Stack.mk []
  put x s := Stack.mk (x :: s.top)
  items s := s.top

structure Line (α : Type) where
  entries : List α

structure Flip (f : Type -> Type) (α : Type) where
  inner : f α

instance : Store Line where
  empty := sorry
  put x s := sorry
  items s := sorry

instance : Store Array where
  empty := sorry
  put x s := sorry
  items s := sorry

instance {f : Type -> Type} [Store f] : Store (Flip f) where
  empty := sorry
  put x s := sorry
  items s := sorry

def fromList {f : Type -> Type} [Store f] {α : Type} (xs : List α) : f α :=
  sorry

def size {f : Type -> Type} [Store f] {α : Type} (s : f α) : Nat :=
  sorry

def moveAll {f g : Type -> Type} [Store f] [Store g] {α : Type} (s : f α) : g α :=
  sorry

def firstTwo? {f : Type -> Type} [Store f] {α : Type} (s : f α) : Option (α × α) :=
  sorry

def merge {f : Type -> Type} [Store f] {α : Type} (a b : f α) : f α :=
  sorry
