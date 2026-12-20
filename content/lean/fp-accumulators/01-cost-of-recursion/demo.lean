def app : List Nat -> List Nat -> Prod (List Nat) Nat
  | [], ys => (ys, 0)
  | x :: xs, ys =>
    let r := app xs ys
    (x :: r.1, r.2 + 1)

def rev : List Nat -> Prod (List Nat) Nat
  | [] => ([], 0)
  | x :: xs =>
    let r := rev xs
    let s := app r.1 [x]
    (s.1, r.2 + s.2)

def fibCalls : Nat -> Prod Nat Nat
  | 0 => (0, 1)
  | 1 => (1, 1)
  | n + 2 =>
    let a := fibCalls n
    let b := fibCalls (n + 1)
    (a.1 + b.1, a.2 + b.2 + 1)

#eval (app [1, 2, 3, 4, 5] [9]).2
#eval (rev (List.range 10)).2
#eval (rev (List.range 100)).2
#eval (fibCalls 15).2
