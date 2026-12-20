`wordLanes width labels` sorts labels into two lanes and returns them as a pair. A label goes into the left lane when its length is at most `width`, and into the right lane otherwise.

Length counts characters, as `String.length` does, so the empty string has length zero. Both lanes keep the input order and all duplicates.

The code below compiles, but it puts some labels into the wrong lane. Fix it.
