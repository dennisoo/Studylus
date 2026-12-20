inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

open Term

def Term.render : Term -> String
  | .var x => x
  | .lam x b => "(fun " ++ x ++ " => " ++ b.render ++ ")"
  | .app f a => "(" ++ f.render ++ " " ++ a.render ++ ")"

def Term.freeVars : Term -> List String
  | .var x => [x]
  | .lam x b => b.freeVars.filter (fun y => y != x)
  | .app f a => f.freeVars ++ a.freeVars.filter (fun y => !f.freeVars.contains y)

def freshName (x : String) (used : List String) : String :=
  let names := (List.range (used.length + 1)).map (fun n => x ++ String.join (List.replicate n "'"))
  (names.find? (fun y => !used.contains y)).getD x

def lookupName : List (Prod String Term) -> String -> Term
  | [], x => .var x
  | (y, t) :: rest, x => if y == x then t else lookupName rest x

def Term.substAll (env : List (Prod String Term)) : Term -> Term
  | .var x => lookupName env x
  | .app f a => .app (f.substAll env) (a.substAll env)
  | .lam x b =>
    let used := ((Term.lam x b).freeVars.map (fun y => (lookupName env y).freeVars)).flatten
    let x' := freshName x used
    .lam x' (b.substAll ((x, .var x') :: env))

def Term.subst (t : Term) (x : String) (r : Term) : Term :=
  t.substAll [(x, r)]

def Term.step : Term -> Option Term
  | .app (.lam x b) a => some (b.subst x a)
  | .app f a =>
    match f.step with
    | some f' => some (.app f' a)
    | none => (a.step).map (fun a' => .app f a')
  | .lam x b => (b.step).map (fun b' => .lam x b')
  | .var _ => none

def Term.normalize : Nat -> Term -> Option Term
  | 0, t => match t.step with
    | none => some t
    | some _ => none
  | n + 1, t => match t.step with
    | none => some t
    | some t' => Term.normalize n t'

def Term.trace : Nat -> Term -> List String
  | 0, t => [t.render]
  | n + 1, t =>
    match t.step with
    | none => [t.render]
    | some t' => t.render :: Term.trace n t'

def selfApply : Term := lam "x" (app (var "x") (var "x"))
def omega : Term := app selfApply selfApply
def example3 : Term := app selfApply (app (lam "y" (var "y")) (lam "z" (var "z")))

#eval (Term.normalize 5 (app (lam "x" (var "z")) omega)).map Term.render
#eval (Term.normalize 100 omega).map Term.render
#eval Term.trace 3 omega
#eval Term.trace 10 example3
