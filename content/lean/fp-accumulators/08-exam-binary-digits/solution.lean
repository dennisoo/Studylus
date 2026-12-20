partial def toDigitsGo (base : Nat) (acc : List Nat) (n : Nat) : List Nat :=
  if n < base then n :: acc
  else toDigitsGo base (n % base :: acc) (n / base)

def toDigits (base n : Nat) : List Nat :=
  toDigitsGo base [] n

def fromDigitsGo (base : Nat) (acc : Nat) : List Nat -> Nat
  | [] => acc
  | d :: ds => fromDigitsGo base (acc * base + d) ds

def fromDigits (base : Nat) (ds : List Nat) : Nat :=
  fromDigitsGo base 0 ds

def convert (src dst : Nat) (ds : List Nat) : List Nat :=
  toDigits dst (fromDigits src ds)

def isPalindromeIn (base n : Nat) : Bool :=
  let ds := toDigits base n
  ds == ds.reverse
