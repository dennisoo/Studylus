def folderReserve (folders : List (List Nat)) : Nat :=
  let (_, total) := folders.foldl (fun (reserve, credit) folder =>
    if folder.isEmpty then (0, credit + reserve)
    else (folder.length, credit + folder.length)) (0, 0)
  total
