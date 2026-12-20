def echoStarts (text : String) (width : Nat) (mark : Char) : List Nat :=
  let chars := text.toList
  if width == 0 || 3 * width > chars.length then []
  else (List.range (chars.length - 3 * width + 1)).filter fun start =>
    let window := chars.drop start
    window.take width == (window.drop (2 * width)).take width &&
      ((window.drop (2 * width)).take width).contains mark
