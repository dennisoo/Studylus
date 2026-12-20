inductive Term where
  | var (name : String)
  | lam (param : String) (body : Term)
  | app (fn arg : Term)
  deriving Repr, BEq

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

-- Step 1
def Term.isValue (t : Term) : Bool :=
  match t with
  | .lam _ _ => true
  | _ => false

-- Step 2
def Term.step (t : Term) : Option Term :=
  match t with
  | .app (.lam x b) a =>
    if a.isValue then some (b.subst x a)
    else (a.step).map (fun a' => .app (.lam x b) a')
  | .app f a => (f.step).map (fun f' => .app f' a)
  | _ => none

-- Step 3
def Term.run (fuel : Nat) (t : Term) : Option Term :=
  match t.step with
  | none => some t
  | some t' =>
    match fuel with
    | 0 => none
    | n + 1 => Term.run n t'

-- Step 4
def Term.steps (fuel : Nat) (t : Term) : Option Nat :=
  match t.step with
  | none => some 0
  | some t' =>
    match fuel with
    | 0 => none
    | n + 1 => (Term.steps n t').map (fun k => k + 1)

-- Step 5
def Term.trace (fuel : Nat) (t : Term) : List String :=
  match t.step with
  | none => [t.render]
  | some t' =>
    match fuel with
    | 0 => [t.render]
    | n + 1 => t.render :: Term.trace n t'
