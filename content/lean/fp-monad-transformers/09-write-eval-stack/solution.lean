inductive Term where
  | num (n : Int)
  | var (x : String)
  | add (a b : Term)
  | letIn (x : String) (value body : Term)

abbrev Env := List (String × Int)

abbrev Eval := ReaderT Env (StateT Nat (Except String))

def spend : Eval Unit := do
  let left <- get
  if left == 0 then throw "out of steps"
  set (left - 1)

def eval : Term -> Eval Int
  | .num n => do
    spend
    return n
  | .var x => do
    spend
    let some v := (<- read).lookup x | throw s!"unknown variable {x}"
    return v
  | .add a b => do
    spend
    let x <- eval a
    let y <- eval b
    return x + y
  | .letIn x value body => do
    spend
    let v <- eval value
    withReader (fun env => (x, v) :: env) (eval body)

def runTerm (budget : Nat) (term : Term) : Except String (Int × Nat) := do
  let (v, left) <- ((eval term).run []).run budget
  return (v, budget - left)
