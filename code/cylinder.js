// Tests step 1 of Theorem 1 in DIMENSION4.md: Lemmas 1 to 5 of the three-dimensional proof on the cylinder [a] x C_m.
// usage: node cylinder.js a m [samples] [seed]     without samples: every slab, with any holes
//        node cylinder.js a m 0 1 part/parts       one part of the full list, for example 0/9
// On each slab: Lemma 1; Lemma 2 for simple closed curves of arcs and at most one interior grid edge, on both sides;
// for every non-crossing pairing Lemma 3 (loops cut as in the proof), Lemma 4 case 1 (each line carried out move by move),
// and Lemma 5 without corners (no line from a black to a white vertical => e <= 0).
const a=+process.argv[2], m=+process.argv[3], samples=+(process.argv[4]||0); let seed=+(process.argv[5]||1);
const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
const S=a*m, site=(i,g)=>i*m+((g%m)+m)%m, col=s=>((Math.floor(s/m)+s%m)%2); // 0 black
const NV=(a+1)*m, vert=(r,e)=>r*m+((e%m)+m)%m;   // vertex (r,e): between rows r-1,r and between g=e-1,e
// corners of site (i,g) in cyclic order; side k joins corner k and k+1
const C=[],SIDE=[];
for(let s=0;s<S;s++){const i=Math.floor(s/m),g=s%m;
  C.push([vert(i,g),vert(i+1,g),vert(i+1,g+1),vert(i,g+1)]);
  SIDE.push([site(i,g-1), i+1<a?site(i+1,g):-1, site(i,g+1), i>0?site(i-1,g):-1]);}
// faces round a vertex in cyclic order, with the corner index of the vertex in the face
const F=[];for(let v=0;v<NV;v++){const r=Math.floor(v/m),e=v%m;F.push([[r,e],[r-1,e],[r-1,e-1],[r,e-1]].filter(x=>x[0]>=0&&x[0]<a).map(x=>{const s=site(x[0],x[1]);return [s,C[s].indexOf(v)];}));}
// matchings of one floor (partner side or -1)
const floors=[];(function rec(s,p){while(s<S&&p[s]!==-2)s++;if(s===S){floors.push(p.slice());return;}
  p[s]=-1;rec(s+1,p);p[s]=-2;
  for(let k=0;k<4;k++){const t=SIDE[s][k];if(t>=0&&p[t]===-2){p[s]=k;p[t]=(k+2)%4;rec(s+1,p);p[t]=-2;p[s]=-2;}}})(0,new Array(S).fill(-2));
const fail=(msg,o)=>{console.log('FAIL',msg,JSON.stringify(o));process.exit(1);};
const st={slabs:0,pairs:0,curves:0,winding:0,pairings:0,lines:0,cuts:0,windlines:0,executed:0,flips:0,trits:0,noline:0,maxe:-99,a_b_c:0};
const dv=(p,q,s,k)=>{let d=0;for(const x of [p[s],q[s]])if(x>=0&&(x===k||x===(k+3)%4))d++;return d;}; // corner k lies on sides k-1 and k
function structure(p,q){ // arcs: [site,from corner,to corner]; halves [site,corner]
  const arcs=[],half=[],val=[];
  for(let s=0;s<S;s++){const d=[0,1,2,3].map(k=>dv(p,q,s,k));val.push(d.map(x=>col(s)===0?1-x:x-1));
    const h=(p[s]>=0)+(q[s]>=0);
    if(h===2){if(p[s]===q[s]){const k=p[s];arcs.push([s,k,(k+3)%4]);arcs.push([s,(k+1)%4,(k+2)%4]);}
      else if((p[s]+2)%4!==q[s]){const k=d.indexOf(2);arcs.push([s,k,(k+2)%4]);}}
    else for(let k=0;k<4;k++)if(d[k]===0)half.push([s,k]);
    // the table: ends exactly where d != 1
    let n=0;for(const x of d)if(x!==1)n++;
    const m2=arcs.filter(x=>x[0]===s).length*2+half.filter(x=>x[0]===s).length;if(n!==m2)fail('table',{p,q,s,d});}
  return {arcs,half,val};}
