def gapScore (text first second : String) : Nat := Id.run do
  let chars := text.toList
  let marks := [first.toList, second.toList].eraseDups.filter (· != [])
  let picks := ((List.range chars.length).flatMap fun start =>
    (marks.filter (fun mark => mark.isPrefixOf (chars.drop start))).map
      (fun mark => (start, start + mark.length))).toArray
  let mut scores := Array.replicate picks.size (Array.replicate picks.size 0)
  let mut best := 0
  for c in [:picks.size] do
    let (beginC, endC) := picks[c]!
    best := max best (endC - beginC)
    for b in [:c] do
      let (beginB, endB) := picks[b]!
      if endB ≤ beginC then
        let mut rowScore := (endB - beginB) + (endC - beginC)
        for a in [:b] do
          let previous := scores[a]![b]!
          if previous > 0 then
            let gap := beginC - endB
            let earlier := beginB - picks[a]!.2
            let bonus := if gap == earlier && gap > 0 then 2 else 0
            rowScore := max rowScore (previous + (endC - beginC) + bonus)
        scores := scores.modify b (fun row => row.set! c rowScore)
        best := max best rowScore
  return best
