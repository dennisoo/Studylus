tags = set()
for tag in ["red", "blue", "red", "red", "green", "blue"]:
    tags.add(tag)
print(len(tags))
print("red" in tags)
print("pink" in tags)
tags.add("red")
print(len(tags))
