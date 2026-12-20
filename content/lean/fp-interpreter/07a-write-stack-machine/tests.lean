def x1 : Expr := .add (.num 2) (.mul (.num 3) (.num 4))
def x2 : Expr := .sub (.num 10) (.sub (.num 5) (.num 2))
def x3 : Expr := .mul (.sub (.num 1) (.num 6)) (.add (.num 2) (.num (-3)))
def x4 : Expr := .sub (.num 7) (.num 7)

#eval Studylus.check "Expr.eval (Expr.num (-3))" (Expr.eval (Expr.num (-3))) (-3 : Int)
#eval Studylus.check "Expr.eval x1" (Expr.eval x1) 14
#eval Studylus.check "Expr.eval x2" (Expr.eval x2) 7
#eval Studylus.check "Expr.eval x3" (Expr.eval x3) 5
#eval Studylus.check "Expr.eval x4" (Expr.eval x4) 0
#eval Studylus.check "compile (Expr.num 4)" (compile (Expr.num 4)) [Instr.push 4]
#eval Studylus.check "compile (Expr.add (Expr.num 1) (Expr.num 2))" (compile (Expr.add (Expr.num 1) (Expr.num 2))) [Instr.push 1, Instr.push 2, Instr.add]
#eval Studylus.check "compile (Expr.sub (Expr.num 5) (Expr.num 3))" (compile (Expr.sub (Expr.num 5) (Expr.num 3))) [Instr.push 5, Instr.push 3, Instr.sub]
#eval Studylus.check "compile x1" (compile x1) [Instr.push 2, Instr.push 3, Instr.push 4, Instr.mul, Instr.add]
#eval Studylus.check "compile x2" (compile x2) [Instr.push 10, Instr.push 5, Instr.push 2, Instr.sub, Instr.sub]
#eval Studylus.check "compile (Expr.mul (Expr.add (Expr.num 1) (Expr.num 2)) (Expr.num 3))" (compile (Expr.mul (Expr.add (Expr.num 1) (Expr.num 2)) (Expr.num 3))) [Instr.push 1, Instr.push 2, Instr.add, Instr.push 3, Instr.mul]
#eval Studylus.check "step (Instr.push 5) []" (step (Instr.push 5) []) (some [5])
#eval Studylus.check "step (Instr.push 5) [1, 2]" (step (Instr.push 5) [1, 2]) (some [5, 1, 2])
#eval Studylus.check "step Instr.add [3, 4, 9]" (step Instr.add [3, 4, 9]) (some [7, 9])
#eval Studylus.check "step Instr.sub [3, 10, 9]" (step Instr.sub [3, 10, 9]) (some [7, 9])
#eval Studylus.check "step Instr.mul [3, -4]" (step Instr.mul [3, -4]) (some [-12])
#eval Studylus.check "step Instr.add []" (step Instr.add []) none
#eval Studylus.check "step Instr.sub [1]" (step Instr.sub [1]) none
#eval Studylus.check "step Instr.mul [1]" (step Instr.mul [1]) none
#eval Studylus.check "run [] [1, 2]" (run [] [1, 2]) (some [1, 2])
#eval Studylus.check "run [Instr.push 1, Instr.push 2] []" (run [Instr.push 1, Instr.push 2] []) (some [2, 1])
#eval Studylus.check "run [Instr.push 5, Instr.push 3, Instr.sub] []" (run [Instr.push 5, Instr.push 3, Instr.sub] []) (some [2])
#eval Studylus.check "run [Instr.push 5, Instr.add] []" (run [Instr.push 5, Instr.add] []) none
#eval Studylus.check "run [Instr.add, Instr.push 5] [1, 2]" (run [Instr.add, Instr.push 5] [1, 2]) (some [5, 3])
#eval Studylus.check "run [Instr.push 1, Instr.mul, Instr.push 2] [4]" (run [Instr.push 1, Instr.mul, Instr.push 2] [4]) (some [2, 4])
#eval Studylus.check "run [Instr.push 1, Instr.push 2, Instr.add, Instr.add] []" (run [Instr.push 1, Instr.push 2, Instr.add, Instr.add] []) none
#eval Studylus.check "run (compile x1) []" (run (compile x1) []) (some [x1.eval])
#eval Studylus.check "run (compile x2) []" (run (compile x2) []) (some [x2.eval])
#eval Studylus.check "run (compile x3) []" (run (compile x3) []) (some [x3.eval])
#eval Studylus.check "run (compile x4) []" (run (compile x4) []) (some [x4.eval])
#eval Studylus.check "run (compile x2) [100]" (run (compile x2) [100]) (some [x2.eval, 100])
#eval Studylus.check "run (compile x1 ++ compile x2) []" (run (compile x1 ++ compile x2) []) (some [x2.eval, x1.eval])
