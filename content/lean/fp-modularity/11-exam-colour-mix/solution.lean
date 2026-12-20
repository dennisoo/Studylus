structure Colour where
  private mk ::
  private r : Nat
  private g : Nat
  private b : Nat
  deriving Repr, BEq

namespace Colour

def red (c : Colour) : Nat := c.r

def green (c : Colour) : Nat := c.g

def blue (c : Colour) : Nat := c.b

end Colour

class Mix (α : Type) where
  mix : α -> α -> α
  blend : List α -> Option α :=
    fun xs => xs.foldl (fun acc x => match acc with | none => some x | some a => some (mix a x)) none

def Colour.make? (r g b : Nat) : Option Colour :=
  if r <= 255 && g <= 255 && b <= 255 then some (Colour.mk r g b) else none

def Colour.of (r g b : Nat) : Colour :=
  Colour.mk (min r 255) (min g 255) (min b 255)

def Colour.lighten (c : Colour) (k : Nat) : Colour :=
  Colour.of (c.r + k) (c.g + k) (c.b + k)

instance : ToString Colour where
  toString c := "rgb(" ++ toString c.r ++ "," ++ toString c.g ++ "," ++ toString c.b ++ ")"

instance : Mix Colour where
  mix a b := Colour.mk ((a.r + b.r) / 2) ((a.g + b.g) / 2) ((a.b + b.b) / 2)

instance {α : Type} [Mix α] : Mix (Option α) where
  mix a b :=
    match a, b with
    | none, y => y
    | x, none => x
    | some x, some y => some (Mix.mix x y)

instance {α β : Type} [Mix α] [Mix β] : Mix (α × β) where
  mix p q := (Mix.mix p.1 q.1, Mix.mix p.2 q.2)

def mixThree {α : Type} [Mix α] (a b c : α) : α :=
  Mix.mix (Mix.mix a b) c
