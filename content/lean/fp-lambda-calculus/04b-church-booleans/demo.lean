def CBool : Type 1 := (α : Type) -> α -> α -> α

def CBool.tru : CBool := fun _ t _ => t
def CBool.fls : CBool := fun _ _ e => e

def CBool.toBool (b : CBool) : Bool := b Bool true false

def CBool.not (b : CBool) : CBool := fun α t e => b α e t
def CBool.and (a b : CBool) : CBool := fun α t e => a α (b α t e) e
def CBool.or (a b : CBool) : CBool := fun α t e => a α t (b α t e)

def both : List CBool := [CBool.tru, CBool.fls]

#eval both.map (fun a => (CBool.not a).toBool)
#eval both.map (fun a => both.map (fun b => (CBool.and a b).toBool))
#eval both.map (fun a => both.map (fun b => (CBool.or a b).toBool))
