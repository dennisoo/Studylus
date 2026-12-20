A concert shop sells tickets. A seat is **one of** three kinds, and an order **has** a seat kind, a quantity, and an optional coupon (a percentage taken off the price). The types are given:

```lean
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
```

Write these functions. Prices are whole cents, and each function may use the ones before it.

1. `Seat.price`: one ticket costs 20 for standing, 90 for `vip`, and for a seated ticket 45 in rows 1 to 5 and 35 in every later row.
2. `Order.subtotal`: the price of one ticket times the quantity.
3. `Order.discount`: `0` if there is no coupon. With `some percent`, the discount is `subtotal * percent / 100` (whole-number division, rounded down).
4. `Order.total`: the subtotal minus the discount.
5. `Order.withCoupon o percent`: the same order with the coupon set to `some percent`.
6. `Order.checkout`: `none` if the quantity is 0 or the coupon is more than 100 percent. Otherwise `some` of the total.

For example, 2 vip tickets with a 10 percent coupon have the subtotal 180, the discount 18 and the total 162.
