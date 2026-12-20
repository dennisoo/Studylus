Write what each `#eval` shows, one line per `#eval`. A `String` is shown with quotes.

Some help with new names. `String.intercalate "," xs` joins a list of texts and puts `","` between them. `toUpper` makes all letters of a text capital letters; other characters stay. Remember how Lean searches for an instance: it looks at the **type**, builds instances of `List` and pairs from the instances of the parts, and if there are two instances for the same type and class, it takes the one that was declared **last**. `Loud` is a different type from the type of its field.
