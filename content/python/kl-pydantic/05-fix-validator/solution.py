from pydantic import BaseModel, field_validator


class Product(BaseModel):
    code: str

    @field_validator("code")
    @classmethod
    def clean_code(cls, value):
        return value.strip().upper()


def normalize_code(text):
    return Product(code=text).code
