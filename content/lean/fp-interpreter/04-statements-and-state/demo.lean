inductive Expr where
  | num (n : Int)
  | var (name : String)
  | add (a b : Expr)
  | sub (a b : Expr)

inductive Stmt where
  | assign (name : String) (value : Expr)
  | seq (first second : Stmt)
  | ifS (cond : Expr) (yes no : Stmt)
  | whileS (cond : Expr) (body : Stmt)

abbrev State := List (Prod String Int)

def get (st : State) (x : String) : Int :=
  match st with
  | [] => 0
  | (y, v) :: rest => if x == y then v else get rest x

def set (st : State) (x : String) (v : Int) : State :=
  match st with
  | [] => [(x, v)]
  | (y, w) :: rest => if x == y then (x, v) :: rest else (y, w) :: set rest x v

def evalE (st : State) (e : Expr) : Int :=
  match e with
  | .num n => n
  | .var x => get st x
  | .add a b => evalE st a + evalE st b
  | .sub a b => evalE st a - evalE st b

def exec (fuel : Nat) (s : Stmt) (st : State) : Option State :=
  match fuel with
  | 0 => none
  | n + 1 =>
    match s with
    | .assign x e => some (set st x (evalE st e))
    | .seq a b =>
      match exec n a st with
      | none => none
      | some st2 => exec n b st2
    | .ifS c t f => if evalE st c != 0 then exec n t st else exec n f st
    | .whileS c body =>
      if evalE st c == 0 then
        some st
      else
        match exec n body st with
        | none => none
        | some st2 => exec n (.whileS c body) st2

def countdown : Stmt :=
  .seq (.assign "x" (.num 2)) (.whileS (.var "x") (.assign "x" (.sub (.var "x") (.num 1))))

-- x := 4; y := 0; while x { y := y + x; x := x - 1 }
def sumProgram : Stmt :=
  .seq (.assign "x" (.num 4))
    (.seq (.assign "y" (.num 0))
      (.whileS (.var "x")
        (.seq (.assign "y" (.add (.var "y") (.var "x"))) (.assign "x" (.sub (.var "x") (.num 1))))))

#eval exec 10 countdown []
#eval exec 20 sumProgram []
