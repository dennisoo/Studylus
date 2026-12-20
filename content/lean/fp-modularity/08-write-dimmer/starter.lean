structure Dimmer where
  private mk ::
  private steps : Nat
  deriving Repr, BEq

namespace Dimmer

def off : Dimmer := sorry

def full : Dimmer := sorry

def ofNat? (n : Nat) : Option Dimmer := sorry

def clamp (n : Nat) : Dimmer := sorry

def toNat (d : Dimmer) : Nat := sorry

def brighter (d : Dimmer) (k : Nat) : Dimmer := sorry

def dimmer (d : Dimmer) (k : Nat) : Dimmer := sorry

def toggle (d : Dimmer) : Dimmer := sorry

end Dimmer
