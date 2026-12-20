inductive Expr where
  | num (n : Int)
  | var (x : String)
  | add (a b : Expr)

inductive Stmt where
  | assign (x : String) (e : Expr)
  | print (e : Expr)
  | fail (text : String)
  | seq (first second : Stmt)
  | whilePos (x : String) (body : Stmt)
  | rescue (body handler : Stmt)

inductive Stop where
  | message (text : String)
  | outOfFuel
  deriving Repr, BEq

structure World where
  vars : List (String × Int)
  output : List Int
  deriving Repr, BEq

abbrev Run := ExceptT Stop (StateM World)

def readVar (x : String) : Run Int :=
  sorry

def eval (e : Expr) : Run Int :=
  sorry

def exec (fuel : Nat) (s : Stmt) : Run Unit :=
  sorry

def runProgram (fuel : Nat) (program : Stmt) : Except Stop Unit × World :=
  sorry
