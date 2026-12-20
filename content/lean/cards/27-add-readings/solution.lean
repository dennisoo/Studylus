def addReadings (left right : Option Int) : Option Int :=
  do
    let x <- left
    let y <- right
    pure (x + y)
