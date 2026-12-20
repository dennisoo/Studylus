def wordLanes (width : Nat) (labels : List String) : List String × List String :=
  labels.foldr (fun label (lanes : List String × List String) =>
    if label.length <= width then (label :: lanes.1, lanes.2)
    else (lanes.1, label :: lanes.2)) ([], [])
