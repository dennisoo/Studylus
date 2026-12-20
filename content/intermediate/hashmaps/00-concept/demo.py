def bucket_of(key, size):
    return len(key) % size


buckets = [[], [], [], []]
stock = [("fig", 3), ("kiwi", 5), ("lemon", 2), ("plum", 4)]
for key, value in stock:
    index = bucket_of(key, len(buckets))
    buckets[index].append((key, value))

wanted = "plum"
index = bucket_of(wanted, len(buckets))
for key, value in buckets[index]:
    if key == wanted:
        print(wanted, value)
