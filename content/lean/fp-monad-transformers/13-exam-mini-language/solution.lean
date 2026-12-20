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

def readVar (x : String) : Run Int := do
  let some v := (<- get).vars.lookup x | throw (.message s!"unknown variable {x}")
  return v

def eval : Expr -> Run Int
  | .num n => return n
  | .var x => readVar x
  | .add a b => do
    let x <- eval a
    let y <- eval b
    return x + y

def exec : Nat -> Stmt -> Run Unit
  | 0, _ => throw .outOfFuel
  | _ + 1, .assign x e => do
    let v <- eval e
    modify (fun w => { w with vars := (x, v) :: w.vars })
  | _ + 1, .print e => do
    let v <- eval e
    modify (fun w => { w with output := w.output ++ [v] })
  | _ + 1, .fail text => throw (.message text)
  | fuel + 1, .seq first second => do
    exec fuel first
    exec fuel second
  | fuel + 1, .whilePos x body => do
    if (<- readVar x) > 0 then
      exec fuel body
      exec fuel (.whilePos x body)
  | fuel + 1, .rescue body handler => do
    try
      exec fuel body
    catch stop =>
      match stop with
      | .message _ => exec fuel handler
      | .outOfFuel => throw .outOfFuel

def runProgram (fuel : Nat) (program : Stmt) : Except Stop Unit × World :=
  (exec fuel program).run.run { vars := [], output := [] }
