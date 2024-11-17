from pydantic import BaseModel, Field, ConfigDict
from uuid import uuid4, UUID
from pydantic.functional_validators import BeforeValidator
from typing import List, Annotated, Optional
from datetime import datetime
import uuid

PyObjectId = Annotated[str, BeforeValidator(str)]

    
class AppendHrUserRequestDto(BaseModel):
    user_id: UUID = Field(default_factory=uuid4)
    hr: float = Field(...,le=50.0)
    timestamp_on_device: datetime = Field(...)

class AppendHrUserResponseDto(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id", default=None)
    user_id: UUID = Field(default_factory=uuid4)
    hr: float = Field(...,le=50.0)
    timestamp_on_device: datetime = Field(...)
    timestamp: datetime = Field(...)
