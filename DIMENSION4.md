# Dimension 4: what is proved

Do flips and trits connect all tilings of every four-dimensional box of even volume? This is open. In three dimensions the answer is [yes](https://github.com/SeanHiseman/Connectivity-of-domino-tilings-in-3D-boxes), and in every dimension $d\ge5$ it is [no](PROOF.md). The definitions are those of [PROOF.md](PROOF.md). *Joined* means joined by flips and trits.

**Theorem A.** Any two tilings of the box $a\times b\times2\times2$ are joined, for all $a,b\ge1$.

**Theorem B.** Let $T$ be a tiling of a four-dimensional box with all sides at least 2. Choose two of the axes. Project all dominoes of $T$ that do not run along them to the rectangle spanned by the other two axes. Each projected domino joins two neighbouring cells of the rectangle and leaves each of them in the direction of the other.

1. If, for some choice, the projected dominoes leave every cell of the rectangle in at most two directions, then $T$ is joined to every tiling in which some axis is not used.
2. If $T$ is frozen, then for each of the six choices some cell of the rectangle is left in at least three directions. The same holds if $T$ contains a nonempty locked set.

A set $D$ of dominoes is *locked* if no flip and no trit of any tiling that contains $D$ uses a domino of $D$. A locked set also separates tilings, because no move can create or destroy it.

The theorems use the theorem for three-dimensional boxes. Its proof is [EVERYBOX.md](https://github.com/SeanHiseman/Connectivity-of-domino-tilings-in-3D-boxes/blob/main/notes/EVERYBOX.md), and section 2 below also uses the lemmas of that proof.

## 1. Set-up

Let $G$ be a finite bipartite graph and $X=[a]\times[b]\times G$. A cell $(i,j,g)$ has neighbours in direction $a$, in direction $b$, and along the edges of $G$. A box is of this form for any two of its axes, with the grid graph of the other axes as $G$. *Moves* of $X$ are switches of alternating 4-cycles, and of alternating 6-cycles in the cubes (square of $[a]\times[b]$) × (edge of $G$). In a box they are flips and trits, apart from 6-cycles with a chord, which amount to two flips. *Frozen* means that there is no move.

*Slab* $y$ consists of the floors $j=y$ and $j=y+1$. A *site* is a pair $(i,g)$, coloured black or white by the bipartition of $[a]\times G$. A site is *vertical* if a $b$-domino joins its two cells of the slab. A *hole* is a cell of the slab whose $b$-domino leaves the slab. The other cells lie in $a$-dominoes and $G$-dominoes and are called *horizontal*.

## 2. Tubes

Let $C_m$ be the circle with an even number $m\ge4$ of vertices. In this section only cycles that do not wind round the circle count as moves. So for $m=4$ the circle over a single cell $(i,j)$ is not a move here. The *flux* of a tiling of $[a]\times[b]\times C_m$ is the number of dominoes across a fixed cut of the circle, counted $+1$ if the even end comes first in the positive direction and $-1$ otherwise. A move does not change it, because its cycle crosses the cut equally often in both directions.

**Theorem 1.** Two tilings of $[a]\times[b]\times C_m$ are joined exactly if they have the same flux.

**Step 1: every tiling is joined to one without $b$-dominoes.** Follow sections 1 to 5 of EVERYBOX.md with the cylinder $[a]\times C_m$ in place of the rectangle. Its faces are the sites, and its vertices lie on $a+1$ circles, of which the first and the last are the two *rims*. The following changes.

* *Colours.* The cylinder has as many black as white sites. So $e=4M_w-2H_b=4M_b-2H_w$ holds as before.
* *Lemma 1.* The two faces at a vertex on a rim have different colours. Every other vertex has four different faces, since $m\ge3$. For $m\ge4$ the two neighbours of a site on the circle are different, so the table in section 2 holds. The flow is conserved at every vertex, and there are no box corners.
* *Lemma 2.* Draw the cylinder as a ring in the plane. A simple closed curve then has two sides, also if it goes round the ring. On either side all vertices and all charges have even degree. So the count is even on both sides.
* *Lemma 3.* The proof uses Lemma 2, the order of the ends at one vertex, and that two joined sites share exactly one grid edge, which is true for $m\ge3$. The curve may go round the ring.
* *Lemma 4, case 1.* Every move of the proof lies in the block of one vertex. So it uses a single edge of the circle and does not wind.
* *Lemma 5.* Suppose that no line joins a black to a white vertical. Then the $4M_w$ lines that end at white verticals start at black holes, which send out $2H_b$ lines. So $e\le0$.

Let $u_y$ be the number of $b$-dominoes in slab $y$. Among all tilings joined to the given one take one with the least sum of the $u_y$. Then each slab has the fewest verticals that moves inside it can reach. By Lemmas 3 and 4 no line joins a black to a white vertical, so $e\le0$, that is, $2u_y\le u_{y-1}+u_{y+1}$ for every slab, with 0 at both ends. So $u$ is convex, not negative, and 0 at both ends. Hence all $u_y$ are 0. ∎

**Step 2: every tiling is joined to one in which all dominoes run along the circle.** By step 1 we may take each floor $j$ to be a tiling of the cylinder $[a]\times C_m$, with flux $F_j$. Its $a$ cells before the cut show that $F_j$ lies between minus the number of odd ones and the number of even ones. A column $(i,j)\times C_m$ has two tilings, one that crosses the cut and one that does not. So some tiling of the floor by columns has flux $F_j$.

It remains to join two tilings $t,t'$ of a cylinder with the same flux. Define a height $h$ on the vertices: along an edge with a black face on its left $h$ grows by 1, or falls by 3 if a domino of $t$ crosses the edge. The changes round every face add up to 0, and so do those round a rim, so $h$ is well defined. Define $h'$ in the same way for $t'$. Then $h-h'$ is constant on each rim, and the two constants agree because the fluxes agree. Choose the heights so that both constants are 0. Then $h-h'$ is a multiple of 4 everywhere.

Let $t\ne t'$. Exchange them if necessary, so that $M=\max(h-h')>0$. Among the vertices with $h-h'=M$ let $p$ be one with the largest $h(p)$. It is not on a rim. Two opposite edges at $p$ lead away from $p$ with a black face on the left. Let $pq$ be one of them. If no domino of $t$ crossed it, then $h(q)=h(p)+1$, while $h'(q)-h'(p)$ is 1 or $-3$. So $(h-h')(q)\ge M$, hence $=M$, and $h(q)>h(p)$. This contradicts the choice of $p$. So dominoes of $t$ cross both edges. They form a square around $p$, and the flip lowers $h(p)$ by 4. This lowers the sum of $|h-h'|$. Repeat until $t=t'$. ∎

