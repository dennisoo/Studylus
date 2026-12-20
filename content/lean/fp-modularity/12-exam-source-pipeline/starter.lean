class Source (s : Type) (α : outParam Type) where
  pull : s -> Option (α × s)

instance {α : Type} : Source (List α) α where
  pull
    | [] => none
    | x :: rest => some (x, rest)

structure Steps where
  private mk ::
  private next : Nat
  private gap : Nat

structure Limit (s : Type) where
  remaining : Nat
  inner : s

structure Joined (s t : Type) where
  first : s
  second : t

structure Zipped (s t : Type) where
  left : s
  right : t

def Steps.make? (start gap : Nat) : Option Steps := sorry

instance : Source Steps Nat where
  pull st := sorry

instance {s α : Type} [Source s α] : Source (Limit s) α where
  pull l := sorry

instance {s t α : Type} [Source s α] [Source t α] : Source (Joined s t) α where
  pull j := sorry

instance {s t α β : Type} [Source s α] [Source t β] : Source (Zipped s t) (α × β) where
  pull z := sorry

def collect {s α : Type} [Source s α] (n : Nat) (src : s) : List α := sorry

def sumOf {s : Type} [Source s Nat] (n : Nat) (src : s) : Nat := sorry

def firstWhere? {s α : Type} [Source s α] (p : α -> Bool) (n : Nat) (src : s) : Option α := sorry

def lengthUpTo {s α : Type} [Source s α] (n : Nat) (src : s) : Nat := sorry
