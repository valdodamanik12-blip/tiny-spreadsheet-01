import fs from'fs';
const[Y,Z,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const NT=/^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?\s*%?\s*$/;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const isE=v=>v&&typeof v=='object'&&typeof v.e=='string';
const F=Math.floor;
const fin=x=>Number.isFinite(x)?x:U;
const cnt=(a,l,h)=>{if(a.length<l||a.length>h)throw 0;};
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?v?1:0:NT.test(v)?v.includes('%')?parseFloat(v)/100:+v:Y;
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':+v.toPrecision(15)+'';
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??Y;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a=a??({number:0,string:''}[typeof b]??false);b=b??({number:0,string:''}[typeof a]??false);if(rk(a)!=rk(b))return rk(a)<rk(b)?-1:1;if(rk(a)==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const H=(V,i)=>{const v=toN(V[i]);return isE(v)?v:Math.trunc(v);};
const sm=x=>x.reduce((a,b)=>a+b,0);
function bn(op,a,b){RF=0;
if(op=='&'){const s=toT(a),t=toT(b);if(isE(s))return s;if(isE(t))return t;return s+t;}
if(op[0]=='='||op[0]=='<'||op[0]=='>'){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=toN(a),y=toN(b);if(isE(x))return x;if(isE(y))return y;
return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y==0?Z:fin(x/y),'^':x==0?(y==0?U:y<0?Z:0):fin(x**y)}[op];}
const K=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RC=s=>{if(!s)return null;const p=s.split(':'),a=K(p[0]),b=p[1]?K(p[1]):a;return[a[0],a[1],b[0],b[1]];};
let AT,FS,T,J,RF;
const val=(c,r)=>{const x=AT[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.g)return C;if(x.v===undefined){x.g=1;const o=[T,J,RF];T=x.t;J=0;try{x.v=P(0)??0;}catch(e){x.v=Y;}x.g=0;[T,J,RF]=o;}return x.v;};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const nums=(V,S)=>{const o=[];for(let i=0;i<V.length;i++){const r=S[i];for(const v of r?cs(RC(r)):[toN(V[i])]){if(isE(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const ag=(V,S,f)=>{const x=nums(V,S);return isE(x)?x:f(x);};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(typeof x!=typeof v)continue;const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
function side(V,l){cnt(V,1,2);const t=toT(V[0]),n=V.length==2?H(V,1):1;if(isE(t))return t;if(isE(n))return n;if(n<0)return Y;return l?t.slice(0,n):n==0?'':t.slice(-n);}
function part(V,k){cnt(V,1,1);const n=toN(V[0]);if(isE(n))return n;const m=F(n);if(m<61||m>2958465)return U;const d=new Date((m+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const EP=-25569;
const vt=(V,S)=>{const v=V[0];if(isE(v))return v;if(v===null)return A;const q=RC(S[1]);if(!q)return Y;return[v,q];};
const FN={
SUM:(V,S)=>ag(V,S,x=>fin(sm(x))),
AVERAGE:(V,S)=>ag(V,S,x=>x.length?fin(sm(x)/x.length):Z),
MIN:(V,S)=>ag(V,S,x=>x.length?Math.min(...x):0),
MAX:(V,S)=>ag(V,S,x=>x.length?Math.max(...x):0),
COUNT:(V,S)=>{let n=0;for(let i=0;i<V.length;i++){const r=S[i];for(const v of r?cs(RC(r)):[V[i]]){if(typeof v=='number')n++;else if(!r&&(typeof v=='boolean'||(typeof v=='string'&&NT.test(v))))n++;}}return n;},
IF:(V,S)=>{cnt(V,2,3);const c=toB(V[0]);if(isE(c))return c;return c?V[1]:V.length==3?V[2]:false;},
VLOOKUP:(V,S)=>{cnt(V,3,4);const w=vt(V,S);if(isE(w))return w;const v=w[0],q=w[1],c=H(V,2);if(isE(c))return c;const p=V.length==4?toB(V[3]):true;if(isE(p))return p;if(c<1)return Y;if(c>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return val(q[0]+c-1,q[1]+k);},
INDEX:(V,S)=>{cnt(V,2,3);const q=RC(S[0]);if(!q)return Y;let x=H(V,1),c=V.length==3?H(V,2):1;if(isE(x))return x;if(isE(c))return c;if(V.length<3&&q[1]==q[3]&&q[2]>q[0]){c=x;x=1;}if(x<1||c<1)return Y;if(x>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return val(q[0]+c-1,q[1]+x-1);},
MATCH:(V,S)=>{cnt(V,2,3);const w=vt(V,S);if(isE(w))return w;const v=w[0],q=w[1],t=V.length==3?H(V,2):1;if(isE(t))return t;if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,cs(q),Math.sign(t));return k<0?A:k+1;},
CONCAT:(V,S)=>{let s='';for(let i=0;i<V.length;i++){const r=S[i];for(const v of r?cs(RC(r)):[V[i]]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:(V,S)=>side(V,1),
RIGHT:(V,S)=>side(V,0),
LEN:(V,S)=>{cnt(V,1,1);const t=toT(V[0]);return isE(t)?t:t.length;},
DATE:(V,S)=>{cnt(V,3,3);const p=[0,1,2].map(i=>H(V,i)),e=p.find(isE);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5-EP;if(s<61||s>2958465)return U;return s;},
YEAR:(V,S)=>part(V,0),
MONTH:(V,S)=>part(V,1),
DAY:(V,S)=>part(V,2)};
function tok(s){const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;const k=m.findIndex((x,i)=>i>0&&x!==undefined);o.push(k<3?[0,k==1?+m[1]:m[2].slice(1,-1).replaceAll('""','"')]:k==3?[1,m[3].replaceAll('$','')]:k==4?[2,m[4].toUpperCase()]:[3,m[5]]);}return o;}
const ot=i=>T[i]&&T[i][0]==3?T[i][1]:0;
const LV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
function P(l){let a=l==4?pc():P(l+1),o;while(LV[l].includes(o=ot(J))){J++;a=bn(o,a,l==4?pc():P(l+1));}return a;}
function pr(){const t=T[J++];if(!t)throw 0;if(t[0]==0)return RF=0,t[1];if(t[0]==1){const a=K(RF=t[1]);return RF.includes(':')?Y:val(a[0],a[1]);}if(t[0]==2){if(ot(J)=='('){J++;const V=[],S=[];if(ot(J)!=')'){do{V.push(P(0));S.push(RF);RF=0;}while(ot(J)==','&&J++);}if(ot(J)!=')')throw 0;J++;const f=FN[t[1]];RF=0;return f?f(V,S):N;}return RF=0,{TRUE:true,FALSE:false}[t[1]]??N;}if(t[1]=='('){const e=P(0);if(ot(J)!=')')throw 0;J++;return e;}throw 0;}
function pc(){let a,o;if((o=ot(J))=='-'||o=='+'){J++;a=pc();RF=0;if(o=='+')return a;const x=toN(a);return isE(x)?x:-x||0;}a=pr();while(ot(J)=='%'){J++;const x=toN(a);a=isE(x)?x:x/100;RF=0;}return a;}
const fm=v=>isE(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
function W(t){
AT={};FS=[];
for(const l of t.split('\n')){if(!l)continue;const[rf,ct]=l.split('\t'),f=ct[0]=='=',[c,r]=K(rf),x={c,r,s:rf,f,v:f?undefined:ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct),t:f?tok(ct.slice(1)):null};AT[r*32+c]=x;if(f)FS.push(x);}
return FS.map(x=>x.s+'\t'+fm(val(x.c,x.r))+'\n').join('');}
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(I).sort()){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
