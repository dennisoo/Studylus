structure Course where
  name : String
  credits : Nat
  requires : List String
  deriving Repr, BEq

def findCourse (cat : List Course) (name : String) : Except String Course :=
  match cat with
  | [] => throw s!"unknown course {name}"
  | c :: rest => if c.name == name then pure c else findCourse rest name

def noDuplicatesFrom (seen : List String) : List String -> Except String Unit
  | [] => pure ()
  | n :: rest =>
    if seen.contains n then throw s!"{n} appears twice"
    else noDuplicatesFrom (n :: seen) rest

def noDuplicates (plan : List String) : Except String Unit :=
  noDuplicatesFrom [] plan

def checkOrderFrom (cat : List Course) (done : List String) : List String -> Except String Unit
  | [] => pure ()
  | n :: rest => do
    let course <- findCourse cat n
    match course.requires.find? (fun r => !done.contains r) with
    | some r => throw s!"{n} needs {r} first"
    | none => checkOrderFrom cat (n :: done) rest

def checkOrder (cat : List Course) (plan : List String) : Except String Unit :=
  checkOrderFrom cat [] plan

def sumCredits (cat : List Course) : List String -> Except String Nat
  | [] => pure 0
  | n :: rest => do
    let course <- findCourse cat n
    let others <- sumCredits cat rest
    return course.credits + others

def totalCredits (cat : List Course) (plan : List String) (limit : Nat) : Except String Nat := do
  let sum <- sumCredits cat plan
  if sum > limit then throw s!"{sum} credits is over the limit of {limit}"
  return sum

def validatePlan (cat : List Course) (plan : List String) (limit : Nat) : Except String Nat := do
  noDuplicates plan
  checkOrder cat plan
  totalCredits cat plan limit
