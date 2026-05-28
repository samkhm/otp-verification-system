from uuid import uuid4, UUID
from pydantic import BaseModel, EmailStr, Field

class UserCreate(BaseModel):
    id: UUID = Field(default_factory=uuid4)
    fname: str
    lname: str
    phone: str
    email: EmailStr
    password: str


class OtpCode(BaseModel):
    num1: str
    num2: str
    num3: str
    num4: str