**Step 3: columns.** Call a column positive if its dominoes point in the positive direction from their even ends. The flux is the number of positive columns minus the number of columns whose cell before the cut is odd. Take two neighbouring columns, one positive and one negative. Their dominoes are parallel. Flip all $m/2$ pairs to dominoes between the columns, and flip them back the other way. Now the two columns have exchanged their signs. As $[a]\times[b]$ is connected, any two tilings by columns with the same number of positive columns are joined. This proves Theorem 1. ∎

**Proof of Theorem A.** The square $2\times2$ is the circle $C_4$, and the moves of step 1 are flips and trits of the box. So every tiling is joined to one without $b$-dominoes. Each of its floors is a tiling of $a\times2\times2$, and all tilings of this box are joined. ∎

## 3. Frozen tilings and branching

Give the edges of $G$ weights $w_e\ge0$, and let $W(g)$ be the sum of the weights of the edges at $g$. For a set of $b$-dominoes let $W$ be the sum of $W(g)$ over them. Let $V_y$ be the set of $b$-dominoes in slab $y$ over one of the two colours of sites, and $V'_y$ those over the other colour.

**Proposition 2.** If a tiling of $X$ is frozen, then for every slab $y$ and either colour

$$2W(V_y)\le W(V'_{y-1})+W(V'_{y+1})+\sum\max(0,\ W(g)-2w_e).$$

