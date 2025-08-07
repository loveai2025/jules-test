from pydantic import BaseModel
from datetime import date
from typing import Optional

class DomainBase(BaseModel):
    name: str
    provider: Optional[str] = None
    registration_date: Optional[date] = None
    expiration_date: Optional[date] = None
    is_active: bool = True

class DomainCreate(DomainBase):
    pass

class Domain(DomainBase):
    id: int

    class Config:
        from_attributes = True
