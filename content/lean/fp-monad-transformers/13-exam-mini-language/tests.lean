deriving instance BEq for Except

def evalIn (vars : List (String × Int)) (e : Expr) : Except Stop Int × World :=
  (eval e).run.run (World.mk vars [])

def countdown : Stmt :=
  .seq (.assign "x" (.num 2))
    (.whilePos "x" (.seq (.print (.var "x")) (.assign "x" (.add (.var "x") (.num (-1))))))

#eval Studylus.check "evalIn [(\"x\", 5), (\"x\", 9)] (.add (.var \"x\") (.num 2))" (evalIn [("x", 5), ("x", 9)] (.add (.var "x") (.num 2))) ((.ok 7, World.mk [("x", 5), ("x", 9)] []))
#eval Studylus.check "evalIn [] (.add (.var \"a\") (.var \"b\"))" (evalIn [] (.add (.var "a") (.var "b"))) ((.error (.message "unknown variable a"), World.mk [] []))
#eval Studylus.check "runProgram 5 (.assign \"x\" (.num 3))" (runProgram 5 (.assign "x" (.num 3))) ((.ok (), World.mk [("x", 3)] []))
#eval Studylus.check "runProgram 0 (.print (.num 1))" (runProgram 0 (.print (.num 1))) ((.error .outOfFuel, World.mk [] []))
#eval Studylus.check "runProgram 1 (.print (.num 1))" (runProgram 1 (.print (.num 1))) ((.ok (), World.mk [] [1]))
#eval Studylus.check "runProgram 5 (.seq (.print (.num 1)) (.print (.num 2)))" (runProgram 5 (.seq (.print (.num 1)) (.print (.num 2)))) ((.ok (), World.mk [] [1, 2]))
#eval Studylus.check "runProgram 5 (.seq (.print (.num 1)) (.seq (.fail \"stop\") (.print (.num 2))))" (runProgram 5 (.seq (.print (.num 1)) (.seq (.fail "stop") (.print (.num 2))))) ((.error (.message "stop"), World.mk [] [1]))
#eval Studylus.check "runProgram 20 countdown" (runProgram 20 countdown) ((.ok (), World.mk [("x", 0), ("x", 1), ("x", 2)] [2, 1]))
#eval Studylus.check "runProgram 4 countdown" (runProgram 4 countdown) ((.error .outOfFuel, World.mk [("x", 1), ("x", 2)] [2]))
#eval Studylus.check "runProgram 9 (.whilePos \"y\" (.print (.num 1)))" (runProgram 9 (.whilePos "y" (.print (.num 1)))) ((.error (.message "unknown variable y"), World.mk [] []))
#eval Studylus.check "runProgram 5 (.rescue (.print (.num 1)) (.print (.num 9)))" (runProgram 5 (.rescue (.print (.num 1)) (.print (.num 9)))) ((.ok (), World.mk [] [1]))
#eval Studylus.check "runProgram 5 (.rescue (.seq (.assign \"x\" (.num 4)) (.fail \"a\")) (.print (.var \"x\")))" (runProgram 5 (.rescue (.seq (.assign "x" (.num 4)) (.fail "a")) (.print (.var "x")))) ((.ok (), World.mk [("x", 4)] [4]))
#eval Studylus.check "runProgram 5 (.rescue (.fail \"a\") (.fail \"b\"))" (runProgram 5 (.rescue (.fail "a") (.fail "b"))) ((.error (.message "b"), World.mk [] []))
#eval Studylus.check "runProgram 9 (.seq (.assign \"x\" (.num 1)) (.rescue (.whilePos \"x\" (.print (.var \"x\"))) (.print (.num 0))))" (runProgram 9 (.seq (.assign "x" (.num 1)) (.rescue (.whilePos "x" (.print (.var "x"))) (.print (.num 0))))) ((.error .outOfFuel, World.mk [("x", 1)] [1, 1, 1, 1, 1, 1]))
