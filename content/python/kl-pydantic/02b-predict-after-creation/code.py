from pydantic import BaseModel


class Cart(BaseModel):
    owner: str
    items: list[str] = []


first = Cart(owner="Ada")
second = Cart(owner="Ben")
first.items.append("pen")
print(second.items)
first.owner = 42
print(first.owner)
print(first.model_dump()["items"])
