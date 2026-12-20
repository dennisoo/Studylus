def approvedLevel (reading change : Int) : Except String Int :=
  do
    if reading < 0 then throw "negative reading"
    if change == 0 then throw "zero change"
    pure (reading + change)
