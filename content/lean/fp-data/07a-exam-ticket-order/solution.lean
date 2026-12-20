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
  match s with
  | .standing => 20
  | .seated row => if row <= 5 then 45 else 35
  | .vip => 90

def Order.subtotal (o : Order) : Nat :=
  o.seat.price * o.quantity

def Order.discount (o : Order) : Nat :=
  match o.coupon with
  | none => 0
  | some percent => o.subtotal * percent / 100

def Order.total (o : Order) : Nat :=
  o.subtotal - o.discount

def Order.withCoupon (o : Order) (percent : Nat) : Order :=
  { o with coupon := some percent }

def Order.checkout (o : Order) : Option Nat :=
  let badCoupon :=
    match o.coupon with
    | some percent => percent > 100
    | none => false
  if o.quantity == 0 || badCoupon then none else some o.total
