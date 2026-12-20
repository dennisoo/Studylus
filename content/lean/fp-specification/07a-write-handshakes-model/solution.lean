-- Step 1
def handshakesSlow (n : Nat) : Nat :=
  match n with
  | 0 => 0
  | k + 1 => handshakesSlow k + k

-- Step 2
def agrees (f : Nat -> Nat) (n : Nat) : Bool :=
  f n == handshakesSlow n

-- Step 3
def agreesUpTo (f : Nat -> Nat) (n : Nat) : Bool :=
  (List.range (n + 1)).all (fun k => agrees f k)
