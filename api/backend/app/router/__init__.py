from fastapi import APIRouter
from . import algorithm, database

router = APIRouter()

router.include_router(algorithm.router, prefix="/algorithm")
router.include_router(database.router, prefix="/database")
