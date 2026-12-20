def adjusted_pallet_share(weights):
    if len(weights) < 2:
        return -1
    total = sum(weights)
    original = total // len(weights)
    heavy = [value for value in weights if value > original]
    if len(heavy) != 1:
        return -1
    result = (total - heavy[0]) // (len(weights) - 1)
    return result if result != original else -1
