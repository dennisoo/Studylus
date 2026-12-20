inductive Result where
  | ok (deepest : Nat)
  | wrongCloser (pos : Nat)
  | unclosed (pos : Nat)
  deriving Repr, BEq

-- Step 1
def closerOf (c : Char) : Option Char :=
  if c == '(' then some ')'
  else if c == '[' then some ']'
  else if c == '{' then some '}'
  else none

def isCloser (c : Char) : Bool :=
  c == ')' || c == ']' || c == '}'

-- Step 2
def balanced (cs : List Char) : Bool :=
  go [] cs
where
  go (stack : List Char) : List Char -> Bool
    | [] => stack.isEmpty
    | c :: rest =>
      match closerOf c with
      | some close => go (close :: stack) rest
      | none =>
        if isCloser c then
          match stack with
          | top :: below => top == c && go below rest
          | [] => false
        else go stack rest

-- Step 3
def deepest (cs : List Char) : Option Nat :=
  go [] 0 0 cs
where
  go (stack : List Char) (depth best : Nat) : List Char -> Option Nat
    | [] => if stack.isEmpty then some best else none
    | c :: rest =>
      match closerOf c with
      | some close => go (close :: stack) (depth + 1) (max best (depth + 1)) rest
      | none =>
        if isCloser c then
          match stack with
          | top :: below => if top == c then go below (depth - 1) best rest else none
          | [] => none
        else go stack depth best rest

-- Step 4
def scan (cs : List Char) : Result :=
  go [] 0 0 0 cs
where
  go (stack : List (Prod Char Nat)) (pos depth best : Nat) : List Char -> Result
    | [] =>
      match stack with
      | [] => .ok best
      | (_, openedAt) :: _ => .unclosed openedAt
    | c :: rest =>
      match closerOf c with
      | some close => go ((close, pos) :: stack) (pos + 1) (depth + 1) (max best (depth + 1)) rest
      | none =>
        if isCloser c then
          match stack with
          | (top, _) :: below => if top == c then go below (pos + 1) (depth - 1) best rest else .wrongCloser pos
          | [] => .wrongCloser pos
        else go stack (pos + 1) depth best rest
