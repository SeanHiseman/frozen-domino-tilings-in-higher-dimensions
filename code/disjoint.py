"""Extend a frozen tiling T of a box B to B x X (PROOF.md, section 2).  Looks for a reflection r of B such that T and r(T) have no common
domino, then uses T in the even layers and r(T) in the odd layers.
usage: python disjoint.py tiling.json side [side ...] out.json          the sides are those of X"""
import sys, json, itertools

box, dominoes = (lambda o: (o['box'], o['dominoes']))(json.load(open(sys.argv[1])))
X, out = list(map(int, sys.argv[2:-1])), sys.argv[-1]
T = {frozenset((tuple(a), tuple(b))) for a, b in dominoes}
for flip in itertools.product((0, 1), repeat=len(box)):
    r = lambda c: tuple(n-1-x if f else x for x, n, f in zip(c, box, flip))
    R = {frozenset(map(r, e)) for e in T}
    if not R & T: break
else: sys.exit('no reflection works')
print('reflected axes (counted from 0):', [k for k, f in enumerate(flip) if f])
layers = itertools.product(*map(range, X))
json.dump({'box': box+X, 'dominoes': [[list(c+x) for c in sorted(e)] for x in layers for e in sorted(map(sorted, R if sum(x) % 2 else T))]}, open(out, 'w'))
