"""Length of the shortest alternating cycle of the field tiling T(g,0) of {2}^8.   usage: python shortest_cycle.py"""
from field_tiling import tiling

for g in range(2, 8):
    mate = tiling(3, g)
    best = None
    for start in range(256):
        if bin(start).count('1') % 2: continue
        # breadth-first search over dominoes, named by their black cells: domino, then a different axis step
        level, seen, n = {start}, {start}, 0
        while level and (best is None or 2*(n+1) < best):
            n += 1; new = set()
            for v in level:
                w = mate[v]
                for k in range(8):
                    x = w ^ (1 << k)
                    if x == v: continue
                    if x == start: best = 2*n
                    elif x not in seen: seen.add(x); new.add(x)
            level = new
    print('g =', g, 'shortest alternating cycle:', best)
