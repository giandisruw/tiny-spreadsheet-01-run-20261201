// Tiny spreadsheet evaluator: SPEC.md's subset, exactly as the kit's reference states it.
import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[V,D0,RF,NM,NA,NU,CI]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const e=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=z=>[z.charCodeAt(0)-64,+z.slice(1)];
function P(s){const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v;
const B=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const q=()=>{const u=t[i++];
if(u[1])return['l',+u[1]];
if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];
if(u[3]){const[a,b]=u[3].replaceAll('$','').split(':').map(at);return b===undefined?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(u[4]){const w=u[4].toUpperCase();
if(o('(')){i++;const a=[];if(!o(')')){a.push(c());while(o(',')){i++;a.push(c())}}i++;return['f',w,a]}
return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w]}
const z=c();i++;return z};
const u2=()=>o('-')||o('+')?['n',t[i++][5],u2()]:q();
const y=()=>{let a=u2();while(o('%')){i++;a=['p',a]}return a};
const c=B(B(B(B(B(y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c()}
const EP=-2209161600000;
function W(text){const M={},O2=[],st=[];
for(const L of text.split('\n')){if(!L)continue;const[r,s]=L.split('\t'),[c,n]=at(r),x={c,r:n,k:r};
if(s[0]==='='){x.a=P(s.slice(1));O2.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[n*32+c]=x}
const get=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a||x.v!==undefined)return x.v;const i=st.indexOf(x);if(i>=0){let j=i;while(j<st.length)st[j++].v=CI;return CI}st.push(x);x.v=ev(x.a);if(x.v===null)x.v=0;st.pop();return x.v};
const fin=x=>Number.isFinite(x)?x:NU;
const toN=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?+v:(v=NR.exec(v))?v[2]?+v[1]/100:+v[1]:V;
const toT=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const toB=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=t=>typeof t=='number'?0:typeof t=='string'?'':false;
const ord=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rect=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of all(q)){if(e(v))return v;if(v===+v)o.push(v)}}else{const v=toN(ev(n));if(e(v))return v;o.push(v)}}return o};
const Ag=(a,f)=>{const x=nums(a);if(e(x))return x;let s;for(const v of x)s=s===undefined?v:f(s,v);return s};
const look=(v,l,t)=>{let f=-1;const y=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!==y)continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wh=v=>e(v)?v:Math.trunc(v);
const wn=n=>wh(toN(ev(n)));
const gv=(a,l,h)=>{if(a.length<l||a.length>h)return V;const v=ev(a[0]);if(e(v))return v;if(v===null)return NA;const q=rect(a[1]);return q?[q,v]:V};
const side=(a,l)=>{if(a.length<1||a.length>2)return V;const t=toT(ev(a[0]));if(e(t))return t;const n=a.length===2?wn(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{if(a.length!==1)return V;let n=toN(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const FNS={
SUM:a=>{const s=Ag(a,(p,v)=>p+v);return s===undefined?0:e(s)?s:fin(s)},
AVERAGE:a=>{const x=nums(a);if(e(x))return x;if(x.length===0)return D0;let s=0;for(const v of x)s+=v;return fin(s/x.length)},
MIN:a=>{const s=Ag(a,(p,v)=>v<p?v:p);return s===undefined?0:s},
MAX:a=>{const s=Ag(a,(p,v)=>v>p?v:p);return s===undefined?0:s},
COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of all(q))if(v===+v)n++;continue}const v=ev(x);if(v===+v||typeof v=='boolean'||(typeof v=='string'&&!e(toN(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=toB(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const r=gv(a,3,4);if(e(r))return r;const[q,v]=r;const col=wn(a[2]);if(e(col))return col;const ap=a.length===4?toB(ev(a[3])):true;if(e(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return RF;const k=look(v,all(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return NA;return get(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rect(a[0]);if(!q)return V;let row=wn(a[1]);if(e(row))return row;let col=1;if(a.length===3){col=wn(a[2]);if(e(col))return col}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)return V;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RF;return get(q[1]+col-1,q[2]+row-1)},
MATCH:a=>{const r=gv(a,2,3);if(e(r))return r;const[q,v]=r;let t=1;if(a.length===3){t=wn(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=look(v,all(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rect(n);for(const v of q?all(q):[ev(n)]){const t=toT(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>side(a,true),RIGHT:a=>side(a,false),
LEN:a=>{if(a.length!==1)return V;const t=toT(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=a.map(wn);const x=p.find(e);if(x)return x;const[y,mo,da]=p;if(y<1900||y>9999)return NU;const s=(Date.UTC(y,mo-1,da)-EP)/864e5;return s<61||s>2958465?NU:s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return get(n[1],n[2]);
case'g':return V;
case'm':return NM;
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=toN(v);return e(x)?x:-x||0}
case'p':{const x=toN(ev(n[1]));return e(x)?x:x/100}
case'f':{const f=FNS[n[1]];return f===undefined?NM:f(n[2])}
case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,a,b){if(op==='&'){const s=toT(a);if(e(s))return s;const t=toT(b);return e(t)?t:s+t}
if('<>=<><=>='.includes(op)){if(e(a))return a;if(e(b))return b;const o=ord(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=toN(a);if(e(x))return x;const y=toN(b);if(e(y))return y;
const r={'+':x+y,'-':x-y,'*':x*y}[op];if(r!==undefined)return fin(r);if(op==='/')return y===0?D0:fin(x/y);
if(x===0)return y===0?NU:y<0?D0:0;const p=Math.pow(x,y);return Number.isNaN(p)?NU:fin(p)}
const fmt=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v===0?0:v);
return O2.map(x=>x.k+'\t'+fmt(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
