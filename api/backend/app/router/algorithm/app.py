from fastapi import APIRouter
import numpy as np
import random
from datetime import datetime

from .schema import CreateSequenceDto, SleepStagingDto, SleepStagingGreedyDto
from .core import setratio, pathfinding

router = APIRouter()


# @router.post("/create")
# def create(
#     createSequenceDto:CreateSequenceDto
# ):
    
#     L = createSequenceDto.length
#     prev_seq = createSequenceDto.prev_seq
#     tm_mx = np.array([list(dic.values()) for dic in createSequenceDto.trans_mat])
    
#     for c in range(round(L / 90)):
#         if c == 0 : op = prev_seq
#         l, cycle_ratio = setratio(L, mode='normal', sequence=op)
#         op = pathfinding(l=l, tm=tm_mx, ratio=cycle_ratio, sequence=op)

#     return {"message":"ok","data":op}


@router.post("/sleep-staging")
def sleep_staging(
    sleepStagingDto:SleepStagingDto
):

    # Add sleep-staging Algorithm Here

    # return Stub Data
    return {"message":"ok","data":random.choice(["W", "N1", "N2", "N3"])}


@router.post("/optimal-stage-prediction")
def optimal_stage_prediction(
    sleepStagingGreedyDto:SleepStagingGreedyDto
):

    # Add sleep-staging Algorithm Here

    # return Stub Data
    return {"message":"ok","data":random.choice(["W", "N1", "N2", "N3"])}

H_data = [0.17
,0.21437416212964477
,0.2563759552656655
,0.2961322130060794
,0.33376298806379323
,0.3693819147920189
,0.4030965523280491
,0.4350087093915902
,0.4652147517184514
,0.49380589305795475
,0.5208684706127946
,0.5464842057530989
,0.5707304507919743
,0.593680423
,0.46235877798990993
,0.3600853783584797
,0.2804347746381471
,0.2184028220886419
,0.17009228886763902
,0.1324680077645249
,0.10316618817892093
,0.080345908
,0.12951323317080954
,0.1760519330780249
,0.22010254164188414
,0.26179807930655996
,0.30126445486471165
,0.3386208456666141
,0.37398005750222496
,0.40744886524293233
,0.4391283352716252
,0.4691141306747344
,0.4974968001178389
,0.5243620512771598
,0.5497910096526285
,0.5738604635440718
,0.5966430959302731
,0.6182077039511185
,0.4814606439379063
,0.37496192651690424
,0.2920206419933276
,0.2274259046574179
,0.17711947263791974
,0.13794078398760617
,0.1074283905870312
,0.083665315
,0.13265517482162992
,0.17902589758641718]


awake_data = [True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,False
,False
,False
,False
,False
,False
,False
,False
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,True
,False
,False
,False
,False
,False
,False
,False
,False
,True
,True
,True]

lower_data = [
0.17
,0.1958819045102521
,0.22
,0.24071067811865476
,0.2566025403784439
,0.26659258262890684
,0.27
,0.26659258262890684
,0.2566025403784439
,0.24071067811865476
,0.22000000000000006
,0.19588190451025211
,0.17
,0.14411809548974797
,0.12000000000000004
,0.099289322
,0.08339746
,0.073407417
,0.07
,0.073407417
,0.08339746
,0.099289322
,0.11999999999999997
,0.14411809548974785
,0.16999999999999998
,0.19588190451025203
,0.21999999999999995
,0.24071067811865468
,0.2566025403784439
,0.26659258262890684
,0.27
,0.26659258262890684
,0.25660254037844393
,0.24071067811865485
,0.22000000000000014
,0.19588190451025228
,0.17000000000000004
,0.144118095
,0.12000000000000009
,0.099289322
,0.08339746
,0.073407417
,0.07
,0.073407417
,0.08339746
,0.099289322
,0.11999999999999986
,0.14411809548974774

]

@router.post("/day-circadian-plot")
def day_circadian_plot():

    # Add sleep-staging Algorithm Here

    # return Stub Data
    stub_data = {
        "H":H_data,
        "awake":awake_data,
        "lower": lower_data,
    }


    return {"message":"ok","data":stub_data}



