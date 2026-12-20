structure Shift where
  private mk ::
  private wd : Nat
  private hr : Nat
  deriving Repr, BEq

namespace Shift

def make? (d h : Nat) : Option Shift :=
  if d <= 6 && h <= 23 then some (Shift.mk d h) else none

def weekday (s : Shift) : Nat := s.wd

def hour (s : Shift) : Nat := s.hr

def cmp (a b : Shift) : Ordering :=
  if a.wd < b.wd then .lt
  else if a.wd > b.wd then .gt
  else if a.hr < b.hr then .lt
  else if a.hr > b.hr then .gt
  else .eq

end Shift

instance : Ord Shift := ⟨Shift.cmp⟩

instance : LE Shift := leOfOrd

def earliest (xs : List Shift) : Option Shift :=
  match xs with
  | [] => none
  | x :: rest =>
    match earliest rest with
    | none => some x
    | some best => if compare best x == .lt then some best else some x

def countUpTo (limit : Shift) (xs : List Shift) : Nat :=
  (xs.filter (fun s => s <= limit)).length

def sortShifts (xs : List Shift) : List Shift :=
  xs.mergeSort (fun a b => compare a b != .gt)
