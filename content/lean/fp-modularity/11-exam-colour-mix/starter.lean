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

def Colour.make? (r g b : Nat) : Option Colour := sorry

def Colour.of (r g b : Nat) : Colour := sorry

def Colour.lighten (c : Colour) (k : Nat) : Colour := sorry

instance : ToString Colour where
  toString c := sorry

instance : Mix Colour where
  mix a b := sorry

instance {α : Type} [Mix α] : Mix (Option α) where
  mix a b := sorry

instance {α β : Type} [Mix α] [Mix β] : Mix (α × β) where
  mix p q := sorry

def mixThree {α : Type} [Mix α] (a b c : α) : α := sorry
