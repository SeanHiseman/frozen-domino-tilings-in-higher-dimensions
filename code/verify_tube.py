"""Check of a periodic tiling of the infinite tube S x Z, from the definition.  usage: python verify_tube.py file.json ...
File: {"section": [a, b, c], "period": m, "dominoes": [[cell, cell], ...]}.  The last coordinate runs along the tube. The list gives the dominoes whose
first cell has last coordinate 0, ..., m-1; the tiling consists of their translates by multiples of m.  Follows all alternating walks of length 4 and 6 in S x Z."""
import sys, json, itertools
for f in sys.argv[1:]:
    o = json.load(open(f)); S, m = o['section'], o['period']; d = len(S); step = {}
    for a, b in o['dominoes']:
        assert all(0 <= x < n for c in (a, b) for x, n in zip(c, S)) and sum(abs(x-y) for x, y in zip(a, b)) == 1, 'not a domino'
        for p, q in ((a, b), (b, a)):
            key = (*p[:d], p[d] % m); assert key not in step, 'overlap'; step[key] = tuple(y-x for x, y in zip(p, q))
    layers = list(itertools.product(*map(range, S), range(m))); assert set(step) == set(layers), 'not a tiling of the tube'
    mate = lambda c: tuple(x+y for x, y in zip(c, step[(*c[:d], c[d] % m)]))
    def near(c): return [e for k in range(d+1) for s in (1, -1) for e in [c[:k]+(c[k]+s,)+c[k+1:]] if k == d or 0 <= e[k] < S[k]]
    n4 = n6 = chord = 0                          # a 6-cycle with a chord is not a trit; it contains an alternating 4-cycle
    for a in layers:
        for b in near(mate(a)):
            if b == a: continue
            if a in near(mate(b)): n4 += 1
            for c in near(mate(b)):
                if c != b and c != a and mate(c) != a and a in near(mate(c)):
                    w = (a, mate(a), b, mate(b), c, mate(c))
                    if any(w[i+3] in near(w[i]) for i in range(3)): chord += 1
                    else: n6 += 1
    flux = [sum((1 if sum(c) % 2 == 0 else -1) for c in layers if c[d] == y and step[c][d] == 1) for y in range(m)] if m % 2 == 0 else None
    print(f, 'x'.join(map(str, S)), 'period', m, 'dominoes', len(step)//2, 'flips', n4/4, 'trits', n6/6, '6-cycles with a chord', chord/6, 'flux at each cut', flux, '=> frozen' if n4 == n6 == chord == 0 else '')
