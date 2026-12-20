inductive Step where
  | read
  | write (k : Nat)

inductive Who where
  | a
  | b

def play (order : List (Who × Step)) : IO Nat := do
  let shared <- IO.mkRef 10
  let ownA <- IO.mkRef 0
  let ownB <- IO.mkRef 0
  for (who, step) in order do
    let own := match who with
      | .a => ownA
      | .b => ownB
    match step with
    | .read => own.set (<- shared.get)
    | .write k => shared.set ((<- own.get) + k)
  shared.get

#eval play [(.a, .read), (.a, .write 1), (.b, .read), (.b, .write 5)]
#eval play [(.a, .read), (.b, .read), (.a, .write 1), (.b, .write 5)]
#eval play [(.a, .read), (.b, .read), (.b, .write 5), (.a, .write 1)]
#eval play [(.b, .read), (.b, .write 5), (.a, .read), (.a, .write 1)]
#eval play [(.a, .write 1), (.b, .read), (.b, .write 5), (.a, .read)]
