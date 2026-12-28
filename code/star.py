"""Checks the tiling of [2] x [4] x (star with centre 0 and arms 1, 2, 3, 4) in DIMENSION4.md from the definition:
it is a tiling and has no alternating cycle of length 4 or 6."""
TABLE = """3 4 1 2 | > < 0 v | v > < 0 | 0 > < v | v 0 > <
1 2 3 4 | 0 > < ^ | ^ 0 > < | > < 0 ^ | ^ > < 0"""
STEP = {'>': (0, 1), '<': (0, -1), 'v': (1, 0), '^': (-1, 0)}
mate = {}
for i, row in enumerate(TABLE.split('\n')):
    for g, part in enumerate(row.split('|')):
        for j, s in enumerate(part.split()):
            mate[i, j, g] = (i+STEP[s][0], j+STEP[s][1], g) if s in STEP else (i, j, int(s))
def near(x):
    i, j, g = x
    return [y for y in [(i+1, j, g), (i-1, j, g), (i, j+1, g), (i, j-1, g)] + [(i, j, h) for h in range(5) if (h == 0) != (g == 0)] if y in mate]
assert len(mate) == 40 and all(mate[mate[x]] == x and mate[x] in near(x) for x in mate)
found = {4: 0, 6: 0}
def walk(start, x, seen):                       # x is the second cell of a domino; go on with an edge that is no domino
    for u in near(x):
        if u == start and len(seen) in found: found[len(seen)] += 1
        if u not in seen and len(seen) < 6: walk(start, mate[u], seen | {u, mate[u]})
for x in mate: walk(x, mate[x], {x, mate[x]})
print(len(mate)//2, 'dominoes, closed alternating walks of length 4 and 6:', found[4], found[6])