The sum runs over the cells of $G$-dominoes in floors $y$ and $y+1$ at sites of the other colour. Here $g$ is the vertex of the cell and $e$ the edge of its domino.

*Proof.* Let the colour of $V_y$ be black. For an edge $e=gg'$ of $G$ and $-1\le i\le a-1$, the *block* $v=(i,e)$ consists of those of the sites $(i,g),(i,g'),(i+1,g),(i+1,g')$ that exist. So it has four sites, or two at a wall. Let $d_v(t)$ be the number of horizontal cells of the site $t$ whose domino lies inside the block. Every such domino has a black and a white end, so the $d_v(t)$ have the same sum over the black and over the white sites of $v$. (1)

We mark pairs $(v,u)$ of a block $v$ and a white site $u$ of $v$ with $d_v(u)=0$ that is not vertical.

*Start.* Let $x$ be a black vertical site in a block $v$ with four sites, and $x'$ the other black site. Then $d_v(x')\le1$. Otherwise both dominoes of $x'$ lie in the block. If they go to different white sites, they form a trit with the vertical of $x$. If they go to the same one, they form a flip. By (1) the two white sites have $d_v$-sum $d_v(x')\le1$. So $2-d_v(x')$ of them have $d_v=0$, and none has $d_v=2$. This is at least the number of black verticals in $v$, because $d_v(x')=0$ if $x'$ is vertical too. No white site of $v$ is vertical, since it would form a flip with $x$. If $v$ has only two sites, the white one has $d_v=0$ by (1) and is not vertical. So the black verticals of each block can be given different marks.

*Continue.* Let $u$ be a white site with a mark, and $v'$ a block with $d_{v'}(u)=2$. It has four sites, because in a block with two sites the two dominoes of $u$ would form a flip. Let $u'$ be the other white site and $s,s'$ the black ones. If $d_{v'}(s)=2$, there is a flip: either both floors join $u$ to $s$, or in some floor $u$ is joined to $s'$ and $s$ to $u'$, and these dominoes are parallel sides of a square. So $d_{v'}(s),d_{v'}(s')\le1$. By (1) their sum is $2+d_{v'}(u')$. So both are 1, and $d_{v'}(u')=0$. Now $u$ is joined to $s$ in one floor and to $s'$ in the other. So $u'$ is not vertical, or there would be a trit. Mark $(v',u')$.

A start and a continuation never occur at the same block, because a start excludes $d_v=2$ at white sites. There is at most one continuation at a block, because $d_{v'}(u')=0$. So no pair is marked twice.

*Count.* Take all marks reached in this way, and let $R$ be the set of white sites with a mark. Give the mark $(v,u)$ the weight $w_e$ of the edge of $v$. For a site $u$ let $\mathrm{in}(u)$ and $\mathrm{out}(u)$ be the total weight of the blocks $v$ at $u$ with $d_v(u)=0$ and with $d_v(u)=2$. A black vertical over $g$ starts in two blocks for each edge at $g$, with total weight $2W(g)$. So

$$2W(V_y)+\sum_{u\in R}\mathrm{out}(u)=\text{weight of all marks}\le\sum_{u\in R}\mathrm{in}(u).$$

The difference $\mathrm{in}(u)-\mathrm{out}(u)$ is the sum of $w_e(1-d_v(u))$ over the blocks at $u$, whose total weight is $2W(g)$. An $a$-domino at $u$ lies in one block for each edge at $g$, with weight $W(g)$. A $G$-domino over $e$ lies in two blocks, with weight $2w_e$. So each of the two cells of $u$ contributes $W(g)$ if it is a hole, 0 if it is in an $a$-domino, and $W(g)-2w_e$ if it is in a $G$-domino. The holes at white sites belong to $V'_{y-1}$ and $V'_{y+1}$. ∎

