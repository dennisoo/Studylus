abbrev Undo := StateT Nat (Except String)
abbrev Keep := ExceptT String (StateM Nat)

def riskyUndo (n : Nat) : Undo Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

def riskyKeep (n : Nat) : Keep Unit := do
  modify (fun s => s + n)
  if n > 3 then throw "too much"

def undo : Undo Unit := do
  try riskyUndo 5 catch _ => pure ()

def keep : Keep Unit := do
  try riskyKeep 5 catch _ => pure ()

#eval undo.run 10
#eval keep.run.run 10
