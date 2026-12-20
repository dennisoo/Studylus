def clockLabel (minutes : Nat) : String :=
  let hours := minutes / 60
  let rest := minutes % 60
  let padded := if rest < 10 then "0" ++ toString rest else toString rest
  s!"{hours}:{padded}"
