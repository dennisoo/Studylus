def ok10 : Card := { balance := 10, blocked := false }
def locked10 : Card := { balance := 10, blocked := true }
#eval Studylus.check "Card.canPay ok10 4" (Card.canPay ok10 4) true
#eval Studylus.check "Card.canPay ok10 10" (Card.canPay ok10 10) true
#eval Studylus.check "Card.canPay ok10 11" (Card.canPay ok10 11) false
#eval Studylus.check "Card.canPay locked10 4" (Card.canPay locked10 4) false
#eval Studylus.check "Card.canPay ok10 0" (Card.canPay ok10 0) true
#eval Studylus.check "Card.pay { balance := 10, blocked := false } 4" (Card.pay { balance := 10, blocked := false } 4) (some { balance := 6, blocked := false })
#eval Studylus.check "Card.pay ok10 10" (Card.pay ok10 10) (some { balance := 0, blocked := false })
#eval Studylus.check "Card.pay ok10 11" (Card.pay ok10 11) none
#eval Studylus.check "Card.pay locked10 1" (Card.pay locked10 1) none
#eval Studylus.check "Card.pay { balance := 10, blocked := false } 0" (Card.pay { balance := 10, blocked := false } 0) (some { balance := 10, blocked := false })
#eval Studylus.check "Card.payTwice { balance := 10, blocked := false } 6 6" (Card.payTwice { balance := 10, blocked := false } 6 6) none
#eval Studylus.check "Card.payTwice ok10 3 4" (Card.payTwice ok10 3 4) (some { balance := 3, blocked := false })
#eval Studylus.check "Card.payTwice ok10 5 5" (Card.payTwice ok10 5 5) (some { balance := 0, blocked := false })
#eval Studylus.check "Card.payTwice ok10 11 0" (Card.payTwice ok10 11 0) none
#eval Studylus.check "Card.payTwice ok10 0 11" (Card.payTwice ok10 0 11) none
#eval Studylus.check "Card.payTwice locked10 1 1" (Card.payTwice locked10 1 1) none
