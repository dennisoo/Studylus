def fee (age : Nat) : Nat :=
  if age < 18 then 5 else 12

def welcome (name : String) : String :=
  s!"Hello, {name}! Your fee is {fee 30}."

#eval fee 12
#eval welcome "Ada"
#check fee
