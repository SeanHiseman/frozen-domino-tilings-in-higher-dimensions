"""The frozen tiling of {2}^q from the field F_q, q = 2^m >= 8 (PROOF.md, sections 1 and 2).
Axes = elements of F_q, cells = subsets V of F_q, s(V) = sum of the elements of V.
T(g,t) joins every V with |V| even to V xor {g s(V) + t}.

usage: python field_tiling.py      writes tilings/2x2x2x2x2x2x2x2.json and tilings/2x2x2x2x2x2x2x2x3.json, and counts moves for q = 4, 8, 16"""
import json, os, random

POLY = {2: 7, 3: 11, 4: 19}

def multiply(m, a, b):
    r = 0
    while b:
        if b & 1: r ^= a
        a <<= 1; b >>= 1
        if a >> m & 1: a ^= POLY[m]
    return r

def tiling(m, g, t=0):
    q = 1 << m
    s = [0]*(1 << q)
    for v in range(1, 1 << q):
        low = v & -v
        s[v] = s[v ^ low] ^ (low.bit_length()-1)
    mate = [-1]*(1 << q)
    for v in range(1 << q):
        if bin(v).count('1') % 2 == 0:
            w = v ^ (1 << (multiply(m, g, s[v]) ^ t))
            assert mate[w] == -1
            mate[v] = w; mate[w] = v
    assert -1 not in mate
    return mate

def moves(q, mate, starts):
    """Closed alternating walks of length 4 and 6 from the given cells: 4 per flip and 6 per trit if all cells are given."""
    adjacent = lambda x, y: bin(x ^ y).count('1') == 1
    n4 = n6 = 0
    for a in starts:
        for i in range(q):
            b = mate[a] ^ (1 << i)
            if b == a: continue
            n4 += adjacent(mate[b], a)
            for j in range(q):
                c = mate[b] ^ (1 << j)
                if c not in (a, b) and mate[c] != a: n6 += adjacent(mate[c], a)
    return n4, n6

if __name__ == '__main__':
    for g in range(2, 8): print('q = 8, g = %d: closed walks of length 4 and 6:' % g, *moves(8, tiling(3, g), range(256)))
    print('q = 4, g = 2:', *moves(4, tiling(2, 2), range(16)), ' (g^3 = 1, trits expected)')
    some = random.Random(1).sample(range(1 << 16), 1500)
    for g in (2, 6, 8): print('q = 16, g = %d, from 1500 random cells:' % g, *moves(16, tiling(4, g), some), ' (g^3 = 1, trits expected)' if g == 6 else '')

    cell = lambda v: [v >> k & 1 for k in range(8)]
    A, B = tiling(3, 2), tiling(3, 2, 1)
    assert all(a != b for a, b in zip(A, B))                     # no common domino
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tilings')
    pairs = lambda M: [(v, M[v]) for v in range(256) if v < M[v]]
    json.dump({'box': [2]*8, 'dominoes': [[cell(v), cell(w)] for v, w in pairs(A)]}, open(os.path.join(out, '2x2x2x2x2x2x2x2.json'), 'w'))
    json.dump({'box': [2]*8+[3], 'dominoes': [[cell(v)+[z], cell(w)+[z]] for z in range(3) for v, w in pairs(B if z % 2 else A)]}, open(os.path.join(out, '2x2x2x2x2x2x2x2x3.json'), 'w'))
