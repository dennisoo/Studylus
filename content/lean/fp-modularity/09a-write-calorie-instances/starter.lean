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

instance {α : Type} [Calories α] : Calories (List α) where
  kcal xs := sorry

instance {α : Type} [Calories α] : Calories (Option α) where
  kcal o := sorry

instance {α β : Type} [Calories α] [Calories β] : Calories (α × β) where
  kcal p := sorry

instance {α : Type} [Calories α] : Calories (Meal α) where
  kcal m := sorry

instance {α : Type} [Calories α] : Calories (Twice α) where
  kcal t := sorry

instance : Calories Drink where
  kcal d := sorry
