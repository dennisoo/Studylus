def p1 : Plan := .task 3
def p2 : Plan := .seq (.task 2) (.par (.task 4) (.task 1))
def p3 : Plan := .par (.seq (.task 2) (.task 3)) (.seq (.task 1) (.par (.task 6) (.task 1)))
def showOps (p : Plan) : String :=
  p.fold toString (fun a b => a ++ ">" ++ b) (fun a b => "(" ++ a ++ "|" ++ b ++ ")")

#eval Studylus.check "showOps p1" (showOps p1) "3"
#eval Studylus.check "showOps p2" (showOps p2) "2>(4|1)"
#eval Studylus.check "showOps p3" (showOps p3) "(2>3|1>(6|1))"
#eval Studylus.check "p3.fold (fun h => h) (fun a b => a + b) (fun a b => a * b)" (p3.fold (fun h => h) (fun a b => a + b) (fun a b => a * b)) 35
#eval Studylus.check "p1.duration" (p1.duration) 3
#eval Studylus.check "p2.duration" (p2.duration) 6
#eval Studylus.check "p3.duration" (p3.duration) 7
#eval Studylus.check "p1.workload" (p1.workload) 3
#eval Studylus.check "p2.workload" (p2.workload) 7
#eval Studylus.check "p3.workload" (p3.workload) 13
#eval Studylus.check "p1.taskCount" (p1.taskCount) 1
#eval Studylus.check "p2.taskCount" (p2.taskCount) 3
#eval Studylus.check "p3.taskCount" (p3.taskCount) 5
