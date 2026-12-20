A town rents out bikes by the hour. Here is the data model. A bike is **one of** three kinds, and a rental **has** a bike, a number of hours, and a membership flag. Both types are given:

```lean
inductive Bike where
  | city
  | electric (battery : Nat)
  | cargo (kg : Nat)
  deriving Repr, BEq

structure Rental where
  bike : Bike
  hours : Nat
  member : Bool
  deriving Repr, BEq
```

`electric` carries the battery charge in percent, `cargo` the load it is built for in kilograms. Write the following functions step by step. From step 2 on, use the earlier ones.

1. `Bike.hourlyRate`: the price per hour in cents. A city bike costs 3, an electric bike 5. A cargo bike costs 4 if it carries up to 100 kg, and 7 if it carries more.
2. `Rental.price`: the hourly rate times the hours. Members pay 80 percent of that: multiply the total by 4 and then divide by 5 (whole-number division rounds down).
3. `Rental.extend r extra`: the same rental with `extra` more hours. Nothing else changes.
4. `Rental.canStart`: `true` if the rental is for at least 1 hour, and, for an electric bike, the battery is at least 20 percent. Other bikes have no battery condition.
5. `Rental.quote`: `some` price if the rental can start, otherwise `none`.
6. `Bike.charge`: an electric bike becomes `electric 100`. Other bikes stay as they are. Then `Rental.recharge`: the same rental with its bike charged.
7. `Rental.bestQuote`: the quote of the rental if it has one. If it has none, the quote of the **recharged** rental. (So a rental with an empty electric bike still gets a price, but one with 0 hours does not.)

For example, a member renting a city bike for 5 hours pays `5 * 3 * 4 / 5 = 12`.

Work from top to bottom and test each function with `#eval` before you start the next one.
