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
  pure x := sorry
  bind m f := sorry

def push (n : Int) : Machine Unit :=
  sorry

def pop : Machine Int :=
  sorry

def step (instr : Instr) : Machine Unit :=
  sorry

def exec (prog : List Instr) : Machine Unit :=
  sorry

def runProgram (prog : List Instr) : Except String Int :=
  sorry
