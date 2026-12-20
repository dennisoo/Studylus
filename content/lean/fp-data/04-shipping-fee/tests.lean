#eval Studylus.check "Shipping.fee Shipping.pickup" (Shipping.fee Shipping.pickup) 0
#eval Studylus.check "Shipping.fee (Shipping.courier 0)" (Shipping.fee (Shipping.courier 0)) 5
#eval Studylus.check "Shipping.fee (Shipping.courier 10)" (Shipping.fee (Shipping.courier 10)) 25
#eval Studylus.check "Shipping.fee (Shipping.post 0)" (Shipping.fee (Shipping.post 0)) 0
#eval Studylus.check "Shipping.fee (Shipping.post 4)" (Shipping.fee (Shipping.post 4)) 12
