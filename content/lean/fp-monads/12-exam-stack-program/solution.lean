structure Machine (α : Type) where
  run : List Int -> Except String (α × List Int)

def Machine.fail {α : Type} (msg : String) : Machine α :=
  Machine.mk (fun _ => .error msg)

inductive Instr where
  | lit (n : Int)
  | add
  | sub
  | mul
  | div
  | dup
  deriving Repr

instance : Monad Machine where
  pure x := Machine.mk (fun stack => .ok (x, stack))
  bind m f := Machine.mk (fun stack =>
    match m.run stack with
    | .error e => .error e
    | .ok (a, stack2) => (f a).run stack2)

def push (n : Int) : Machine Unit :=
  Machine.mk (fun stack => .ok ((), n :: stack))

def pop : Machine Int :=
  Machine.mk (fun stack =>
    match stack with
    | [] => .error "stack is empty"
    | top :: rest => .ok (top, rest))

def step : Instr -> Machine Unit
  | .lit n => push n
  | .add => do
    let b <- pop
    let a <- pop
    push (a + b)
  | .sub => do
    let b <- pop
    let a <- pop
    push (a - b)
  | .mul => do
    let b <- pop
    let a <- pop
    push (a * b)
  | .div => do
    let b <- pop
    let a <- pop
    if b == 0 then Machine.fail "division by zero" else push (a / b)
  | .dup => do
    let a <- pop
    push a
    push a

def exec : List Instr -> Machine Unit
  | [] => pure ()
  | i :: rest => do
    step i
    exec rest

def runProgram (prog : List Instr) : Except String Int :=
  match (exec prog).run [] with
  | .error e => .error e
  | .ok (_, [v]) => .ok v
  | .ok (_, []) => .error "program left no value"
  | .ok (_, stack) => .error s!"program left {stack.length} values"
