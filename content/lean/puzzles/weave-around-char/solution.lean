def stitch (text : String) (mark : Char) (seam : String) : String :=
  let step := fun (s : String × String) (c : Char) =>
    let added := if c == mark && !s.1.endsWith seam then seam else ""
    (s.1.push c, (s.2 ++ added).push c)
  (text.toList.foldl step ("", "")).2
