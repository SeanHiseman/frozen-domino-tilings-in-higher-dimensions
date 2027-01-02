# Frozen domino tilings in higher dimensions

A flip switches two parallel dominoes in a square. A trit switches three mutually perpendicular dominoes in a 2×2×2 block. In three dimensions these two moves [connect all tilings of every box of even volume](https://github.com/SeanHiseman/Connectivity-of-domino-tilings-in-3D-boxes). Is this also true in higher dimensions?

**No, for every dimension d ≥ 5.** Some boxes have a *frozen* tiling: it has no flip and no trit at all, although the box has other tilings. Dimension 4 is open, but some of it is settled: see below.

| Dimension | Box with a frozen tiling | Proof |
|---|---|---|
| d ≥ 8 | {2}⁸ × any box | [by hand](PROOF.md#1-the-field-tiling) |
| d ≥ 7 | 2×2×2×2×2×4×4, also × any box | [explicit tiling](tilings/2x2x2x2x2x4x4.json), checked by computer |
| d = 6 | 4×4×4×4×4×4 | [explicit tiling](tilings/4x4x4x4x4x4.json), checked by computer |
| d = 5 | 114×6×6×6×6 | [explicit tiling](tilings/114x6x6x6x6.json), checked by computer |

**The tiling of {2}⁸.** Name the eight axes by the elements of the field F₈. A cell is a set V of axes, those on which its coordinate is 1. Let g be any element of F₈ other than 0 and 1. Join every V with an even number of elements to the cell that differs from it on the axis g·ΣV, where ΣV is the sum of the elements of V in F₈.

[PROOF.md](PROOF.md) contains the complete proof.

**Dimension 4.** Flips and trits connect all tilings of every box a×b×2×2. A frozen tiling of any four-dimensional box must branch: however the dominoes are projected along two axes onto the other two, some cell is left in at least three directions. The proofs are in [DIMENSION4.md](DIMENSION4.md).

The infinite tube 4×4×4×ℤ does have a frozen tiling, with period 4 and no net flux along the tube ([file](tubes/4x4x4.json), checked by computer). So do 2×4×8×ℤ, 4×4×8×ℤ and 6×6×6×ℤ. A box also has ends, so this does not settle dimension 4.

No mathematician has reviewed these proofs yet.

## Checking the tilings

The two checkers share no code and need only the standard libraries of Python and Node. They take a few seconds.

```
cd code
python verify_box.py ../tilings/*.json
node verify_box.js ../tilings/*.json
python verify_tube.py ../tubes/*.json
node verify_tube.js ../tubes/*.json
```

If your shell does not expand `*`, give the file names. A tiling file has the form `{"box": [sides], "dominoes": [[cell, cell], ...]}`, with coordinates counted from 0.

## Files

* `PROOF.md`: definitions, and theorem and proofs for d ≥ 5.
* `DIMENSION4.md`: theorems and proofs for dimension 4.
* `tilings/`: six frozen tilings. The two with a last side of 3 are examples for the products with other boxes.
* `code/verify_box.py`, `code/verify_box.js`: the checkers.
* `tubes/`: four frozen tilings of infinite tubes of dimension 4. A file has the form `{"section": [sides], "period": m, "dominoes": [[cell, cell], ...]}`, and the last coordinate runs along the tube.
* `code/verify_tube.py`, `code/verify_tube.js`: the checkers for these.
* `code/field_tiling.py`: builds the tilings of {2}⁸ and {2}⁸×3 and counts moves for the fields with 4, 8 and 16 elements.
* `code/shortest_cycle.py`: the shortest alternating cycle of the tilings of {2}⁸.
* `code/disjoint.py`: extends a frozen tiling to a product with another box.
* `code/layers.py`: the SAT test for the four-dimensional boxes in section 6 of `DIMENSION4.md`. For example, `python layers.py 4x4x4 2` excludes a frozen tiling of 4×4×4×N for every N ≥ 2.
* `code/classes.js`, `code/cylinder.js`, `code/star.py`: tests of the statements in `DIMENSION4.md`. For example, `node classes.js 2 4 Q` lists all 155,969 tilings of 2×4×2×2 and finds one class.
* `code/search.py`: the SAT search. It needs `numpy`, `scipy` and `python-sat`. For example, `python search.py 2x2x2x2x2x4x4 8 280 1` and `python search.py 4x4x4x4x4x4 32 280 2` find frozen tilings, and `python search.py 2x2x2x2x2x2x2 1 240 1` finds that {2}⁷ has none. The five-dimensional tiling comes from a different search, which is described in `PROOF.md` but not included.

## Related work

* C. J. Klivans and N. C. Saldanha, *Domino tilings and flips in dimensions 4 and higher*, [arXiv:2007.08474](https://arxiv.org/abs/2007.08474). Flips in dimension 4 and higher when extra space is allowed in one direction.
* C. J. Klivans and N. C. Saldanha, *Domino tilings beyond 2D*, [arXiv:2507.22625](https://arxiv.org/abs/2507.22625). A survey.
* I. Hartarsky, L. Lichev and F. Toninelli, *Local dimer dynamics in higher dimensions*, [arXiv:2304.10930](https://arxiv.org/abs/2304.10930). Every tiling of a three-dimensional box has a flip or a trit, and alternating cycles of length at most 4d − 4 connect the tilings of {2}ᵈ.
