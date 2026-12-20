inductive Seat where
  | standing
  | seated (row : Nat)
  | vip
  deriving Repr, BEq

structure Order where
  seat : Seat
  quantity : Nat
  coupon : Option Nat
  deriving Repr, BEq

def Seat.price (s : Seat) : Nat :=
  sorry

def Order.subtotal (o : Order) : Nat :=
  sorry

def Order.discount (o : Order) : Nat :=
  sorry

def Order.total (o : Order) : Nat :=
  sorry

def Order.withCoupon (o : Order) (percent : Nat) : Order :=
  sorry

def Order.checkout (o : Order) : Option Nat :=
  sorry
