inductive Formula where
  | var (name : String)
  | neg (f : Formula)
  | conj (a b : Formula)
  | disj (a b : Formula)
  | imp (a b : Formula)
  deriving Repr, BEq

abbrev Assignment := List (Prod String Bool)

def Formula.eval (asg : Assignment) (f : Formula) : Bool :=
  match f with
  | .var x =>
    match asg.find? (fun p => p.1 == x) with
    | some p => p.2
    | none => false
  | .neg a => !(a.eval asg)
  | .conj a b => a.eval asg && b.eval asg
  | .disj a b => a.eval asg || b.eval asg
  | .imp a b => !(a.eval asg) || b.eval asg

def Formula.vars (f : Formula) : List String :=
  match f with
  | .var x => [x]
  | .neg a => a.vars
  | .conj a b => (a.vars ++ b.vars).eraseDups
  | .disj a b => (a.vars ++ b.vars).eraseDups
  | .imp a b => (a.vars ++ b.vars).eraseDups

def assignments (names : List String) : List Assignment :=
  match names with
  | [] => [[]]
  | x :: rest =>
    let more := assignments rest
    more.map (fun a => (x, true) :: a) ++ more.map (fun a => (x, false) :: a)

def Formula.isTautology (f : Formula) : Bool :=
  (assignments f.vars).all (fun a => f.eval a)

def Formula.equivalent (f g : Formula) : Bool :=
  (assignments (Formula.conj f g).vars).all (fun a => f.eval a == g.eval a)