function lemma1(val){for(let v=0;v<NV;v++){let t=0;for(const [s,k] of F[v])t+=val[s][k];if(t!==0)fail('Lemma1',{v,val});}}
// ---- Lemma 2: planar map with regions inside every face
function lemma2(p,q,str){const reg=[];let nr=2;const segs=[]; // seg: {r1,r2,u,v,type}
  const sideReg=[];
  for(let s=0;s<S;s++){const h=(p[s]>=0)+(q[s]>=0),sr=[0,0,0,0];
    if(h===2&&p[s]===q[s]){const k=p[s],A=nr++,M=nr++,B=nr++;sr[(k+3)%4]=A;sr[k]=M;sr[(k+2)%4]=M;sr[(k+1)%4]=B;
      segs.push({r1:A,r2:M,u:C[s][k],v:C[s][(k+3)%4],t:'arc'});segs.push({r1:M,r2:B,u:C[s][(k+1)%4],v:C[s][(k+2)%4],t:'arc'});}
    else if(h===2&&(p[s]+2)%4!==q[s]){const k=[0,1,2,3].find(k=>dv(p,q,s,k)===2),A=nr++,B=nr++;sr[k]=A;sr[(k+1)%4]=A;sr[(k+2)%4]=B;sr[(k+3)%4]=B;
      segs.push({r1:A,r2:B,u:C[s][k],v:C[s][(k+2)%4],t:'arc'});}
    else if(h===2){const A=nr++;sr.fill(A);}
    else if(h===0){for(let k=0;k<4;k++)sr[k]=nr++;for(let k=0;k<4;k++)segs.push({r1:sr[k],r2:sr[(k+3)%4],u:C[s][k],v:-1,t:'half'});}
    else {const k=p[s]>=0?p[s]:q[s],P=nr++,Q=nr++;sr[(k+2)%4]=P;sr[k]=sr[(k+1)%4]=sr[(k+3)%4]=Q;
      segs.push({r1:P,r2:Q,u:C[s][(k+2)%4],v:-1,t:'half'});segs.push({r1:P,r2:Q,u:C[s][(k+3)%4],v:-1,t:'half'});}
    sideReg.push(sr);}
  for(let s=0;s<S;s++)for(let k=0;k<4;k++){const t=SIDE[s][k];
    if(t<0)segs.push({r1:sideReg[s][k],r2:k===3?0:1,u:C[s][k],v:C[s][(k+1)%4],t:'rim'});
    else if(k===1||k===2)segs.push({r1:sideReg[s][k],r2:sideReg[t][(k+2)%4],u:C[s][k],v:C[s][(k+1)%4],t:'grid'});}
  const adj=Array.from({length:NV},()=>[]);segs.forEach((x,j)=>{if(x.t==='arc'||x.t==='grid'){adj[x.u].push([x.v,j]);adj[x.v].push([x.u,j]);}});
  const test=cyc=>{const par=new Int32Array(nr).map((_,i)=>i),f=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;};
    const inC=new Set(cyc.segs);segs.forEach((x,j)=>{if(!inC.has(j))par[f(x.r1)]=f(x.r2);});
    const roots=new Set();for(let i=0;i<nr;i++)roots.add(f(i));if(roots.size!==2)fail('Jordan',{p,q,cyc});
    const on=new Set(cyc.vs),cnt={};for(const r of roots)cnt[r]=0;
    segs.forEach((x,j)=>{if(inC.has(j)||(x.t!=='arc'&&x.t!=='half'))return;const r=f(x.r1);if(f(x.r2)!==r)fail('sides',{});
      if(on.has(x.u))cnt[r]++;if(x.v>=0&&on.has(x.v))cnt[r]++;});
    for(const r in cnt)if(cnt[r]%2)fail('Lemma2',{p,q,cyc,cnt});
    st.curves++;if(f(0)!==f(1))st.winding++;};
  // simple cycles, smallest vertex first, each once (second vertex/segment order)
  for(let v0=0;v0<NV;v0++){const vs=[v0],es=[],on=new Uint8Array(NV);on[v0]=1;
    (function dfs(v,g){for(const [w,j] of adj[v]){if(es.includes(j))continue;const gg=g+(segs[j].t==='grid');if(gg>1)continue;
      if(w===v0&&es.length>=1){if(es[0]<j){test({vs:vs.slice(),segs:es.concat(j)});}continue;}
      if(w<=v0||on[w])continue;on[w]=1;vs.push(w);es.push(j);dfs(w,gg);es.pop();vs.pop();on[w]=0;}})(v0,0);}
}
// ---- pairings, lines
function pairingsAt(v,val){const ends=[];for(const [s,k] of F[v])if(val[s][k]!==0)ends.push({s,k,x:val[s][k]});
  if(ends.length===0)return [[]];
  if(ends.length===2)return [[[ends[0],ends[1]]]].map(P=>P.map(([x,y])=>x.x>0?[x,y]:[y,x]));
  const P=[];for(const pr of [[[0,1],[2,3]],[[1,2],[3,0]]]){if(pr.every(([x,y])=>ends[x].x!==ends[y].x))P.push(pr.map(([x,y])=>ends[x].x>0?[ends[x],ends[y]]:[ends[y],ends[x]]));}
  if(P.length===0)fail('no pairing',{v});return P;}
