# Boxes whose tilings are not connected by flips and trits

A *box* is a grid box $[n_1]\times\dots\times[n_d]$ with all sides at least 2 and any dimension $d\ge1$. A domino covers two cells that differ by one step along one axis. An *alternating cycle* of a tiling is a cycle of the grid graph in which every second edge is a domino. Switching an alternating cycle of length 4 is a *flip*. Switching three dominoes, one along each of three axes, in a $2\times2\times2$ block without two opposite corners is a *trit*. A tiling is *frozen* if it has no flip and no trit. If a box has a frozen tiling and a second tiling, flips and trits do not connect its tilings.

**Theorem.** For every $d\ge5$ there is a $d$-dimensional box of even volume whose tilings are not connected by flips and trits. More precisely, these boxes have frozen tilings:

1. $\lbrace 2\rbrace^8$ and $\lbrace 2\rbrace^8\times X$ for every box $X$;
2. $2\times2\times2\times2\times2\times4\times4$ and its product with every box $X$;
3. $4\times4\times4\times4\times4\times4$;
4. $114\times6\times6\times6\times6$.

Part 1 has a proof by hand, in sections 1 and 2. Parts 2, 3 and 4 rest on explicit tilings that are checked by computer, in section 3. Every box in the list has an even side. Its tiling with all dominoes parallel to that side has a flip, so it is a second tiling.

**Cycles of length 6.** A 6-cycle of the grid graph uses each axis an even number of times. If it uses at most two axes, it is the boundary of a $2\times3$ rectangle of cells, which has a chord. If it uses three axes, twice each, it lies in a $2\times2\times2$ block and misses one black and one white cell of it. If these two are neighbours, the cycle again has a chord. If they are opposite corners, there is no chord. A chord cuts the 6-cycle into two 4-cycles. If the 6-cycle is alternating, one of the two contains two of its three dominoes and is alternating too. So a tiling is frozen exactly when it has no alternating cycle of length 4 or 6.

## 1. The field tiling

Let $F$ be the field with $q=2^m\ge8$ elements. Name the $q$ axes of $\lbrace 2\rbrace^q$ by the elements of $F$. A cell is a subset $V$ of $F$, the set of axes on which its coordinate is 1. Let $s(V)\in F$ be the sum of the elements of $V$. Call $V$ black if $|V|$ is even and white otherwise. Write $+$ for the symmetric difference of sets. Then $s(V+\lbrace x\rbrace)=s(V)+x$, because $F$ has characteristic 2.

Choose $g\in F$ with $g\ne0$ and $g^3\ne1$. This is possible, since $F$ has at least 7 nonzero elements and at most 3 of them satisfy $g^3=1$. In particular $g\ne1$. Choose any $t\in F$.

> **The tiling $T(g,t)$:** join every black $V$ to $V+\lbrace g\cdot s(V)+t\rbrace$.

**It is a tiling.** Let $W$ be white. Its black neighbour $W+\lbrace a\rbrace$ is joined to $W$ exactly if $g(s(W)+a)+t=a$, that is, if $a=(g\cdot s(W)+t)/(1+g)$. So $W$ lies in exactly one domino.

**It has no flip.** A flip needs two dominoes along the same axis $a$ in a unit square. Their black cells are opposite corners $V$ and $V+\lbrace a,b\rbrace$ of the square, with $b\ne a$. Then $g\cdot s(V)+t=a=g(s(V)+a+b)+t$, so $g(a+b)=0$. This is impossible.

**It has no trit.** Suppose there is one. Let $W$ be the white one of the two missing corners and $a,b,c$ the three axes of the block. The black cells of the trit are $W+\lbrace a\rbrace$, $W+\lbrace b\rbrace$ and $W+\lbrace c\rbrace$. After renaming, their dominoes lie along $b$, $c$ and $a$, in this order. Put $h(x)=g(s(W)+x)+t$. Then $h(a)=b$, $h(b)=c$ and $h(c)=a$, so $h^3(a)=a$. The map $h^3$ is affine with factor $g^3\ne1$, so it has exactly one fixed point. The map $h$ has a fixed point because $g\ne1$, and it is also fixed by $h^3$. Therefore it is $a$, and $b=h(a)=a$. This is impossible. ∎

For $q=8$ every $g\ne0,1$ is allowed. The condition on $g^3$ is needed. If $g^3=1$ and $g\ne1$, then $h^3$ is the identity, and every $a$ with $h(a)\ne a$ gives a trit.

## 2. More dimensions

**Lemma.** Let $T$ and $T'$ be frozen tilings of a box $B$ without a common domino, and let $X$ be any box. Use $T$ in the layers $B\times\lbrace x\rbrace$ in which the coordinates of $x$ have an even sum, and $T'$ in the others. This tiling of $B\times X$ is frozen.

