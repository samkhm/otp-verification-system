from sqlalchemy.dialects.postgresql import UUID
import uuid
from sqlalchemy import Boolean, Column, String, Integer
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class UserTable(Base):
    __tablename__ = "user_table"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    fname = Column(String, nullable=False)
    lname = Column(String, nullable=False)
    phone = Column(String, nullable=False, unique=True)
    email = Column(String, nullable=False)
    password = Column(String, nullable=False)
    otp = Column(String, nullable=False)
    verified = Column(Boolean, default=False, nullable=False )