const key=(s,k)=>s*4+k;
function lines(p,q,str,next){ // next: Map in-end key -> out-end key at each vertex.  returns lines [{S,T,steps:[{t(face out of), v, t'}]}]
  const arcTo={};for(const [s,x,y] of str.arcs){const f=str.val[s][x]<0?x:y,g=f===x?y:x;arcTo[key(s,f)]=key(s,g);} // out of vertex x into s (val -1) ... into vertex y (val +1)
  const res=[];const seen=new Set();
  for(const [s,k] of str.half)if(str.val[s][k]>0){let cur=key(s,k);const L=[];for(;;){const o=next.get(cur);seen.add(cur);const t=cur>>2,t2=o>>2;L.push([t,C[t][cur&3],t2,cur,o]);
      if(arcTo[o]===undefined){res.push({S:s,T:t2,L});break;}cur=arcTo[o];if(L.length>500)fail('long',{});}}
  return res;}
function winds(L){let w=0;for(let j=1;j<L.length;j++){let d=(L[j][1]%m)-(L[j-1][1]%m);if(d>m/2)d-=m;if(d<-m/2)d+=m;w+=d;}return Math.abs(w)>=m;}
// ---- slab state for moves: D[f][s] = side or 'V' (4) or hole (5)
function applyLine(p,q,M,L,x,y){const D=[p,q].map(r=>r.map((k,s)=>k>=0?k:(M[s]?4:5)));const nb=(s,k)=>SIDE[s][k];
  const isV=s=>D[0][s]===4;const link=(f,s,t)=>{for(let k=0;k<4;k++)if(nb(s,k)===t){D[f][s]=k;D[f][t]=(k+2)%4;return;}fail('notadj',{s,t});};
  const partner=(f,s)=>D[f][s]<4?nb(s,D[f][s]):-1;const inBlock=(v,s)=>F[v].some(z=>z[0]===s);
  const flipVV=(s,t)=>{if(!isV(s)||!isV(t))fail('flipVV',{});link(0,s,t);link(1,s,t);st.flips++;};
  const flipSt=(s,t)=>{if(partner(0,s)!==t||partner(1,s)!==t)fail('flipSt',{s,t});D[0][s]=D[1][s]=D[0][t]=D[1][t]=4;st.flips++;};
  const step=(v,t,t2)=>{if(!isV(t))fail('step: no vertical',{L,t,t2});const u0=partner(0,t2),u1=partner(1,t2);if(u0<0||u1<0||!inBlock(v,u0)||!inBlock(v,u1))fail('step: dominoes gone',{L,t,t2});
    if(u0===u1){flipSt(t2,u0);flipVV(t,u0);if(!isV(t2))fail('x',{});}
    else{link(0,t,u0);link(1,t,u1);D[0][t2]=D[1][t2]=4;st.trits++;}};
  const birth=(v,t,t2)=>{for(let f=0;f<2;f++){const A=partner(f,t),B=partner(f,t2);if(A<0||B<0||!inBlock(v,A)||!inBlock(v,B))fail('birth: dominoes gone',{L,t,t2});if(A!==t2){link(f,t,t2);link(f,A,B);st.flips++;}}flipSt(t,t2);};
  for(const [t,v,t2] of L)if(col(t)===1&&col(t2)===0)birth(v,t,t2);
  for(const [t,v,t2] of L)if(col(t)===0&&col(t2)===0)step(v,t,t2);
  for(const [t,v,t2] of L.slice().reverse())if(col(t)===1&&col(t2)===1)step(v,t2,t);
  for(const [t,v,t2] of L)if(col(t)===0&&col(t2)===1)flipVV(t,t2);
  for(let s=0;s<S;s++){const want=M[s]&&s!==x&&s!==y;if(want!==isV(s))fail('Lemma4 result',{p,q,M,L});if((p[s]<0&&!M[s])!==(D[0][s]===5)||(q[s]<0&&!M[s])!==(D[1][s]===5))fail('holes',{});
    for(let f=0;f<2;f++)if(D[f][s]<4&&partner(f,partner(f,s))!==s)fail('matching',{});}
  st.executed++;}
