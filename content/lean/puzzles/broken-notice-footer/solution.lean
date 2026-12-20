def noticeFooter (text : String) : Option String :=
  let (_, index) := text.toList.zipIdx.foldl (fun (dots, latest) (c, i) =>
    if c == '.' then (dots + 1, latest)
    else if c == '#' && dots > 0 && dots % 2 == 0 then (0, some i)
    else (0, latest)) ((0, none) : Nat × Option Nat)
  index.map (fun i => String.ofList ((text.toList.drop (i + 1)).dropWhile (· == ' ')))
