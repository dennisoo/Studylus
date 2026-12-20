def tempGap (target : Int) (current : Int) : Int :=
  target - current

def heaterLevel (gap : Int) : Nat :=
  if gap <= 0 then 0
  else if gap < 5 then 1
  else if gap < 10 then 2
  else 3

def statusText (target : Int) (current : Int) : String :=
  let level := heaterLevel (tempGap target current)
  let word := if level == 0 then "off" else if level == 1 then "low" else if level == 2 then "medium" else "high"
  s!"{current} -> {target}: {word}"
