def fib : Nat -> Nat
  | 0 => 0
  | 1 => 1
  | n + 2 => fib (n + 1) + fib n

def sideBySide (inputs : List Nat) : List Nat :=
  let tasks := inputs.map (fun n => Task.spawn (fun _ => fib n))
  tasks.map (fun task => task.get)

#eval sideBySide [20, 21]
