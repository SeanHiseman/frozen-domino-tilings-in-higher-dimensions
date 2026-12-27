"""SAT search for frozen tilings (no flip, no trit) of a box in any dimension.  Needs numpy, scipy and python-sat.

usage: python search.py box order seconds seed [out.json]        e.g.  python search.py 2x2x2x2x2x4x4 8 300 1

order > 1: only tilings invariant under a random symmetry group of that order in which no element except 1 fixes a cell.
order = 1: all tilings.  "none exists" is then the solver's answer for the whole box (no certificate is written)."""
import sys, json, time, random, itertools
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from pysat.solvers import Solver

D = tuple(map(int, sys.argv[1].split('x'))); d = len(D); N = int(np.prod(D))
order, seconds, rnd = int(sys.argv[2]), float(sys.argv[3]), random.Random(int(sys.argv[4]))
start = time.time()
X = np.indices(D).reshape(d, -1).T                               # cell -> coordinates
mul = np.array([int(np.prod(D[k+1:])) for k in range(d)])
cells = np.arange(N)
up = np.array([np.where(X[:, k]+1 < D[k], cells+mul[k], -1) for k in range(d)])
step = lambda a, k: np.where(a >= 0, up[k][a], -1)
edge = lambda a, k: a*d+k                                        # the domino {a, a + e_k}

moves = []                                                       # rows of dominoes that must not all be present
for k, l in itertools.combinations(range(d), 2):
    a, b = step(cells, k), step(cells, l); ok = step(a, l) >= 0
    moves += [np.stack([edge(cells, k), edge(b, k)], 1)[ok], np.stack([edge(cells, l), edge(a, l)], 1)[ok]]
for K in itertools.combinations(range(d), 3):
    v = [cells]*8
    for z in range(8):
        for j, k in enumerate(K):
            if z >> j & 1: v[z] = step(v[z], k)
    ok = v[7] >= 0
    for o in range(4):                                           # the 6-cycle that misses the corners o and 7 - o
        w = [z ^ o for z in (1, 3, 2, 6, 4, 5)]
        side = [edge(v[min(p, q)], K[(p ^ q).bit_length()-1]) for p, q in zip(w, w[1:]+w[:1])]
        moves += [np.stack(side[r::2], 1)[ok] for r in (0, 1)]
used = np.zeros(N*d, bool)
for k in range(d): used[edge(cells, k)[up[k] >= 0]] = True
at = [[edge(c, k) for k in range(d) if up[k][c] >= 0]+[edge(c-mul[k], k) for k in range(d) if X[c, k] > 0] for c in range(N)]

def symmetry():
    p = rnd.sample(range(d), d)
    return (p, [rnd.random() < .5 for _ in p]) if all(D[p[k]] == D[k] for k in range(d)) else None

def cell_image(g): return np.stack([D[k]-1-X[:, p] if f else X[:, p] for k, (p, f) in enumerate(zip(*g))], 1) @ mul

def group():
    """Generators (as maps of cells) of a random group of the wanted order that acts freely on the cells."""
    gens, elements = [], {cells.tobytes()}
    for _ in range(100):
        g = symmetry()
        if g is None: continue
        trial = gens+[cell_image(g)]; new = {cells.tobytes()}; todo = [cells]
        while todo and len(new) <= order:
            x = todo.pop()
            for h in trial:
                y = h[x]
                if y.tobytes() not in new: new.add(y.tobytes()); todo.append(y)
        if len(new) > order or len(new) == len(elements): continue
        if any((np.frombuffer(y, dtype=cells.dtype) == cells).any() for y in new if y != cells.tobytes()): continue
        gens, elements = trial, new
        if len(elements) == order: return gens
    return None

def solve(gens, limit):
    """True and the dominoes, False, or None (time limit)."""
    e = np.nonzero(used)[0]; low, high = e//d, up[e % d, e//d]; A, B = [], []
    for h in gens:
        a, b = np.minimum(h[low], h[high]), np.maximum(h[low], h[high])
        A.append(e); B.append(edge(a, np.searchsorted(-mul, -(b-a))))
    lab = np.arange(N*d)
    if gens: A, B = np.concatenate(A), np.concatenate(B); lab = connected_components(coo_matrix((np.ones(len(A)), (A, B)), shape=(N*d, N*d)), directed=False)[1]
    var = np.unique(lab, return_inverse=True)[1]+1               # one variable for each orbit of dominoes
    clauses = set()
    for c in range(N):
        L = [int(var[x]) for x in at[c]]
        clauses.add(tuple(sorted(set(L)))); clauses |= {tuple(sorted({-x, -y})) for x, y in itertools.combinations(L, 2)}
    for M in moves: clauses |= {tuple(sorted({-x for x in r})) for r in np.unique(var[M], axis=0).tolist()}
    if not gens and set(D) == {2} and d > 2:                     # up to symmetry: 0 is joined along axis 0, its neighbour on axis 1 along axis 2
        clauses |= {(int(var[edge(0, 0)]),), (int(var[edge(mul[1], 2)]),)}
    L = [list(c) for c in sorted(clauses)]; rnd.shuffle(L); t = time.time(); r = None
    with Solver('cadical195', bootstrap_with=L) as S:
        while r is None and time.time()-t < limit: S.conf_budget(5000); r = S.solve_limited()
        if not r: return r, None
        true = {x for x in S.get_model() if x > 0}
        return True, [int(x) for x in e if int(var[x]) in true]

count = {False: 0, None: 0}
while time.time()-start < seconds:
    gens = [] if order == 1 else group()
    if gens is None: continue
    left = seconds-(time.time()-start)
    r, found = solve(gens, left if order == 1 else min(left, seconds/4))
    if r:
        out = sys.argv[5] if len(sys.argv) > 5 else sys.argv[1]+'.json'
        full = [[[int(y) for y in X[x//d]], [int(y) for y in X[up[x % d, x//d]]]] for x in found]
        json.dump({'box': list(D), 'dominoes': full}, open(out, 'w'))
        print(sys.argv[1], 'frozen tiling found, written to', out, '%.0f s' % (time.time()-start)); break
    count[r] += 1
    if order == 1: print(sys.argv[1], 'none exists' if r is False else 'undecided', '%.0f s' % (time.time()-start)); break
else: print(sys.argv[1], 'none found; random groups refuted', count[False], 'undecided', count[None])
