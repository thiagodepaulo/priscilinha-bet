from pydantic import BaseModel, EmailStr
from datetime import datetime
from uuid import UUID


class BettorCreate(BaseModel):
    name: str
    email: EmailStr


class BettorRead(BaseModel):
    id: UUID
    name: str
    email: str
    created_at: datetime
