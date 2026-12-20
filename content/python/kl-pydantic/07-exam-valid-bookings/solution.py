from pydantic import BaseModel, Field, ValidationError, model_validator


class Booking(BaseModel):
    start: int = Field(ge=0, le=24)
    end: int = Field(ge=0, le=24)

    @model_validator(mode="after")
    def check_order(self):
        if self.end <= self.start:
            raise ValueError("the end must be after the start")
        return self


def valid_bookings(rows):
    result = []
    for row in rows:
        try:
            booking = Booking.model_validate(row)
        except ValidationError:
            continue
        result.append((booking.start, booking.end))
    return result
