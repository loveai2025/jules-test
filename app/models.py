from sqlalchemy import Boolean, Column, Integer, String, Date
from .database import Base

class Domain(Base):
    __tablename__ = "domains"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True, nullable=False)
    provider = Column(String, nullable=True)
    registration_date = Column(Date)
    expiration_date = Column(Date)
    is_active = Column(Boolean, default=True)
