"""Independent check from the definition, no shared code.  usage: python verify_box.py file.json
File: {"box": [..], "dominoes": [[cell, cell], ...]}.  Lists every alternating cycle of length 4 and 6 of the grid graph of the box."""
import sys, json, itertools
for f in sys.argv[1:]:
    o = json.load(open(f)); D = o['box']; d = len(D); mate = {}
    for a, b in o['dominoes']:
        a, b = tuple(a), tuple(b); assert sum(abs(x-y) for x, y in zip(a, b)) == 1, 'not a domino'
        assert a not in mate and b not in mate, 'overlap'; mate[a] = b; mate[b] = a
    cells = set(itertools.product(*[range(x) for x in D])); assert set(mate) == cells, 'not a tiling of the box'
    adj = {c: [c[:k]+(c[k]+s,)+c[k+1:] for k in range(d) for s in (1, -1) if c[:k]+(c[k]+s,)+c[k+1:] in cells] for c in cells}
    n4 = n6 = 0                                # walks a, mate a, b, mate b, (c, mate c), back to a
    for a in cells:
        for b in adj[mate[a]]:
            if b == a: continue
            if a in adj[mate[b]]: n4 += 1
            for c in adj[mate[b]]:
                if c != b and c != a and mate[c] != a and a in adj[mate[c]]: n6 += 1
    print(f, 'box', 'x'.join(map(str, D)), 'dominoes', len(mate)//2, 'flips', n4/4, 'trits', n6/6, '=> frozen' if n4 == n6 == 0 else '')
