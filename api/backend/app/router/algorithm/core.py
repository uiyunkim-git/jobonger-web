import numpy as np


def setratio(L, mode, sequence):
    """
    This function suggests the number of sleep sequences and the ratio that should be suggested for this cycle.
    
    [ INPUT ]
    L : total duration of a single cycle (minute)
    mode : 1. normal, 2. deep(high N3), 3. creative(high REM) -  to define the stage ratios across the sleep pattern
    sequence : previously observed sleep sequences (30sec units)
    
    [ OUTPUT ]
    l : the number of sleep sequences that should be suggested for this cycle
    ratio : the sleep ratio (dictionary type) that should be suggested for this cycle
    
    """
    overall_ratio = {'W':0, 'R':(L*2)*0.25, 'N1':(L*2)*0.05, 'N2':(L*2)*0.45, 'N3':(L*2)*0.25} # mode
    
    current_cycle = len(sequence) // 180
    Total_cycle = round(L / 90)
        
    if (L > Total_cycle*90) & (current_cycle == Total_cycle-1) : l = 180 + 2*(L - (Total_cycle * 90))
    elif (L < Total_cycle*90) & (current_cycle == Total_cycle-1) : l = 180 - 2*((Total_cycle * 90) - L)
    else : l = 180
    
    ratio = {'W':0, 'R':l*0.25, 'N1':l*0.05, 'N2':l*0.45, 'N3':l*0.25} #should be changed
    for st in sequence[current_cycle*180: ]: ratio[st] -= 1
    l -= ((len(sequence) - current_cycle*180) % 180) #현재 사이클 남은개수
    #print(Total_cycle, current_cycle, l)
    return l, ratio
    
    
def pathfinding(l, tm, ratio, sequence=list()):
    """
    This function suggests the number of sleep sequences and the ratio that should be suggested for this cycle.
    
    [ INPUT ]
    l : the number of sleep sequences that should be suggested for this cycle (30sec units)
    tm : transition matrix (5x5)
    ratio : the sleep ratio (dictionary type) that should be suggested for this cycle
    sequence : previously observed sleep sequences (30sec units)
    
    [ OUTPUT ]
    sequence : suggestions for sleep sequences with a length of len(previously observed sequences)+l (30sec units)
    
    """
    stage = sequence[-1]
    norlen = {'W':10 ,'R':40, 'N1':8, 'N2':40, 'N3':60} #최대유지시간

    # Transition matrix
    early_tm = tm + np.triu(tm, k=1) #사이클 내 초기 transition matrix
    late_tm = tm + np.tril(tm, k=-1) #사이클 내 후기 transition matrix
    
    # Construct sequence    
    j = 0 #해당단계 지속길이
    for i in range(l):
        if i < 90 : tm_stg = {list(norlen.keys())[ix]:early_tm[list(norlen.keys()).index(stage)][ix] for ix in range(5)}
        else : tm_stg = {list(norlen.keys())[ix]:late_tm[list(norlen.keys()).index(stage)][ix] for ix in range(5)}

        next_stg = max(tm_stg, key=tm_stg.get)
        while sum(ratio.values()) > 0:
            if (ratio[next_stg] > 0) and (j < norlen[next_stg]):
                ratio[next_stg] -= 1
                break
            else :
                tm_stg.pop(next_stg)
                if tm_stg == {} : break
                next_stg = max(tm_stg, key=tm_stg.get)
                j = 0
        #print(stage, next_stg, ratio)
        if next_stg == stage : j += 1
        sequence.append(next_stg)
        stage = next_stg
        
    return sequence
        
if __name__ == "__main__":
    
    L = 60 * 8
    prev_seq = ['R']
    tm_mx = np.array([list(dic.values()) for dic in tm.values()])
    
    for c in range(round(L / 90)):
        if c == 0 : op = prev_seq
        l, cycle_ratio = setratio(L, mode='normal', sequence=op)
        op = pathfinding(l=l, tm=tm_mx, ratio=cycle_ratio, sequence=op)
        #print(l, len(op))
    print(op)