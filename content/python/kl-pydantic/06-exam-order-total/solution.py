from pydantic import BaseModel, Field, ValidationError


class Line(BaseModel):
    price: int
    amount: int = Field(ge=1)


class Order(BaseModel):
    customer: str
    lines: list[Line]


def order_total(text):
    try:
        order = Order.model_validate_json(text)
    except ValidationError:
        return None
    return sum(line.price * line.amount for line in order.lines)
