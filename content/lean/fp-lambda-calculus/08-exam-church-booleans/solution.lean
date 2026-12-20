def Church : Type 1 := (α : Type) -> (α -> α) -> α -> α

def CBool : Type 1 := (α : Type) -> α -> α -> α

def CBool.tru : CBool := fun _ t _ => t
def CBool.fls : CBool := fun _ _ e => e

def CBool.toBool (b : CBool) : Bool := b Bool true false

def CBool.not (b : CBool) : CBool := fun α t e => b α e t

def CBool.and (a b : CBool) : CBool := fun α t e => a α (b α t e) e

def CBool.or (a b : CBool) : CBool := fun α t e => a α t (b α t e)

def CBool.xor (a b : CBool) : CBool := fun α t e => a α (b α e t) (b α t e)

def CBool.choose (b : CBool) (x y : Nat) : Nat := b Nat x y

def Church.isZero (n : Church) : CBool := fun α t e => n α (fun _ => e) t

def Church.isEven (n : Church) : CBool :=
  fun α t e => (n (Prod α α) (fun p => (p.2, p.1)) (t, e)).1
