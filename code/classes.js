// All tilings of [a] x [b] x G and their classes under flips and trits, from the definition.
// node classes.js a b Q      G = 2x2 square: the box a x b x 2 x 2 (Theorem A in DIMENSION4.md)
// node classes.js a b C m    G = circle C_m, cycles round the circle are not moves: compares classes with flux (Theorem 1)
const a=+process.argv[2],b=+process.argv[3],mode=process.argv[4],m=mode==='Q'?4:+process.argv[5];
const n=a*b*m,id=(i,j,g)=>(i*b+j)*m+((g+m)%m);
const co=[];for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let g=0;g<m;g++)co.push([i,j,g]);
const nb=co.map(([i,j,g])=>{const r=[];if(i+1<a)r.push(id(i+1,j,g));if(i>0)r.push(id(i-1,j,g));if(j+1<b)r.push(id(i,j+1,g));if(j>0)r.push(id(i,j-1,g));r.push(id(i,j,g+1),id(i,j,g-1));return r;});
// alternating cycles as cell lists; 4-cycles
const cyc=[];
for(const [i,j,g] of co){
  if(i+1<a&&j+1<b)cyc.push([id(i,j,g),id(i+1,j,g),id(i+1,j+1,g),id(i,j+1,g)]);
  if(i+1<a)cyc.push([id(i,j,g),id(i+1,j,g),id(i+1,j,g+1),id(i,j,g+1)]);
  if(j+1<b)cyc.push([id(i,j,g),id(i,j+1,g),id(i,j+1,g+1),id(i,j,g+1)]);
  if(i+1<a&&j+1<b){const c=(x,y,z)=>id(i+x,j+y,g+z);
    for(const [x,y,z] of [[0,0,0],[1,0,0],[0,1,0],[0,0,1]]){ // omit corner (x,y,z) and its opposite
      const f=(p,q,r)=>c(p?1-x:x,q?1-y:y,r?1-z:z);
      cyc.push([f(1,0,0),f(1,1,0),f(0,1,0),f(0,1,1),f(0,0,1),f(1,0,1)]);}}}
if(mode==='Q')for(let i=0;i<a;i++)for(let j=0;j<b;j++)cyc.push([0,1,2,3].map(g=>id(i,j,g)));
for(const c of cyc)for(let k=0;k<c.length;k++)if(!nb[c[k]].includes(c[(k+1)%c.length]))throw 'bad cycle';
const list=[],index=new Map();const enc=p=>String.fromCharCode(...p.map(x=>x+48));
(function rec(s,p){while(s<n&&p[s]>=0)s++;if(s===n){index.set(enc(p),list.length);list.push(Uint8Array.from(p));return;}
  for(const t of new Set(nb[s]))if(p[t]<0){p[s]=t;p[t]=s;rec(s+1,p);p[s]=p[t]=-1;}})(0,new Array(n).fill(-1));
const par=new Int32Array(list.length).map((_,i)=>i),find=x=>{while(par[x]!==x){par[x]=par[par[x]];x=par[x];}return x;};
const flux=p=>{let F=0;for(let i=0;i<a;i++)for(let j=0;j<b;j++){const x=id(i,j,m-1);if(p[x]===id(i,j,0))F+=(i+j+m-1)%2===0?1:-1;}return F;};
let moves=0;
list.forEach((p,x)=>{for(const c of cyc){const L=c.length;for(let o=0;o<2;o++){let ok=true;for(let k=o;k<L&&ok;k+=2)ok=p[c[k]]===c[(k+1)%L];if(!ok)continue;
  const q=Array.from(p);for(let k=o;k<L;k+=2){const u=c[(k+1)%L],v=c[(k+2)%L];q[u]=v;q[v]=u;}
  const y=index.get(enc(q));if(y===undefined)throw 'not a tiling';moves++;if(mode==='C'&&flux(q)!==flux(p))throw 'flux changed';par[find(x)]=find(y);}}});
const cl=new Map();list.forEach((p,x)=>{const r=find(x);if(!cl.has(r))cl.set(r,new Set());cl.get(r).add(flux(p));});
const fl=new Set(list.map(flux));
const good=mode==='Q'?cl.size===1:(cl.size===fl.size&&[...cl.values()].every(s=>s.size===1));
console.log(a+'x'+b+'x'+(mode==='Q'?'2x2':'C'+m),'tilings',list.length,'classes',cl.size,mode==='C'?'flux values '+fl.size:'',good?'OK':'*** FAIL');
