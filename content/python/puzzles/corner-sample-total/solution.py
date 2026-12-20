def stamps(grid):
    if not grid or not grid[0]:
        return 0
    bottom, right = len(grid) - 1, len(grid[0]) - 1
    sites = [(0, 0), (0, right), (bottom, right), (bottom, 0)]
    weights = {site: weight for weight, site in enumerate(sites, 1)}
    return sum(grid[r][c] * weight for (r, c), weight in weights.items())
