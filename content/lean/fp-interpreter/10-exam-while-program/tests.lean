def x : Expr := .var "x"
def y : Expr := .var "y"
def n : Expr := .var "n"
def k (v : Int) : Expr := .num v

-- what a test looks at: the values of x, y and n, and the output
def view (r : Option Machine) : Option (Prod (List Int) (List Int)) :=
  r.map (fun m => ([m.get "x", m.get "y", m.get "n"], m.out))

def start (x0 y0 : Int) : Machine := { vars := [("x", x0), ("y", y0)], out := [] }

-- x := 3; while x { print x; x := x - 1 }
def countdown : Stmt :=
  .seq (.assign "x" (k 3)) (.whileLoop x (.seq (.print x) (.assign "x" (.sub x (k 1)))))
-- n := 5; y := 1; while 0 < n { y := y * n; n := n - 1 }; print y
def factorial : Stmt :=
  .seq (.assign "n" (k 5)) (.seq (.assign "y" (k 1)) (.seq (.whileLoop (.less (k 0) n) (.seq (.assign "y" (.mul y n)) (.assign "n" (.sub n (k 1))))) (.print y)))
-- x := 0; repeat 4 { x := x + 3; print x }
def stepper : Stmt :=
  .seq (.assign "x" (k 0)) (.repeatN (k 4) (.seq (.assign "x" (.add x (k 3))) (.print x)))
-- n := 3; repeat n { n := n + 1; print n }
def onceRead : Stmt :=
  .seq (.assign "n" (k 3)) (.repeatN n (.seq (.assign "n" (.add n (k 1))) (.print n)))
-- while 1 { skip }
def forever : Stmt := .whileLoop (k 1) .skip
-- x := 0; while x < 100 { x := x + 1; print x }
def hundred : Stmt := .seq (.assign "x" (k 0)) (.whileLoop (.less x (k 100)) (.seq (.assign "x" (.add x (k 1))) (.print x)))
-- x := 0; while x < 300 { x := x + 1 }; print x
def threeHundred : Stmt := .seq (.assign "x" (k 0)) (.seq (.whileLoop (.less x (k 300)) (.assign "x" (.add x (k 1)))) (.print x))