**Theorem 3.** Let every vertex of $G$ have degree at most 2. Then a frozen tiling of $[a]\times[b]\times G$ has no $a$-domino and no $b$-domino over a vertex of degree 1 or 2.

*Proof.* Take all weights 1. For degree 2 we have $W(g)-2w_e=0$, and for degree 1 it is $-1$. So the last sum in Proposition 2 is 0. Put $f(y)=W(V_y)$, with the colour black for even $y$ and white for odd $y$. Then $2f(y)\le f(y-1)+f(y+1)$ for $0\le y\le b-2$, and $f(-1)=f(b-1)=0$. So $f$ is convex, not negative, and 0 at both ends. Hence $f=0$. The same holds with the colours exchanged, and with $a$ and $b$ exchanged. ∎

**Corollary (known, [arXiv:2304.10930](https://arxiv.org/abs/2304.10930)).** A three-dimensional box with all sides at least 2 has no frozen tiling.

*Proof.* Here $G$ is a path. By Theorem 3 all dominoes run along $G$. A path has only one such tiling, so neighbouring columns carry parallel dominoes side by side. This is a flip. ∎

**Proof of Theorem B, part 2, for frozen tilings.** Let $T$ be frozen, let $a$ and $b$ be the chosen axes, and let $E$ be the graph of the projected dominoes on the rectangle. Then $T$ is also a frozen tiling of $[a]\times[b]\times E$. Suppose that all degrees in $E$ are at most 2. If a vertex $g$ has degree 0, then $[a]\times[b]\times\lbrace g\rbrace$ is tiled by itself and has a flip. So all degrees are 1 or 2, and by Theorem 3 all dominoes run along $E$. Then each of the $ab$ copies of the rectangle is tiled by itself and has a flip. Contradiction. ∎

The same proof works in dimension 5. There the last step uses the corollary.

**The main class.** *All tilings of a four-dimensional box in which some axis is not used are joined.* Take first the tilings that do not use axis $k$. Every floor across $k$ is a three-dimensional box of even volume, so these tilings are joined. Now suppose that there are tilings that do not use $k$ and tilings that do not use $l$. Let $p,q$ be the other two sides. If $pq$ is even, some tiling uses neither $k$ nor $l$. If $pq$ is odd, the sides along $k$ and along $l$ are both even. Then the tiling with all dominoes along $k$ and the one with all along $l$ are joined by flips in the planes of these two axes. ∎

**Proof of Theorem B, part 1.** The components $K$ of $E$ are paths, single vertices and even circles of length at least 4. $T$ splits into tilings of the pieces $[a]\times[b]\times K$. We may assume that every $[a]\times K$ has an even number of cells. This is clear if $a$ is even, and if $b$ is even we exchange $a$ and $b$. If both are odd, every path $K$ has an even number of vertices, because its piece is tiled. For a path $K$ the piece is a box of dimension at most 3, and all its tilings are joined. Every move uses at most one edge of $K$, so it is also a move of the four-dimensional box when $K$ is bent. So the tiling of the piece is joined to one without $b$-dominoes. For a circle $K$ use step 1 of Theorem 1. So $T$ is joined to a tiling without $b$-dominoes, which lies in the main class. ∎

**Proof of Theorem B, part 2, for locked sets.** Let $T$ contain a nonempty locked set $D$, and suppose that the conclusion fails for some choice of axes. By part 1, $T$ lies in the main class. No move changes $D$, so every tiling of the main class contains $D$. Let $x\in D$ run along axis $k$. If the other three sides have an even product, some tiling does not use $k$, a contradiction. Otherwise the side along $k$ is even, and the tiling with all dominoes along $k$ lies in the main class. It contains $x$, and a flip with a neighbouring column removes $x$. Contradiction. ∎

**The bound on the degree in Theorem 3.** For the star with a centre 0 and four arms 1, 2, 3, 4 there is a frozen tiling of $[2]\times[4]\times G$ with 20 dominoes. Rows are $i$ and columns are $j$. A number is the vertex of $G$ at the other end of the domino.

```
centre 0      vertex 1      vertex 2      vertex 3      vertex 4
3 4 1 2       > < 0 v       v > < 0       0 > < v       v 0 > <
1 2 3 4       0 > < ^       ^ 0 > <       > < 0 ^       ^ > < 0
```

So Theorem 3 does not extend to degree 4. This product is not a box, so it does not decide dimension 4.

**Proposition 4.** Let $a,b\ge2$ and let a tiling of $[a]\times[b]\times G$ be frozen. Let $M_e$ be the number of dominoes over the edge $e$, and $k_e$ the number of those over the four corners of $[a]\times[b]$. Then $2M_e\le k_e-2+\sum M_{e'}$, where the sum runs over the other edges $e'$ that share an end with $e$.

*Proof.* Let $e=gg'$. Consider the cubes $q\times e$, where $q$ runs over the $(a+1)(b+1)$ unit squares of the plane that meet $[a]\times[b]$ in 4, 2 or 1 cells.

* If $q$ has 4 cells, the cube contains at most 2 dominoes. A floor contains at most one, and dominoes over $e$ are never side by side, or there is a flip. If two dominoes lie over $e$, they stand on a diagonal and leave no room for others. If one lies over $e$, at the cell $t$, then a domino inside a floor covers the cell opposite to $t$, and one in each floor would give a flip or a trit.
* If $q$ has 2 cells, the cube contains at most 1 domino, or there is a flip.
* If $q$ has 1 cell, the cube contains at most the domino over $e$.

Every domino over $e$ lies in 4 cubes. Every domino inside the floor $g$ or $g'$ lies in 2. The floor $g$ has $(ab-M(g))/2$ of them, where $M(g)$ is the sum of $M_{e'}$ over all edges $e'$ at $g$. So

$$4M_e+2ab-M(g)-M(g')\le2(a-1)(b-1)+2(a-1)+2(b-1)+k_e=2ab-2+k_e.$$

Here $M(g)+M(g')=2M_e+\sum M_{e'}$. ∎

For the star with three arms the sum of the three inequalities gives $k_1+k_2+k_3\ge6$. But the four corner cells of the centre lie in only four dominoes. So $[a]\times[b]\times$ (star with three arms) has no frozen tiling for $a,b\ge2$.

## 4. Sets that block all flips are large

The simplest way to make a locked set is to let its own dominoes block all moves. For flips this means the following condition on a set $D$ of disjoint dominoes.

(∗) If a domino of $D$ is one side of a unit square of the box, then the opposite side is not in $D$, and at least one of its two cells is covered by $D$.

**Lemma 5.** Let $B$ be a box of any dimension with sides $n_i\ge2$, and let $I$ be a set of at least two axes. Put $M=\sum_{i\in I}(n_i-1)$ and $p=\min(\lfloor M/2\rfloor,\ M-\max_{i\in I}(n_i-1))$. Let $D$ be nonempty with property (∗). Then for each corner of the box spanned by the axes in $I$, the set $D$ covers a cell whose $I$-coordinates have distance at least $p+1$ from this corner. (Distance is the sum of the coordinate differences.)

*Proof.* Take the corner 0. *Covered* means covered by $D$. Let the level $f(x)$ of a cell be the sum of $x_i$ over $I$, and $R$ the largest level of a covered cell. If $R=M$, we are done, since $M\ge2$ and so $M\ge p+1$. Let $R<M$, and let $x$ be a covered cell of level $R$. Some $i\in I$ has $x_i<n_i-1$. If the partner of $x$ were $x\pm e_c$ with $c\notin I$, the opposite side $x+e_i,\ x\pm e_c+e_i$ of the square would have level $R+1$, so neither of its cells would be covered. This contradicts (∗). So the partner is $x-e_a$ with $a\in I$.

Fix the coordinates outside $I$. This gives a slice, which is a box with the axes $I$. Choose it so that it contains a covered cell of level $R$. Let $A$ be the set of covered cells of level $R$ in the slice, and $C$ the set of their partners. Then $|C|=|A|$, and $C$ has level $R-1$. Every neighbour of $C$ of level $R$ in the slice lies in $A$: let $y\in C$ have the partner $y+e_a$, and let $y+e_b$ be in the slice, $b\ne a$. Then $y+e_a+e_b$ is in the slice and has level $R+1$, so it is not covered. By (∗) $y+e_b$ is covered.

Let $L_k$ be the set of cells of level $k$ in the slice. A product of chains has the normalized matching property (Harper 1974; Hsieh and Kleitman 1973). So the neighbours of $C$ make up at least the fraction $|C|/|L_{R-1}|$ of $L_R$. They are at most $|A|=|C|$ cells, so $|L_R|\le|L_{R-1}|$. The level sizes increase strictly up to level $p$, as shown next. So $R\ge p+1$.

*Level sizes.* Use induction on $|I|$. Let $n$ be the longest side, $s_k$ the level sizes of the box of the other sides, and $m=M-(n-1)$ its top level. The $s_k$ are symmetric about $m/2$ and do not decrease up to $m/2$. Let $1\le k\le p$, so $k\le m$. Then $|L_k|-|L_{k-1}|=s_k-s_{k-n}$. If $k<n$, this is $s_k>0$. Let $k\ge n$, so $m\ge n$ and there are at least two other sides. Put $j=k-n$ and $k'=\min(k,m-k)$. Then $s_{k'}=s_k$, and $j<k'$ because $j+k=2k-n\le M-n<m$. Let $n'\le n$ be the longest of the other sides. By induction $s$ increases strictly up to $\min(\lfloor m/2\rfloor,\ m-n'+1)$. This number is larger than $j$, because $j<k'\le\lfloor m/2\rfloor$ and $j\le m-n<m-n'+1$. So $s_j<s_{j+1}\le s_{k'}=s_k$. ∎

For two axes of a cube the lemma says that the projection of $D$ reaches past the antidiagonal from all four corners.

**Consequence.** No nonempty finite set of dominoes in $\mathbb Z^d$ with $d\ge2$ has property (∗). Otherwise put it in the middle of a very large cube. So a small cluster cannot block all flips by itself. It needs the walls of the box.

## 5. Symmetries of frozen tilings

**Lemma 6.** A frozen tiling of a four-dimensional box has no symmetry of order 3.

*Proof.* A symmetry of order 3 permutes three axes of equal length in a cycle. After reflecting some axes it is $g(x_1,x_2,x_3,t)=(x_3,x_1,x_2,t)$. It fixes the cells with $x_1=x_2=x_3$, so it fixes their partners too, and these differ from them only in $t$. Hence 0000–0001 and 1110–1111 are dominoes. Consider the partner of 1000.

* It is not 0000, which is taken, and not 1001, which gives a flip with 0000–0001.
* If it is 1100 or 1010, this domino and its two images under $g$ form a trit in the block $t=0$, without the corners 0000 and 1110.

If the three equal sides are 2, no partner is left. Otherwise 1000–2000 is a domino, and so is its image 0100–0200. Now consider the partner of 1100. The cells 1000, 0100 and 1110 are taken. The partners 2100, 1200 and 1101 give flips with 1000–2000, 0100–0200 and 1110–1111. No partner is left. ∎

The symmetries of a four-dimensional box form a group whose order divides $2^7\cdot3$. So the symmetry group of a frozen tiling has order a power of 2.

**Lemma 7.** Let a box of dimension $d\ge2$ have an even side $n$, and let its other sides have product at least 4. A tiling without flips is not invariant under the reflection $x\mapsto n-1-x$ in this side alone.

*Proof.* Suppose it is, and take the layer $x=n/2-1$. A domino inside the layer and its mirror image form a flip. So every cell of the layer is joined along the axis, either across the middle or away from it. Two neighbours in the layer that do the same form a flip. So the cells joined across the middle are exactly one colour class of the layer, and there are at least two of them. Dominoes cover the rest of this half of the box. But the half has at most one more cell of one colour than of the other, so removing two or more cells of the same colour does not leave equally many of both. Contradiction. ∎

## 6. Boxes without a frozen tiling

According to a SAT solver, without certificates, these four-dimensional boxes have no frozen tiling: 2×3×3×3, 4×4×5×5, and for every N ≥ 2 the boxes 2×3×8×N, 2×3×10×N, 2×4×6×N, 2×4×8×N, 2×5×6×N, 2×6×6×N, 3×3×4×N, 3×3×6×N, 3×4×6×N, 3×5×6×N and 4×4×4×N. For large N the first two to five layers already cannot be covered without a flip or a trit (`code/layers.py`). These boxes could still fail to be connected in another way. The boxes a×b×2×2 are connected by Theorem A.

## 7. Frozen tilings of tubes (computed)

Theorem 1 does not extend to tubes with a three-dimensional cross-section, and the long sides of a box are no obstacle to a frozen tiling.

**Computed result.** The infinite tubes $4\times4\times4\times\mathbb Z$, $2\times4\times8\times\mathbb Z$, $4\times4\times8\times\mathbb Z$ and $6\times6\times6\times\mathbb Z$ have frozen tilings with period 4 along the tube and flux 0.

The flux is defined as in section 2. The tilings are the files in [`tubes/`](tubes). A computer search found them. The result rests only on the files and on the two programs that check them:

* `code/verify_tube.py` follows all alternating walks of length 4 and 6 in the infinite tube.
* `code/verify_tube.js` inspects every unit square and every $2\times2\times2$ block.

| Cross-section | Dominoes per period | Unit squares | $2\times2\times2$ blocks | Flips | Trits |
|---|---|---|---|---|---|
| 4×4×4 | 128 | 1,008 | 540 | 0 | 0 |
| 2×4×8 | 128 | 920 | 460 | 0 | 0 |
| 4×4×8 | 256 | 2,176 | 1,212 | 0 | 0 |
| 6×6×6 | 432 | 3,960 | 2,300 | 0 | 0 |

**Consequence.** Let $S$ be one of these cross-sections and $m\ge8$ a multiple of 4. Then $S\times C_m$ has two tilings of flux 0 that are not joined. One is the frozen tiling. In the other, every layer $S\times\lbrace t\rbrace$ is tiled by parallel dominoes, so it has a flip and is a different tiling. For $m\ge8$ no cycle of length 4 or 6 winds round the circle, so no such cycle is excluded here. For $[a]\times[b]\times C_m$ the flux alone decides, by Theorem 1.

The flux 0 matters. A closed box has flux 0 through every cross-section. Frozen tilings of tubes with a large flux are trivial: let all dominoes run along the tube and point the same way from their even ends.

This does not decide dimension 4. A box also has two ends, and no frozen tiling that closes an end of such a tube is known.

## 8. Computer checks

The proofs do not depend on these. Section 7 does.

* `code/classes.js` lists all tilings and finds their classes. The boxes 1×2, 1×5, 2×2, 2×3, 2×4 and 3×3 times 2×2 have one class each. For 21 tubes up to 2×4×C₄, 3×3×C₄ and 2×3×C₆ the classes are the flux values.
* `code/cylinder.js` tests the lemmas used in step 1 of Theorem 1 and carries out every line move by move. It covers every slab, with any holes and every non-crossing pairing, on seven cylinders up to 2×C₆ and 3×C₄, and random slabs on 4×C₄, 3×C₆ and 2×C₈.
* `code/star.py` checks the tiling of $[2]\times[4]\times$ (star with four arms) from the definition.
