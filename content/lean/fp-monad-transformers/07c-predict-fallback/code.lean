abbrev Search := OptionT (StateM (List String))

def look (name : String) (found : Bool) : Search String := do
  modify (fun tried => tried ++ [name])
  if !found then failure
  return name.toUpper

def pair : Search String := do
  let a <- look "bag" true
  let b <- look "box" false
  return a ++ b

#eval (look "bag" true <|> look "box" true).run.run []
#eval (look "bag" false <|> look "box" true).run.run []
#eval pair.run.run []
#eval (pair <|> look "car" true).run.run []
