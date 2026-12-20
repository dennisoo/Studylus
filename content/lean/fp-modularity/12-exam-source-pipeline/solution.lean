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

def Steps.make? (start gap : Nat) : Option Steps :=
  if gap == 0 then none else some (Steps.mk start gap)

instance : Source Steps Nat where
  pull st := some (st.next, Steps.mk (st.next + st.gap) st.gap)

instance {s α : Type} [Source s α] : Source (Limit s) α where
  pull l :=
    match l.remaining with
    | 0 => none
    | n + 1 =>
      match Source.pull l.inner with
      | none => none
      | some (x, rest) => some (x, Limit.mk n rest)

instance {s t α : Type} [Source s α] [Source t α] : Source (Joined s t) α where
  pull j :=
    match Source.pull j.first with
    | some (x, rest) => some (x, Joined.mk rest j.second)
    | none =>
      match Source.pull j.second with
      | none => none
      | some (y, rest) => some (y, Joined.mk j.first rest)

instance {s t α β : Type} [Source s α] [Source t β] : Source (Zipped s t) (α × β) where
  pull z :=
    match Source.pull z.left, Source.pull z.right with
    | some (a, l), some (b, r) => some ((a, b), Zipped.mk l r)
    | _, _ => none

def collect {s α : Type} [Source s α] (n : Nat) (src : s) : List α :=
  match n with
  | 0 => []
  | k + 1 =>
    match Source.pull src with
    | none => []
    | some (x, rest) => x :: collect k rest

def sumOf {s : Type} [Source s Nat] (n : Nat) (src : s) : Nat :=
  (collect n src).foldl (fun a b => a + b) 0

def firstWhere? {s α : Type} [Source s α] (p : α -> Bool) (n : Nat) (src : s) : Option α :=
  match n with
  | 0 => none
  | k + 1 =>
    match Source.pull src with
    | none => none
    | some (x, rest) => if p x then some x else firstWhere? p k rest

def lengthUpTo {s α : Type} [Source s α] (n : Nat) (src : s) : Nat :=
  (collect n src).length
