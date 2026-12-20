def fetch (name : String) : IO String := do
  IO.sleep 50
  return name.toUpper

def fetchAll (names : List String) : IO (List String) := do
  let tasks <- names.mapM (fun name => IO.asTask (fetch name))
  tasks.mapM (fun task => do IO.ofExcept (<- IO.wait task))

#eval fetchAll ["ada", "bo", "cy"]
