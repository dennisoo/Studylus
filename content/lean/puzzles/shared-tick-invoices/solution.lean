def tickInvoice (count start stride period : Nat) : Nat :=
  let cycle := period / Nat.gcd period stride
  let wait := fun index => (period - (start + index * stride) % period) % period
  let every := ((List.range cycle).map wait).sum
  let part := ((List.range (count % cycle)).map wait).sum
  count / cycle * every + part
