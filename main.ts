import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const Q=v=>v instanceof Object,
NR=/^[+-]?(\d*\.?\d+|\d+\.)([eE][+-]?\d+)?%?$/,
eV={e:'#VALUE!'},eN={e:'#NUM!'},eD={e:'#DIV/0!'},eA={e:'#N/A'},eR={e:'#REF!'},eM={e:'#NAME?'},
D0=-2209075200000;
function cx(v,k){if(Q(v))return v;if(typeof v=='number')return k==1?+v.toPrecision(15)+'':k==2?v!==0:v;if(typeof v=='boolean')return k==1?(v?'TRUE':'FALSE'):k==2?v:v?1:0;if(v==null)return k==1?'':k==2?!1:0;if(k==1)return v;if(k==2){const x=v.toLowerCase();return x=='true'?!0:x=='false'?!1:eV}const s=v.trim();if(!NR.test(s))return eV;return s.replace('%','')*(s.endsWith('%')?.01:1)}
function tk(s){const R=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|[=<>+\-*/^%&,():])/g,o=[];let m;while((m=R.exec(s))){if(m[1])o.push(['v',+m[1]]);else if(m[2])o.push(['v',m[2].slice(1,-1).replace(/""/g,'"')]);else if(m[3]){const x=m[3].replace(/\$/g,'').toUpperCase();o.push(['r',x.charCodeAt(0)-65,+x.slice(1)])}else if(m[4]){const w=m[4].toUpperCase();o.push(w=='TRUE'?['v',!0]:w=='FALSE'?['v',!1]:['w',w])}else if(m[5])o.push(['o',m[5]])}return o}
let T,P;
function pa(s){T=tk(s);P=0;return pr(0)}
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function pr(m){let l=pb();for(;;){const t=T[P];if(!t)return l;const b=BP[t[1]]||0;if(!b||b<m)return l;P++;l=[t[1],l,pr(b+1)]}}
function pb(){let e=ps();while(T[P]&&T[P][1]=='%'){P++;e=['%',e]}return e}
function ps(){const t=T[P];if(t&&t[0]=='o'&&(t[1]=='-'||t[1]=='+')){P++;return t[1]=='-'?['U',ps()]:ps()}return px()}
function px(){const t=T[P++];if(!t)return['m'];if(t[0]=='v')return t;if(t[0]=='w'){if(T[P]&&T[P][1]=='('){P++;const a=[];if(T[P]&&T[P][1]!=')'){for(;;){a.push(pr(0));if(!T[P]||T[P][1]!=',')break;P++}}P++;return['c',t[1],...a]}return['m']}if(t[0]=='r'){if(T[P]&&T[P][1]==':'&&T[P+1]){P++;const u=T[P++];return['g',t[1],t[2],u[1],u[2]]}return['r',t[1],t[2],t[1],t[2]]}if(t[1]=='('){const e=pr(0);P++;return e}return['m']}
let C,Y;
function cv(c,r){const k=c+','+r,x=C[k];if(!x)return null;if(!x.a||'v' in x)return x.v;const v=Y[k]?{e:'#CIRC!'}:ev(x.a);x.v=v;return v}
function rf(n,o){if(n[0]=='r')o.push(n[1]+','+n[2]);else if(n[0]=='g'){for(const[c,r]of cl(n))o.push(c+','+r)}else if(n[0]=='c')for(let i=2;i<n.length;i++)rf(n[i],o);else for(let i=1;i<n.length;i++)if(Array.isArray(n[i]))rf(n[i],o)}
const FN={SUM:a=>ag('SUM',a),AVERAGE:a=>ag('AVERAGE',a),MIN:a=>ag('MIN',a),MAX:a=>ag('MAX',a),COUNT:ct,CONCAT:cc,IF:ff,VLOOKUP:vl,INDEX:ix,MATCH:mt,LEFT:a=>lr(a,!1),RIGHT:a=>lr(a,!0),LEN:ln,DATE:dt,YEAR:a=>ym(0,a),MONTH:a=>ym(1,a),DAY:a=>ym(2,a)};
function ev(n){switch(n[0]){case 'v':return n[1];case 'm':return eM;case 'r':return cv(n[1],n[2]);case 'g':return eV;case 'U':case '%':{const x=un(n[1]);return Q(x)?x:n[0]=='U'?(x==0?0:-x):x/100}case '+':case '-':case '*':case '/':case '^':{const p=ev2(n);return Array.isArray(p)?ar(n[0],p[0],p[1]):p}case '&':{const p=ev2(n);return Array.isArray(p)?cx(p[0],1)+cx(p[1],1):p}case '=':case '<>':case '<':case '>':case '<=':case '>=':{const p=ev2(n);return Array.isArray(p)?cm(n[0],p[0],p[1]):p}case 'c':return(FN[n[1]]||(()=>eM))(n.slice(2))}return eV}
function ev2(n){const a=ev(n[1]);if(Q(a))return a;const b=ev(n[2]);if(Q(b))return b;return[a,b]}
function un(n){const v=ev(n);if(Q(v))return v;return cx(v,0)}
function ck(r){return isFinite(r)?r:eN}
function ar(o,a,b){const x=cx(a,0);if(Q(x))return x;const y=cx(b,0);if(Q(y))return y;const r={'+':x+y,'-':x-y,'*':x*y,'/':y==0?eD:x/y,'^':x==0&&y==0?eN:x==0&&y<0?eD:x**y}[o];return Q(r)?r:ck(r)}
function co(a,b){const z=w=>w*1===w?0:w===!0||w===!1?!1:'',r=w=>w*1===w?0:w===!0||w===!1?2:1;if(a==null)a=z(b);if(b==null)b=z(a);const x=r(a),y=r(b);if(x!=y)return x-y;if(x==1){const u=a.toLowerCase(),v=b.toLowerCase();return(u>v)-(u<v)}return(a>b)-(a<b)}
function cm(o,a,b){const c=co(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function lk(v,n,g,t){let b=-1;for(let i=0;i<n;i++){const c=g(i);if(c==null||Q(c)||typeof c!=typeof v)continue;const d=co(c,v);if(t==0){if(d==0)return i}else if(d*t<=0)b=i;else break}return b}
function rn(n){return n[0]=='r'||n[0]=='g'}
function cl(n){const[w,h,c,r]=wh(n),o=[];for(let i=0;i<w*h;i++)o.push([c+i%w,r+i/w|0]);return o}
function wh(n){return[Math.abs(n[3]-n[1])+1,Math.abs(n[4]-n[2])+1,Math.min(n[1],n[3]),Math.min(n[2],n[4])]}
function it(a,s){const o=[];for(const x of a){const vs=rn(x)?cl(x).map(([c,r])=>[1,cv(c,r)]):[[0,ev(x)]];for(const[f,v]of vs){if(Q(v)){if(s)continue;return v}o.push([f,v])}}return o}
function ag(k,a){if(!a.length)return eV;const t=it(a);if(!Array.isArray(t))return t;let s=0,n=0,mn=1/0,mx=-1/0;for(const[f,v]of t){const x=f?v:cx(v,0);if(Q(x))return x;if(f&&x*1!==x)continue;s+=x;n++;mn=x<mn?x:mn;mx=x>mx?x:mx}return k=='SUM'?ck(s):k=='AVERAGE'?(n?ck(s/n):eD):n?(k=='MIN'?mn:mx):0}
function ct(a){if(!a.length)return eV;const t=it(a,1);let n=0;for(const[f,v]of t){if(v*1===v||(!f&&(v===!0||v===!1)))n++;else if(!f&&v&&!Q(cx(v,0)))n++}return n}
function cc(a){if(!a.length)return eV;const t=it(a);if(!Array.isArray(t))return t;return t.map(w=>cx(w[1],1)).join('')}
function ff(a){if(a.length<2||a.length>3)return eV;const x=cx(ev(a[0]),2);if(Q(x))return x;return x?ev(a[1]):a.length==3?ev(a[2]):!1}
function vl(a){if(a.length<3||a.length>4)return eV;const v=ev(a[0]);if(Q(v))return v;if(v==null)return eA;if(!rn(a[1]))return eV;const ci=ti(a[2]);if(Q(ci))return ci;let ap=a.length==4?cx(ev(a[3]),2):!0;if(Q(ap))return ap;if(ci<1)return eV;const[w,h,c0,r0]=wh(a[1]);if(ci>w)return eR;const i=lk(v,h,j=>cv(c0,r0+j),ap?1:0);return i<0?eA:cv(c0+ci-1,r0+i)}
function ix(a){if(a.length<2||a.length>3)return eV;if(!rn(a[0]))return eV;const[w,h,c0,r0]=wh(a[0]);let rw=ti(a[1]);if(Q(rw))return rw;const s=h==1&&w>1;let k=a.length==3?ti(a[2]):s?rw:1;if(Q(k))return k;if(a.length<3&&s)rw=1;if(rw<1||k<1)return eV;if(rw>h||k>w)return eR;return cv(c0+k-1,r0+rw-1)}
function mt(a){if(a.length<2||a.length>3)return eV;const v=ev(a[0]);if(Q(v))return v;if(v==null)return eA;if(!rn(a[1]))return eV;let t=a.length==3?ti(a[2]):1;if(Q(t))return t;t=Math.sign(t);const[w,h]=wh(a[1]);if(h>1&&w>1)return eA;const u=cl(a[1]),i=lk(v,u.length,j=>cv(u[j][0],u[j][1]),t);return i<0?eA:i+1}
function lr(a,rt){if(a.length<1||a.length>2)return eV;const s=cx(ev(a[0]),1);if(Q(s))return s;let n=a.length==2?ti(a[1]):1;if(Q(n))return n;if(n<0)return eV;return rt?(n==0?'':s.slice(-n)):s.slice(0,n)}
function ln(a){if(a.length!=1)return eV;const x=cx(ev(a[0]),1);if(Q(x))return x;return x.length}
function ti(a){const x=un(a);if(Q(x))return x;return Math.trunc(x)}
function dt(a){if(a.length!=3)return eV;const z=a.map(ti);for(const w of z)if(Q(w))return w;const[y,m,d]=z;if(y<1900||y>9999)return eN;const t=Date.UTC(y,m-1,d);let S=(t-D0)/864e5;if(S>=60)S++;return S<61||S>2958465?eN:S}
function ym(k,a){if(a.length!=1)return eV;const s=ti(a[0]);if(Q(s))return s;if(s<61||s>2958465)return eN;const d=new Date(D0+(s-1)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of readdirSync(IN)){const L=readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n');C={};const F=[];for(const ln of L){if(!ln)continue;const i=ln.indexOf('\t'),R=ln.slice(0,i),x=ln.slice(i+1),c=R.charCodeAt(0)-65,r=+R.slice(1),k=c+','+r;const v=x[0]=='='?{a:pa(x.slice(1))}:x[0]=="'"?{v:x.slice(1)}:x=='TRUE'?{v:!0}:x=='FALSE'?{v:!1}:x&&x==+x?{v:+x}:{v:x};C[k]=v;if(x[0]=='=')F.push([c,r,R])}Y={};for(const[c,r]of F){const k=c+','+r,s={[k]:1},q=[k];let f=0;while(q.length&&!f){const u=q.pop(),o=[];rf(C[u].a,o);for(const v of o){const z=C[v];if(!z||!z.a)continue;if(v==k){f=1;break}if(s[v])continue;s[v]=1;q.push(v)}}if(f)Y[k]=1}let o='';for(const[c,r,R]of F){const v=cv(c,r);o+=R+'\t'+(Q(v)?v.e:v==null?'0':v===!0||v===!1?(v?'TRUE':'FALSE'):v*1===v?String(v):JSON.stringify(v))+'\n'}mkdirSync(OU+'/'+id,{recursive:!0});writeFileSync(OU+'/'+id+'/values.txt',o)}
