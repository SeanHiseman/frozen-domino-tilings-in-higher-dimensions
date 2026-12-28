"""Can the first L layers of a box B x N be covered without a flip or a trit?  usage: python layers.py AxBxC L [closed]
The first L layers must be covered. One more layer is added in which cells may stay free, so the answer "none" excludes a frozen tiling of B x N for every N >= L.
With "closed" the box B x L itself is tested. Needs python-sat. The answers have no certificate."""
import sys, itertools as I
from pysat.solvers import Cadical153
B, L, closed = tuple(map(int, sys.argv[1].split('x'))), int(sys.argv[2]), 'closed' in sys.argv
N = B+(L+(not closed),); d = len(N); cells = list(I.product(*map(range, N))); S = Cadical153()
step = lambda c, k: c[:k]+(c[k]+1,)+c[k+1:]
var = {e: i+1 for i, e in enumerate((c, k) for c in cells for k in range(d) if c[k]+1 < N[k])}
edge = lambda a, b: var[min(a, b), next(k for k in range(d) if a[k] != b[k])]
at = {c: [] for c in cells}
for (c, k), v in var.items(): at[c].append(v); at[step(c, k)].append(v)
for c in cells:
    if c[-1] < L: S.add_clause(at[c])                                          # covered
    for a, b in I.combinations(at[c], 2): S.add_clause([-a, -b])               # at most once
    up = [k for k in range(d) if c[k]+1 < N[k]]
    for a, b in I.combinations(up, 2):                                         # flips
        for x, y in ((a, b), (b, a)): S.add_clause([-var[c, x], -var[step(c, y), x]])
    for A in I.combinations(up, 3):                                            # trits: the hexagon left by two opposite corners of a block
        for z in ((0, 0, 0), (1, 0, 0), (0, 1, 0), (0, 0, 1)):
            m, H = list(z), []
            for i in (0, 1, 0, 2, 1, 0):
                m[i] ^= 1; x = list(c)
                for a, t in zip(A, m): x[a] += t
                H.append(tuple(x))
            e = [edge(H[i], H[(i+1) % 6]) for i in range(6)]
            S.add_clause([-x for x in e[::2]]); S.add_clause([-x for x in e[1::2]])
print(sys.argv[1], 'closed box, side' if closed else 'first layers:', L, '->', 'possible' if S.solve() else 'none')
