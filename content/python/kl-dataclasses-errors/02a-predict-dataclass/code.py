from dataclasses import dataclass, field


@dataclass
class TagList:
    name: str
    tags: list[str] = field(default_factory=list)


a = TagList("x")
b = TagList("x")
a.tags.append("core")
print(a == b)
print(a.tags, b.tags)
