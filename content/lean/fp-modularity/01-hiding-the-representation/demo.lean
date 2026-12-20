structure Volume where
  private mk ::
  private level : Nat
  deriving Repr

namespace Volume

def clamp (n : Nat) : Volume := Volume.mk (min n 100)

def ofNat? (n : Nat) : Option Volume :=
  if n <= 100 then some (Volume.mk n) else none

def toNat (v : Volume) : Nat := v.level

def louder (v : Volume) (step : Nat) : Volume :=
  Volume.mk (min 100 (v.level + step))

def quieter (v : Volume) (step : Nat) : Volume :=
  Volume.mk (v.level - step)

end Volume

#eval (Volume.clamp 4000).toNat
#eval (Volume.ofNat? 4000).map Volume.toNat
#eval ((Volume.clamp 40).louder 70).toNat
