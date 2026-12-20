def stampRows (stamp : String) (rows : List String) : List String :=
  rows.map (fun row => stamp ++ row)
