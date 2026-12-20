Give `routeKeys keys stages` a key budget and up to six junctions of at most four branches each. Return the labels on the first affordable route that reaches the end with exactly zero keys.

- Choose one branch per junction. A branch gives a label and a flag: `true` spends one key, `false` spends none. Keys cannot go negative.
- Try branches in their listed order at each junction. Finish trying one choice before trying a later choice. Labels may repeat.
- An empty junction blocks every route. With no junctions, the empty route works only with zero keys. Return `none` if no route works.
