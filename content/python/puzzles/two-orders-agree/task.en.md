`truce(first, other)` takes two voters’ rankings and returns the selected compromise, or the empty string if none exists.

- Each ranking lists the same distinct lowercase ASCII letters, best first. Rankings can be empty.
- Neither voter may rank the compromise first. No other letter may appear before it on both rankings.
- Among qualifying letters, choose the one whose positions differ least between rankings. If tied, choose the letter earlier in the first ranking.
