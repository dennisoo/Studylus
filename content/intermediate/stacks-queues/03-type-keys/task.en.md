Write `type_keys(keys)`. `keys` is a list of pressed keys in time order. Each entry is a single letter or `"undo"`.

A letter is typed. `"undo"` removes the letter that was typed last and is still there. If there is nothing to remove, `"undo"` does nothing. Return the final text as a string.

For `["a", "b", "undo", "c"]` the result is `"ac"`.
