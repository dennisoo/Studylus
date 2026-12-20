def signLabel (n : Int) : String :=
  if n < 0 then "negative" else if n == 0 then "zero" else "positive"