#eval Studylus.check "Expr.eval Machine.empty (k (-7))" (Expr.eval Machine.empty (k (-7))) ((-7 : Int))
#eval Studylus.check "Expr.eval (start 4 5) x" (Expr.eval (start 4 5) x) (4)
#eval Studylus.check "Expr.eval (start 4 5) n" (Expr.eval (start 4 5) n) (0)
#eval Studylus.check "Expr.eval (start 4 5) (Expr.add x (Expr.mul y y))" (Expr.eval (start 4 5) (Expr.add x (Expr.mul y y))) (29)
#eval Studylus.check "Expr.eval (start 4 5) (Expr.sub x y)" (Expr.eval (start 4 5) (Expr.sub x y)) ((-1 : Int))
#eval Studylus.check "Expr.eval (start 4 5) (Expr.less x y)" (Expr.eval (start 4 5) (Expr.less x y)) (1)
#eval Studylus.check "Expr.eval (start 5 5) (Expr.less x y)" (Expr.eval (start 5 5) (Expr.less x y)) (0)
#eval Studylus.check "Expr.eval (start 6 5) (Expr.less x y)" (Expr.eval (start 6 5) (Expr.less x y)) (0)
#eval Studylus.check "(Machine.set (start 1 2) \"x\" 9).get \"x\"" ((Machine.set (start 1 2) "x" 9).get "x") (9)
#eval Studylus.check "(Machine.set (start 1 2) \"x\" 9).get \"y\"" ((Machine.set (start 1 2) "x" 9).get "y") (2)
#eval Studylus.check "(Machine.set (start 1 2) \"n\" 9).get \"n\"" ((Machine.set (start 1 2) "n" 9).get "n") (9)
#eval Studylus.check "(Machine.set (Machine.set (start 1 2) \"x\" 9) \"x\" 8).get \"x\"" ((Machine.set (Machine.set (start 1 2) "x" 9) "x" 8).get "x") (8)
#eval Studylus.check "(Machine.set { vars := [], out := [7, 8] } \"x\" 1).out" ((Machine.set { vars := [], out := [7, 8] } "x" 1).out) ([7, 8])
#eval Studylus.check "view (exec 0 Stmt.skip (start 1 2))" (view (exec 0 Stmt.skip (start 1 2))) (none)
#eval Studylus.check "view (exec 1 Stmt.skip (start 1 2))" (view (exec 1 Stmt.skip (start 1 2))) (some ([1, 2, 0], []))
#eval Studylus.check "view (exec 1 (Stmt.seq Stmt.skip Stmt.skip) (start 1 2))" (view (exec 1 (Stmt.seq Stmt.skip Stmt.skip) (start 1 2))) (none)
#eval Studylus.check "view (exec 2 (Stmt.seq Stmt.skip Stmt.skip) (start 1 2))" (view (exec 2 (Stmt.seq Stmt.skip Stmt.skip) (start 1 2))) (some ([1, 2, 0], []))
#eval Studylus.check "view (exec 5 (Stmt.assign \"x\" (Expr.add x (k 10))) (start 1 2))" (view (exec 5 (Stmt.assign "x" (Expr.add x (k 10))) (start 1 2))) (some ([11, 2, 0], []))
#eval Studylus.check "view (exec 5 (Stmt.assign \"n\" (Expr.add n (k 1))) (start 1 2))" (view (exec 5 (Stmt.assign "n" (Expr.add n (k 1))) (start 1 2))) (some ([1, 2, 1], []))
#eval Studylus.check "view (exec 5 (Stmt.print (Expr.add x y)) (start 1 2))" (view (exec 5 (Stmt.print (Expr.add x y)) (start 1 2))) (some ([1, 2, 0], [3]))
#eval Studylus.check "view (exec 9 (Stmt.seq (Stmt.print x) (Stmt.seq (Stmt.assign \"x\" (k 2)) (Stmt.print x))) (start 1 0))" (view (exec 9 (Stmt.seq (Stmt.print x) (Stmt.seq (Stmt.assign "x" (k 2)) (Stmt.print x))) (start 1 0))) (some ([2, 0, 0], [1, 2]))
#eval Studylus.check "view (exec 9 (Stmt.seq (Stmt.assign \"x\" (Expr.add x (k 1))) (Stmt.assign \"y\" x)) (start 1 0))" (view (exec 9 (Stmt.seq (Stmt.assign "x" (Expr.add x (k 1))) (Stmt.assign "y" x)) (start 1 0))) (some ([2, 2, 0], []))
#eval Studylus.check "view (exec 9 (Stmt.ifElse (Expr.less x (k 3)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 5 0))" (view (exec 9 (Stmt.ifElse (Expr.less x (k 3)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 5 0))) (some ([5, 0, 0], [2]))
#eval Studylus.check "view (exec 9 (Stmt.ifElse (Expr.less x (k 3)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))" (view (exec 9 (Stmt.ifElse (Expr.less x (k 3)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))) (some ([1, 0, 0], [1]))
#eval Studylus.check "view (exec 9 (Stmt.ifElse (k 0) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))" (view (exec 9 (Stmt.ifElse (k 0) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))) (some ([1, 0, 0], [2]))
#eval Studylus.check "view (exec 9 (Stmt.ifElse (k (-5)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))" (view (exec 9 (Stmt.ifElse (k (-5)) (Stmt.print (k 1)) (Stmt.print (k 2))) (start 1 0))) (some ([1, 0, 0], [1]))
#eval Studylus.check "view (exec 20 countdown Machine.empty)" (view (exec 20 countdown Machine.empty)) (some ([0, 0, 0], [3, 2, 1]))
#eval Studylus.check "view (exec 3 (Stmt.whileLoop x (Stmt.assign \"x\" (Expr.sub x (k 1)))) (start 2 0))" (view (exec 3 (Stmt.whileLoop x (Stmt.assign "x" (Expr.sub x (k 1)))) (start 2 0))) (some ([0, 0, 0], []))
#eval Studylus.check "view (exec 2 (Stmt.whileLoop x (Stmt.assign \"x\" (Expr.sub x (k 1)))) (start 2 0))" (view (exec 2 (Stmt.whileLoop x (Stmt.assign "x" (Expr.sub x (k 1)))) (start 2 0))) (none)
#eval Studylus.check "view (exec 9 (Stmt.whileLoop x (Stmt.assign \"x\" (Expr.sub x (k 1)))) (start 0 0))" (view (exec 9 (Stmt.whileLoop x (Stmt.assign "x" (Expr.sub x (k 1)))) (start 0 0))) (some ([0, 0, 0], []))
#eval Studylus.check "view (exec 1 (Stmt.whileLoop x Stmt.skip) (start 0 0))" (view (exec 1 (Stmt.whileLoop x Stmt.skip) (start 0 0))) (some ([0, 0, 0], []))
#eval Studylus.check "view (exec 50 forever Machine.empty)" (view (exec 50 forever Machine.empty)) (none)
#eval Studylus.check "view (exec 50 factorial Machine.empty)" (view (exec 50 factorial Machine.empty)) (some ([0, 120, 0], [120]))
#eval Studylus.check "view (exec 50 stepper Machine.empty)" (view (exec 50 stepper Machine.empty)) (some ([12, 0, 0], [3, 6, 9, 12]))
#eval Studylus.check "view (exec 50 onceRead Machine.empty)" (view (exec 50 onceRead Machine.empty)) (some ([0, 0, 6], [4, 5, 6]))
#eval Studylus.check "view (exec 9 (Stmt.repeatN (k 0) (Stmt.print (k 1))) Machine.empty)" (view (exec 9 (Stmt.repeatN (k 0) (Stmt.print (k 1))) Machine.empty)) (some ([0, 0, 0], []))
#eval Studylus.check "view (exec 9 (Stmt.repeatN (k (-2)) (Stmt.print (k 1))) Machine.empty)" (view (exec 9 (Stmt.repeatN (k (-2)) (Stmt.print (k 1))) Machine.empty)) (some ([0, 0, 0], []))
#eval Studylus.check "view (exec 9 (Stmt.repeatN (k 1) (Stmt.print (k 1))) Machine.empty)" (view (exec 9 (Stmt.repeatN (k 1) (Stmt.print (k 1))) Machine.empty)) (some ([0, 0, 0], [1]))
#eval Studylus.check "view (exec 3 (Stmt.repeatN (k 2) (Stmt.assign \"x\" (Expr.add x (k 1)))) Machine.empty)" (view (exec 3 (Stmt.repeatN (k 2) (Stmt.assign "x" (Expr.add x (k 1)))) Machine.empty)) (some ([2, 0, 0], []))
#eval Studylus.check "view (exec 2 (Stmt.repeatN (k 2) (Stmt.assign \"x\" (Expr.add x (k 1)))) Machine.empty)" (view (exec 2 (Stmt.repeatN (k 2) (Stmt.assign "x" (Expr.add x (k 1)))) Machine.empty)) (none)
#eval Studylus.check "view (exec 9 (Stmt.repeatN (k 2) (Stmt.repeatN (k 3) (Stmt.print x))) Machine.empty)" (view (exec 9 (Stmt.repeatN (k 2) (Stmt.repeatN (k 3) (Stmt.print x))) Machine.empty)) (some ([0, 0, 0], [0, 0, 0, 0, 0, 0]))
#eval Studylus.check "runProgram countdown" (runProgram countdown) (some [3, 2, 1])
#eval Studylus.check "runProgram (Stmt.print (k 5))" (runProgram (Stmt.print (k 5))) (some [5])
#eval Studylus.check "runProgram Stmt.skip" (runProgram Stmt.skip) (some [])
#eval Studylus.check "runProgram forever" (runProgram forever) (none)
#eval Studylus.check "(runProgram hundred).map (fun out => out.length)" ((runProgram hundred).map (fun out => out.length)) (some 100)
#eval Studylus.check "(runProgram hundred).map (fun out => out.getLast?)" ((runProgram hundred).map (fun out => out.getLast?)) (some (some 100))
#eval Studylus.check "runProgram threeHundred" (runProgram threeHundred) (none)
#eval Studylus.check "Stmt.assigned Stmt.skip" (Stmt.assigned Stmt.skip) (([] : List String))
#eval Studylus.check "Stmt.assigned (Stmt.print x)" (Stmt.assigned (Stmt.print x)) (([] : List String))
#eval Studylus.check "Stmt.assigned countdown" (Stmt.assigned countdown) (["x"])
#eval Studylus.check "Stmt.assigned factorial" (Stmt.assigned factorial) (["n", "y"])
#eval Studylus.check "Stmt.assigned (Stmt.seq (Stmt.assign \"b\" (k 1)) (Stmt.seq (Stmt.assign \"a\" (k 1)) (Stmt.assign \"b\" (k 2))))" (Stmt.assigned (Stmt.seq (Stmt.assign "b" (k 1)) (Stmt.seq (Stmt.assign "a" (k 1)) (Stmt.assign "b" (k 2))))) (["b", "a"])
#eval Studylus.check "Stmt.assigned (Stmt.ifElse x (Stmt.assign \"q\" (k 1)) (Stmt.assign \"p\" (k 1)))" (Stmt.assigned (Stmt.ifElse x (Stmt.assign "q" (k 1)) (Stmt.assign "p" (k 1)))) (["q", "p"])
#eval Studylus.check "Stmt.assigned (Stmt.repeatN (k 2) (Stmt.seq (Stmt.assign \"z\" (k 1)) (Stmt.print x)))" (Stmt.assigned (Stmt.repeatN (k 2) (Stmt.seq (Stmt.assign "z" (k 1)) (Stmt.print x)))) (["z"])
