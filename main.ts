import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',T=e=>{throw e},P=-2209161600000,R=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:typeof v=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:T('#VALUE!'))(R.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:T('#VALUE!'))(v.toUpperCase());
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;if(K(a)!==K(b))return K(a)<K(b)?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const G=x=>Number.isFinite(x)?x:T('#NUM!');
const Y=(o,a,b)=>{const x=Q(a,b);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0};
const A=(o,a,b)=>{const x=N(a),y=N(b);if(o=='^'){const p=x**y;if(x==0&&y<0)T('#DIV/0!');if(Number.isNaN(p)||x==0&&y==0)T('#NUM!');return G(p)}if(o=='/'&&y==0)T('#DIV/0!');return G(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:x/y)};
let L;
const V=(c,r)=>{const x=L.get(r*32+c);if(x===undefined)return null;if(!x.f)return x.v;if(x.b)T('#CIRC!');if(x.v!==undefined)return x.v;x.b=1;try{x.v=x.f();if(x.v===null)x.v=0}catch(e){x.b=0;throw e}x.b=0;return x.v};
const U=(q,f)=>{for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){let v,e;try{v=V(c,r)}catch(x){e=x}f(v,e)}};
const J=(v,q,t)=>{const l=[];U(q,x=>l.push(x));let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||K(x)!==K(v))continue;const o=Q(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const Z=a=>{const o=[];for(const t of a)t.q?U(t.q,(v,e)=>{if(e)T(e);if(typeof v=='number')o.push(v)}):o.push(N(t()));return o};
const su=a=>G(a.reduce((s,x)=>s+x,0));
const mm=(a,h)=>{const x=Z(a);let m=x.length?x[0]:0;for(const v of x)if(h?v>m:v<m)m=v;return m};
const pt=(a,k)=>{const n=Math.floor(N(a[0]()));if(n<61||n>2958465)T('#NUM!');const d=new Date(P+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,l)=>{const t=S(a[0]()),n=a.length==2?N(a[1]())|0:1;if(n<0)T('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
const q0=t=>{const q=t.q;if(!q)T('#VALUE!');return q};
const F={
SUM:a=>su(Z(a)),
AVERAGE:a=>{const x=Z(a);return x.length?G(su(x)/x.length):T('#DIV/0!')},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const t of a){if(t.q)U(t.q,v=>{if(typeof v=='number')n++});else{let v;try{v=t()}catch(e){v='!'}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){try{N(v);n++}catch(e){}}}}return n},
IF:a=>B(a[0]())?a[1]():a.length==3?a[2]():false,
VLOOKUP:a=>{const v=a[0]();if(v===null)T('#N/A');const q=q0(a[1]);const c=Math.trunc(N(a[2]())),p=a.length==4?B(a[3]()):true;if(c<1)T('#VALUE!');if(c>q[2]-q[0]+1)T('#REF!');const k=J(v,[q[0],q[1],q[0],q[3]],p?1:0);if(k<0)T('#N/A');return V(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=q0(a[0]);let r=Math.trunc(N(a[1]())),c=1;if(a.length==3)c=Math.trunc(N(a[2]()));else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T('#REF!');return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=a[0]();if(v===null)T('#N/A');const q=q0(a[1]);let t=1;if(a.length==3)t=Math.sign(Math.trunc(N(a[2]())));if(q[1]!=q[3]&&q[0]!=q[2])T('#N/A');const k=J(v,q,t);if(k<0)T('#N/A');return k+1},
CONCAT:a=>{let s='';for(const t of a){if(t.q)U(t.q,(v,e)=>{if(e)T(e);s+=S(v)});else s+=S(t())}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>S(a[0]()).length,
DATE:a=>{const y=Math.trunc(N(a[0]())),m=Math.trunc(N(a[1]())),d=Math.trunc(N(a[2]()));if(y<1900||y>9999)T('#NUM!');const r=(Date.UTC(y,m-1,d)-P)/864e5;if(!(r>=61&&r<=2958465))T('#NUM!');return r},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const CR=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<src.length){if(!(m=TOK.exec(src)))T('parse');ts.push(m)};let i=0;const rs=[];const op=v=>ts[i]&&ts[i][5]===v;const ex=()=>{if(!op(')'))T('parse');i++};
const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5])){const p=ts[i++][5],b=n(),l=a;a=p=='&'?()=>S(l())+S(b()):p[1]||p=='='||p=='<'||p=='>'?()=>Y(p,l(),b()):()=>A(p,l(),b())}return a};
const pr=()=>{const t=ts[i++];if(t[1])return()=>+t[1];if(t[2])return()=>t[2].slice(1,-1).replaceAll('""','"');if(t[3]){const s=t[3].replaceAll('$','').split(':'),a=CR(s[0]),b=s[1]===undefined?a:CR(s[1]),q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];rs.push(q);let f;if(s[1]===undefined)f=()=>V(a[0],a[1]);else f=()=>T('#VALUE!');f.q=q;return f}if(t[4]){const w=t[4].toUpperCase();if(op('(')){i++;const g=[];if(!op(')')){g.push(tp());while(op(',')){i++;g.push(tp())}}ex();const fn=F[w];return fn===undefined?()=>T('#NAME?'):()=>fn(g)}if(w=='TRUE')return()=>true;if(w=='FALSE')return()=>false;return()=>T('#NAME?')}if(t[5]=='('){const e=tp();ex();return e}T('parse')};
const un=()=>{if(op('-')||op('+')){const p=ts[i++][5],a=un();return p=='+'?()=>a():()=>{const x=N(a());return x==0?0:-x}}return pr()};
const pc=()=>{let a=un();while(op('%')){i++;const l=a;a=()=>N(l())/100}return a};
const pw=bin(pc,['^']),mu=bin(pw,['*','/']),ad=bin(mu,['+','-']),cn=bin(ad,['&']),tp=bin(cn,['=','<>','<','>','<=','>=']);
const tr=tp();if(i!==ts.length)T('parse');tr.rs=rs;return tr}
function wb(t){L=new Map();const o=[];for(const ln of t.split('\n')){if(!ln)continue;const b=ln.indexOf('\t'),r=ln.slice(0,b),s=ln.slice(b+1),c=r.charCodeAt(0)-64,w=+r.slice(1),x={};if(b<0)continue;if(s[0]=='='){x.f=parse(s.slice(1));if(x.f.rs.some(q=>q[0]<=c&&c<=q[2]&&q[1]<=w&&w<=q[3]))x.f=()=>T('#CIRC!');o.push([r,c,w])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;L.set(w*32+c,x)}let out='';for(const[rf,c,w]of o){let s;try{const v=V(c,w);s=typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+(v||0)}catch(e){s=typeof e=='string'&&e[0]=='#'?e:'#VALUE!'}out+=rf+'\t'+s+'\n'}return out}
for(const id of readdirSync(I).sort()){let o,t;try{t=readFileSync(I+'/'+id+'/workbook.txt','utf8');o=wb(t)}catch(e){if(!t)t='';o=t.split('\n').filter(l=>l.includes('\t=')).map(l=>l.slice(0,l.indexOf('\t'))+'\t0\n').join('')}mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',o)}
