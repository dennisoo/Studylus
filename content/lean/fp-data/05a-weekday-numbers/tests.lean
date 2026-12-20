#eval Studylus.check "Weekday.number Weekday.mon" (Weekday.number Weekday.mon) 1
#eval Studylus.check "Weekday.number Weekday.thu" (Weekday.number Weekday.thu) 4
#eval Studylus.check "Weekday.number Weekday.sun" (Weekday.number Weekday.sun) 7
#eval Studylus.check "Weekday.ofNumber 3" (Weekday.ofNumber 3) (some Weekday.wed)
#eval Studylus.check "Weekday.ofNumber 1" (Weekday.ofNumber 1) (some Weekday.mon)
#eval Studylus.check "Weekday.ofNumber 7" (Weekday.ofNumber 7) (some Weekday.sun)
#eval Studylus.check "Weekday.ofNumber 0" (Weekday.ofNumber 0) none
#eval Studylus.check "Weekday.ofNumber 8" (Weekday.ofNumber 8) none
#eval Studylus.check "Weekday.isWeekend Weekday.sat" (Weekday.isWeekend Weekday.sat) true
#eval Studylus.check "Weekday.isWeekend Weekday.sun" (Weekday.isWeekend Weekday.sun) true
#eval Studylus.check "Weekday.isWeekend Weekday.fri" (Weekday.isWeekend Weekday.fri) false
#eval Studylus.check "Weekday.isWeekend Weekday.mon" (Weekday.isWeekend Weekday.mon) false
#eval Studylus.check "Weekday.advance Weekday.sat 3" (Weekday.advance Weekday.sat 3) Weekday.tue
#eval Studylus.check "Weekday.advance Weekday.mon 0" (Weekday.advance Weekday.mon 0) Weekday.mon
#eval Studylus.check "Weekday.advance Weekday.sun 1" (Weekday.advance Weekday.sun 1) Weekday.mon
#eval Studylus.check "Weekday.advance Weekday.wed 7" (Weekday.advance Weekday.wed 7) Weekday.wed
#eval Studylus.check "Weekday.advance Weekday.fri 16" (Weekday.advance Weekday.fri 16) Weekday.sun
