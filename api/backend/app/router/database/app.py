from fastapi import APIRouter
from .schema import AppendHrUserRequestDto,AppendHrUserResponseDto
from fastapi import status
import motor.motor_tornado
from datetime import datetime


router = APIRouter()
uri = "mongodb+srv://dev:bjEmIPqUJEbAhAuw@database.fkaqgs8.mongodb.net/?retryWrites=true&w=majority&appName=database"

client = motor.motor_tornado.MotorClient(uri)
collection = client.database.user_hr_data

@router.post(
        "/append-hr-user",
        response_description="Append User HeartRate Data",
        response_model=AppendHrUserResponseDto,
        status_code=status.HTTP_201_CREATED,
        response_model_by_alias=True
)
async def append_hr_user(
    appendHrUserRequestDto: AppendHrUserRequestDto
):
    data = appendHrUserRequestDto.model_dump()
    data.update({"timestamp": datetime.today().timestamp()})
    result = await collection.insert_one(data)
    result = await collection.find_one(result.inserted_id)
    print(result)
    return result
