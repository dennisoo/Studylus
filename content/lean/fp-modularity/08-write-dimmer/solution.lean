structure Dimmer where
  private mk ::
  private steps : Nat
  deriving Repr, BEq

namespace Dimmer

def off : Dimmer := Dimmer.mk 0

def full : Dimmer := Dimmer.mk 10

def ofNat? (n : Nat) : Option Dimmer :=
  if n <= 10 then some (Dimmer.mk n) else none

def clamp (n : Nat) : Dimmer := Dimmer.mk (min n 10)

def toNat (d : Dimmer) : Nat := d.steps

def brighter (d : Dimmer) (k : Nat) : Dimmer := clamp (d.steps + k)

def dimmer (d : Dimmer) (k : Nat) : Dimmer := Dimmer.mk (d.steps - k)

def toggle (d : Dimmer) : Dimmer :=
  if d.steps == 0 then full else off

end Dimmer
