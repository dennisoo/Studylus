structure Piece where
  name : String
  colour : String
  deriving Repr, BEq

structure Top where
  name : String
  jackets : List String
  deriving Repr, BEq

instance : Monad List where
  pure x := [x]
  bind xs f := xs.flatMap f

def pairs (tops bottoms : List Piece) : List (String × String) := do
  let top <- tops
  let bottom <- bottoms
  if top.colour == bottom.colour then [] else pure (top.name, bottom.name)

def withJacket (tops : List Top) (bottoms : List String) : List (String × String × String) := do
  let t <- tops
  let j <- t.jackets
  let b <- bottoms
  pure (t.name, j, b)

def packings : Nat -> List (String × Nat) -> List (List String)
  | _, [] => pure []
  | limit, (name, w) :: rest => do
    let keep <- [true, false]
    if keep then
      if w <= limit then
        let others <- packings (limit - w) rest
        pure (name :: others)
      else []
    else packings limit rest
