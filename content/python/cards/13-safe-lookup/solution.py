def safe_lookup(mapping, key, fallback="missing"):
    return mapping.get(key, fallback)
