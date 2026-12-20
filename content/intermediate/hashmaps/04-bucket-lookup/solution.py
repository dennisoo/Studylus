def find_value(buckets, key):
    bucket = buckets[len(key) % len(buckets)]
    for stored_key, value in bucket:
        if stored_key == key:
            return value
    return None
