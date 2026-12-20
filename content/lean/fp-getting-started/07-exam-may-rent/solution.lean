def mayRent (age : Nat) (hasLicense : Bool) (isBanned : Bool) : Bool :=
  age >= 18 && hasLicense && !isBanned
