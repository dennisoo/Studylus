`fenceOutline(grid)` takes equal-length rows of hashes and dots. Return [boundary length, inward corners] for the hash cells.

- Each hash edge touching a dot or the outside contributes one to the length. Include holes.
- At each point where four cells could meet, count one inward corner if exactly three are hashes. A diagonal contact alone is not an inward corner.
- All cells have unit width. Empty grids and grids without hashes give [0, 0].
