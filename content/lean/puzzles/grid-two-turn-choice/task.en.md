`openBend start finish shut` takes two cells and a list of shut bends. Return the bend of the chosen L-shaped connection as a one-item list, or an empty list if no connection is possible.

- Cells are (column, row) pairs. The connection must have two straight parts of positive length. Aligned endpoints therefore give no bend.
- Prefer to travel horizontally first. If that bend is shut, try travelling vertically first.
- Only a shut bend blocks a connection. Repeated shut cells have no extra effect.
