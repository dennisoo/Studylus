`missingTile start goal tiles` takes two pin numbers and up to 100,000 two-ended tiles. Return how many positions can be left out.

- Leave out exactly one tile. Use every other tile in its original order, facing either way.
- Start at the start pin. One end of each tile must match the current pin; its other end becomes the current pin. Finish at the goal pin.
- Count each omitted position once, even for equal tiles or several orientations. An empty chain connects a pin to itself. No tiles means no position to omit.
