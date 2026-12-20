def mixScore (base pulse echo : Int) : Int :=
  let pulsePart := 2 * pulse
  let echoPart := 3 * echo
  base + pulsePart + echoPart