function abc(p,q,L,where){const vs=L.map(x=>x[1]);if(new Set(vs).size!==vs.length)return false;
  const arcs=L.slice(1).map((x,j)=>({s:x[0],from:j,to:j+1}));const pos={};
  for(const r of arcs){if(pos[r.s]!==undefined)fail('Lemma3(b) '+where,{p,q,L});pos[r.s]=r.from;}
  for(const r of arcs)for(const pr of [p[r.s],q[r.s]]){const t=SIDE[r.s][pr];if(pos[t]===undefined)continue;const w=col(r.s)===1?r.s:t,b=w===t?r.s:t;
    if(pos[b]!==pos[w]+1)fail('Lemma3(c) order '+where,{p,q,L,w,b});const v=L[pos[b]][1];
    if(dv(p,q,w,C[w].indexOf(v))!==2||dv(p,q,b,C[b].indexOf(v))!==2)fail('Lemma3(c) d',{});}
  st.a_b_c++;return true;}
function doSlab(p,q,Mlist,str){ // Mlist: list of vertical sets for the same (p,q)
  const opts=[];for(let v=0;v<NV;v++)opts.push(pairingsAt(v,str.val));
  const idx=new Array(NV).fill(0);
  for(;;){const next=new Map();for(let v=0;v<NV;v++)for(const [x,y] of opts[v][idx[v]])next.set(key(x.s,x.k),key(y.s,y.k));
    st.pairings++;const ls=lines(p,q,str,next);
    const good=ls.map(ln=>{st.lines++;if(winds(ln.L))st.windlines++;let L=ln.L,nx=next,g=0;
      while(!abc(p,q,L,'after cut')){ // first vertex met a second time
        let j=0,seen=new Map();for(;;j++){if(seen.has(L[j][1]))break;seen.set(L[j][1],j);}const i=seen.get(L[j][1]);
        const in1=L[i][3],out1=L[i][4],in2=L[j][3],out2=L[j][4],v=L[i][1];const ord=F[v].map(([s,k])=>key(s,k));if(ord.length!==4)fail('deg',{});
        const o=[in1,out1,in2,out2].map(z=>ord.indexOf(z));if((o[0]-o[3]+4)%4===2)fail('Lemma3(a): forbidden order occurs',{p,q,L}); // in1 and out2 opposite = not re-pairable
        if((o[0]-o[3]+4)%2!==1||(o[1]-o[2]+4)%2!==1)fail('repair crossing',{});
        L=L.slice(0,i).concat([[L[i][0],v,L[j][2],in1,out2]],L.slice(j+1));st.cuts++;if(++g>99)fail('loop',{});}
      return {S:ln.S,T:ln.T,L};});
    for(const M of Mlist){let any=false;for(const g of good)if(M[g.S]&&M[g.T]){any=true;applyLine(p,q,M,g.L,g.S,g.T);}
      if(!any){st.noline++;let e=0;for(let s=0;s<S;s++){if(M[s])e+=2;else e-=(p[s]<0)+(q[s]<0);}if(e>st.maxe)st.maxe=e;if(e>0)fail('Lemma5',{p,q,M});}}
    let v=0;while(v<NV&&++idx[v]===opts[v].length){idx[v]=0;v++;}if(v===NV)break;}
}
function Ms(p,q,random){const c=[];for(let s=0;s<S;s++)if(p[s]<0&&q[s]<0)c.push(s);const out=[];
  if(random){for(let r=0;r<2;r++){const M=new Array(S).fill(false);const pr=r?1:rnd();for(const s of c)M[s]=rnd()<pr;out.push(M);}return out;}
  for(let b=0;b<(1<<c.length);b++){const M=new Array(S).fill(false);c.forEach((s,j)=>{if(b>>j&1)M[s]=true;});out.push(M);}return out;}
const run=(p,q,random)=>{const str=structure(p,q);lemma1(str.val);if(!random||rnd()<0.2)lemma2(p,q,str);st.pairs++;const ml=Ms(p,q,random);st.slabs+=ml.length;doSlab(p,q,ml,str);};
console.log('base',a,'x C'+m,'floors',floors.length);
if(samples){for(let n=0;n<samples;n++)run(floors[Math.floor(rnd()*floors.length)],floors[Math.floor(rnd()*floors.length)],true);}
else {const [pt,np]=(process.argv[6]||'0/1').split('/').map(Number);floors.forEach((p,j)=>{if(j%np===pt)for(const q of floors)run(p,q,false);});}
console.log(JSON.stringify(st));console.log('no failure');