*Proof.* All dominoes lie in layers. Take an alternating cycle with $k\in\lbrace 2,3\rbrace$ dominoes. Its other $k$ edges are called links. Steps along an axis of $X$ are links, and each such axis is used an even number of times. So there are 0 or 2 of these steps.

If there are none, the cycle lies in one layer, and $T$ or $T'$ is not frozen. If there are two, they go along the same axis, and the cycle runs in two neighbouring layers. One uses $T$, the other $T'$. In each of the two layers the cycle has a path that begins and ends with a domino.

* If $k=2$, each path is a single domino, and the two dominoes have the same projection to $B$. So $T$ and $T'$ have a common domino. Contradiction.
* If $k=3$, one path is a single domino and the other consists of a domino, a link and a domino. The ends of the second path project to the ends of the single domino, so they are neighbours. The second path therefore closes to an alternating 4-cycle inside its layer. Contradiction. ∎

$T(g,0)$ and $T(g,t)$ with $t\ne0$ have no common domino, because every black cell is joined along different axes. So $\lbrace 2\rbrace^8\times X$ has a frozen tiling for every $X$. This proves part 1 and the theorem for every $d\ge8$.

## 3. Dimensions 7, 6 and 5

The files [`tilings/2x2x2x2x2x4x4.json`](tilings/2x2x2x2x2x4x4.json), [`tilings/4x4x4x4x4x4.json`](tilings/4x4x4x4x4x4.json) and [`tilings/114x6x6x6x6.json`](tilings/114x6x6x6x6.json) list the dominoes of three frozen tilings. A SAT solver found the first two among the tilings with a symmetry group of order 8 and 32 (`code/search.py`). It found the third by growing a tube with cross-section $6\times6\times6\times6$ layer by layer from a closed end, with a symmetry group of order 16 acting on the cross-section, and joining the tube to its image under a symmetry that reverses the long axis. The whole tiling has a symmetry group of order 32. The length 114 comes from the search, and shorter boxes are not excluded. The results do not depend on the solver. Two programs check the lists from the definitions:

* `code/verify_box.py` checks that the list is a tiling and follows all alternating walks of length 4 and 6.
* `code/verify_box.js` checks the same by inspecting every unit square and every $2\times2\times2$ block.

Neither finds a flip or a trit.

| Box | Dominoes | Unit squares | $2\times2\times2$ blocks | Flips | Trits |
|---|---|---|---|---|---|
| 2×2×2×2×2×4×4 | 256 | 3,488 | 3,280 | 0 | 0 |
| 4×4×4×4×4×4 | 2,048 | 34,560 | 34,560 | 0 | 0 |
| 114×6×6×6×6 | 73,872 | 1,103,760 | 952,200 | 0 | 0 |

Reflecting the first tiling in axes 3 and 6 (counted from 0) gives a second frozen tiling without a common domino (`code/disjoint.py`). By the Lemma, $2\times2\times2\times2\times2\times4\times4\times X$ has a frozen tiling for every $X$. This proves part 2.

## 4. The cube $\lbrace 2\rbrace^d$ and longer cycles

Hartarsky, Lichev and Toninelli [(arXiv:2304.10930)](https://arxiv.org/abs/2304.10930) prove that switching alternating cycles of length at most $4d-4$ connects all tilings of $\lbrace 2\rbrace^d$. They remark that finding the smallest sufficient length "is a rather sensitive matter". By part 1, length 6 is not sufficient for any $d\ge8$.

The shortest alternating cycle of $T(g,0)$ has length 8 for $q=8$ and every allowed $g$ (`code/shortest_cycle.py`). So this family says nothing about length 8.

According to a SAT solver, $\lbrace 2\rbrace^d$ has no frozen tiling for $4\le d\le7$. For $d=2$ and $d=3$ there is none either. So 8 is the smallest dimension $d\ge2$ in which this cube has one. The solver's answers have no certificate.

## 5. Dimension 4 and small boxes

Dimension 4 is open. [DIMENSION4.md](DIMENSION4.md) contains what is proved: the boxes a×b×2×2 are connected by flips and trits, and a frozen tiling of a four-dimensional box must satisfy strong conditions. It also lists four-dimensional boxes without a frozen tiling. A box can also fail to be connected without having a frozen tiling.

According to a SAT solver, again without certificates, the five-dimensional boxes 2×2×2×2×2, 2×2×2×2×3, 2×2×2×4×4 and 2×3×3×3×3 have no frozen tiling.

## Status

No mathematician has reviewed the proofs in this file and in DIMENSION4.md yet.
