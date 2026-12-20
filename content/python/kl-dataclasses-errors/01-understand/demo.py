from dataclasses import dataclass, field


@dataclass
class Bucket:
    name: str
    items: list[int] = field(default_factory=list)


def add_positive(bucket: Bucket, raw: str) -> None:
    try:
        value = int(raw)
    except ValueError:
        return
    if value > 0:
        bucket.items.append(value)


box = Bucket("scores")
for text in ["12", "bad", "-3", "7"]:
    add_positive(box, text)
print(box.name, box.items)
