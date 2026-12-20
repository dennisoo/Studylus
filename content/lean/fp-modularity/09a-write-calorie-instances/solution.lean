class Calories (α : Type) where
  kcal : α -> Nat
  isLight : α -> Bool := fun x => kcal x < 200

structure Food where
  name : String
  energy : Nat

structure Drink where
  ml : Nat
  sugar : Nat

inductive Meal (α : Type) where
  | nothing
  | dish (x : α)
  | combo (a b : Meal α)

structure Twice (α : Type) where
  item : α

instance : Calories Food where
  kcal f := f.energy

def sumKcal {α : Type} [Calories α] : List α -> Nat
  | [] => 0
  | x :: xs => Calories.kcal x + sumKcal xs

instance {α : Type} [Calories α] : Calories (List α) where
  kcal xs := sumKcal xs

instance {α : Type} [Calories α] : Calories (Option α) where
  kcal
    | none => 0
    | some x => Calories.kcal x

instance {α β : Type} [Calories α] [Calories β] : Calories (α × β) where
  kcal p := Calories.kcal p.1 + Calories.kcal p.2

def mealKcal {α : Type} [Calories α] : Meal α -> Nat
  | .nothing => 0
  | .dish x => Calories.kcal x
  | .combo a b => mealKcal a + mealKcal b

instance {α : Type} [Calories α] : Calories (Meal α) where
  kcal m := mealKcal m

instance {α : Type} [Calories α] : Calories (Twice α) where
  kcal t := 2 * Calories.kcal t.item

instance : Calories Drink where
  kcal d := d.ml * d.sugar * 4 / 100
  isLight d := d.sugar == 0
