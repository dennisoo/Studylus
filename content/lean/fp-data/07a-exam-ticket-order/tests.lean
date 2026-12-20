def two : Order := { seat := .vip, quantity := 2, coupon := some 10 }
def plain : Order := { seat := .standing, quantity := 3, coupon := none }
#eval Studylus.check "Seat.price Seat.standing" (Seat.price Seat.standing) 20
#eval Studylus.check "Seat.price Seat.vip" (Seat.price Seat.vip) 90
#eval Studylus.check "Seat.price (Seat.seated 1)" (Seat.price (Seat.seated 1)) 45
#eval Studylus.check "Seat.price (Seat.seated 5)" (Seat.price (Seat.seated 5)) 45
#eval Studylus.check "Seat.price (Seat.seated 6)" (Seat.price (Seat.seated 6)) 35
#eval Studylus.check "Order.subtotal plain" (Order.subtotal plain) 60
#eval Studylus.check "Order.subtotal two" (Order.subtotal two) 180
#eval Studylus.check "Order.subtotal { seat := Seat.seated 9, quantity := 0, coupon := some 50 }" (Order.subtotal { seat := Seat.seated 9, quantity := 0, coupon := some 50 }) 0
#eval Studylus.check "Order.discount plain" (Order.discount plain) 0
#eval Studylus.check "Order.discount two" (Order.discount two) 18
#eval Studylus.check "Order.discount { seat := Seat.standing, quantity := 1, coupon := some 15 }" (Order.discount { seat := Seat.standing, quantity := 1, coupon := some 15 }) 3
#eval Studylus.check "Order.discount { seat := Seat.standing, quantity := 1, coupon := some 0 }" (Order.discount { seat := Seat.standing, quantity := 1, coupon := some 0 }) 0
#eval Studylus.check "Order.total plain" (Order.total plain) 60
#eval Studylus.check "Order.total { seat := Seat.vip, quantity := 2, coupon := some 10 }" (Order.total { seat := Seat.vip, quantity := 2, coupon := some 10 }) 162
#eval Studylus.check "Order.total { seat := Seat.seated 3, quantity := 2, coupon := some 100 }" (Order.total { seat := Seat.seated 3, quantity := 2, coupon := some 100 }) 0
#eval Studylus.check "Order.total { seat := Seat.seated 8, quantity := 1, coupon := some 33 }" (Order.total { seat := Seat.seated 8, quantity := 1, coupon := some 33 }) 24
#eval Studylus.check "Order.withCoupon plain 25" (Order.withCoupon plain 25) { seat := Seat.standing, quantity := 3, coupon := some 25 }
#eval Studylus.check "Order.withCoupon two 5" (Order.withCoupon two 5) { seat := Seat.vip, quantity := 2, coupon := some 5 }
#eval Studylus.check "Order.checkout two" (Order.checkout two) (some 162)
#eval Studylus.check "Order.checkout plain" (Order.checkout plain) (some 60)
#eval Studylus.check "Order.checkout { seat := Seat.standing, quantity := 0, coupon := none }" (Order.checkout { seat := Seat.standing, quantity := 0, coupon := none }) none
#eval Studylus.check "Order.checkout { seat := Seat.vip, quantity := 1, coupon := some 101 }" (Order.checkout { seat := Seat.vip, quantity := 1, coupon := some 101 }) none
#eval Studylus.check "Order.checkout { seat := Seat.vip, quantity := 1, coupon := some 100 }" (Order.checkout { seat := Seat.vip, quantity := 1, coupon := some 100 }) (some 0)
#eval Studylus.check "Order.checkout (Order.withCoupon plain 50)" (Order.checkout (Order.withCoupon plain 50)) (some 30)
