def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def CBool : Type 1 := (α : Type) -> α -> α -> α

def CBool.tru : CBool := fun _ t _ => t
def CBool.fls : CBool := fun _ _ e => e

def CBool.toBool (b : CBool) : Bool :=
  b Bool true false

def CBool.not (b : CBool) : CBool :=
  sorry

def CBool.and (a b : CBool) : CBool :=
  sorry

def CBool.or (a b : CBool) : CBool :=
  sorry

def CBool.xor (a b : CBool) : CBool :=
  sorry

def CBool.choose (b : CBool) (x y : Nat) : Nat :=
  b Nat x y

def Church.isZero (n : Church) : CBool :=
  sorry

def Church.isEven (n : Church) : CBool :=
  sorry
