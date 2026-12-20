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
  empty := Line.mk []
  put x s := Line.mk (s.entries ++ [x])
  items s := s.entries

instance : Store Array where
  empty := #[]
  put x s := s.push x
  items s := s.toList

instance {f : Type -> Type} [Store f] : Store (Flip f) where
  empty := Flip.mk Store.empty
  put x s := Flip.mk (Store.put x s.inner)
  items s := (Store.items s.inner).reverse

def fromList {f : Type -> Type} [Store f] {α : Type} (xs : List α) : f α :=
  xs.foldl (fun acc x => Store.put x acc) Store.empty

def size {f : Type -> Type} [Store f] {α : Type} (s : f α) : Nat :=
  (Store.items s).length

def moveAll {f g : Type -> Type} [Store f] [Store g] {α : Type} (s : f α) : g α :=
  fromList (Store.items s)

def firstTwo? {f : Type -> Type} [Store f] {α : Type} (s : f α) : Option (α × α) :=
  match Store.items s with
  | a :: b :: _ => some (a, b)
  | _ => none

def merge {f : Type -> Type} [Store f] {α : Type} (a b : f α) : f α :=
  (Store.items b).foldl (fun acc x => Store.put x acc) a
