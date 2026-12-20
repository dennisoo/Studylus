inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

inductive Nameless where
  | free (name : String)
  | bound (idx : Nat)
  | lam (body : Nameless)
  | app (fn arg : Nameless)
  deriving Repr, BEq

-- Given helper
def findIndex (names : List String) (x : String) : Option Nat :=
  match names with
  | [] => none
  | y :: rest =>
    if y == x then some 0
    else (findIndex rest x).map (fun i => i + 1)

-- Step 1
def Term.toNameless (ctx : List String) (t : Term) : Nameless :=
  sorry

-- Given helper
def Nameless.closedAt (depth : Nat) (n : Nameless) : Bool :=
  match n with
  | .free _ => false
  | .bound i => i < depth
  | .lam b => b.closedAt (depth + 1)
  | .app f a => f.closedAt depth && a.closedAt depth

def Nameless.isClosed (n : Nameless) : Bool :=
  n.closedAt 0

-- Step 2
def Nameless.toTerm (depth : Nat) (n : Nameless) : Term :=
  sorry

-- Step 3
def Term.alphaEq (a b : Term) : Bool :=
  sorry

def Term.canonical (t : Term) : Term :=
  sorry
