from pydantic import BaseModel
from typing import List

class TransitionMatrix(BaseModel):
    W: float
    R: float
    N1: float
    N2: float
    N3: float

class TransitionMatrixContainer(BaseModel):
    W: TransitionMatrix
    R: TransitionMatrix
    N1: TransitionMatrix
    N2: TransitionMatrix
    N3: TransitionMatrix


class CreateSequenceDto(BaseModel):
    length: int
    trans_mat: TransitionMatrixContainer
    prev_seq : List[str]


class SleepStagingDto(BaseModel):
    hr: float


class SleepStagingGreedyDto(BaseModel):
    stage_list: List[str]
