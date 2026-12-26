// Formele motocicletei reale, măsurate din filmările și pozele proprietarului.
// Se încarcă înaintea viewer34.js și conține doar funcții. build35(true) le cheamă când materialele și uneltele există deja.
// Cote în mm, în aceleași axe: +X spre față, +Y în sus, +Z spre dreapta pilotului.

// Uneltele definite înăuntrul lui build35, puse aici la fiecare construcție
const kit36={}

// Interpolare lină după prima coloană, crescătoare, fără să treacă peste valorile măsurate
function table36(rows){
 const n=rows.length,m=rows[0].length-1,h=[],s=[]
 for(let i=0;i<n-1;i++){h[i]=rows[i+1][0]-rows[i][0];s[i]=Array.from({length:m},(_,j)=>(rows[i+1][j+1]-rows[i][j+1])/h[i])}
 const d=rows.map((_,i)=>Array.from({length:m},(_,j)=>{
  if(!i||i===n-1)return s[Math.min(i,n-2)][j]
  const a=s[i-1][j],b=s[i][j]
  return a*b<=0?0:3*(h[i-1]+h[i])/((2*h[i]+h[i-1])/a+(h[i]+2*h[i-1])/b)
 }))
 return x=>{
  let i=0;while(i<n-2&&x>rows[i+1][0])i++
  const t=Math.max(0,Math.min(1,(x-rows[i][0])/h[i])),q=t*t,c=q*t
  return Array.from({length:m},(_,j)=>(2*c-3*q+1)*rows[i][j+1]+(c-2*q+t)*h[i]*d[i][j]+(3*q-2*c)*rows[i+1][j+1]+(c-q)*h[i]*d[i+1][j])
 }
}

// Linie frântă cu colțuri rotunjite. Punctele sunt [a,b,rază]; fiecare colț primește `steps` pași, ca secțiunile vecine să se lege.
function round36(points,steps=6,closed=false){
 const n=points.length,out=[]
 for(let i=0;i<n;i++){
  const p=points[i]
  if(!closed&&(!i||i===n-1)){out.push([p[0],p[1]]);continue}
  const a=points[(i+n-1)%n],b=points[(i+1)%n],la=Math.hypot(a[0]-p[0],a[1]-p[1])||1,lb=Math.hypot(b[0]-p[0],b[1]-p[1])||1
  const ua=[(a[0]-p[0])/la,(a[1]-p[1])/la],ub=[(b[0]-p[0])/lb,(b[1]-p[1])/lb]
  const half=Math.acos(Math.max(-1,Math.min(1,ua[0]*ub[0]+ua[1]*ub[1])))/2
  const t=Math.min((p[2]||.01)/Math.max(.01,Math.tan(half)),.49*la,.49*lb),w=sin(half)
  for(let k=0;k<=steps;k++){
   const f=k/steps,c0=(1-f)*(1-f),c1=2*f*(1-f)*w,c2=f*f,d=c0+c1+c2
   out.push([0,1].map(j=>(c0*(p[j]+ua[j]*t)+c1*p[j]+c2*(p[j]+ub[j]*t))/d))
  }
 }
 return out
}

// Interpolare cu curbură continuă după prima coloană. Pentru panourile vopsite, ca reflexiile să curgă fără frângeri.
function spline36(rows){
 const n=rows.length-1,m=rows[0].length-1,h=rows.slice(1).map((r,i)=>r[0]-rows[i][0]),c=[0],d=[Array(m).fill(0)]
 for(let i=1;i<n;i++){
  const w=2*(h[i-1]+h[i])-h[i-1]*c[i-1];c[i]=h[i]/w
  d[i]=d[0].map((_,j)=>(6*((rows[i+1][j+1]-rows[i][j+1])/h[i]-(rows[i][j+1]-rows[i-1][j+1])/h[i-1])-h[i-1]*d[i-1][j])/w)
 }
 const q=[];q[n]=d[0];for(let i=n-1;i>=0;i--)q[i]=i?d[i].map((v,j)=>v-c[i]*q[i+1][j]):d[0]
 return x=>{
  let i=0;while(i<n-1&&x>rows[i+1][0])i++
  const b=Math.max(0,Math.min(1,(x-rows[i][0])/h[i])),a=1-b,k=h[i]*h[i]/6
  return q[0].map((_,j)=>a*rows[i][j+1]+b*rows[i+1][j+1]+k*((a*a*a-a)*q[i][j]+(b*b*b-b)*q[i+1][j]))
 }
}

// Linie netedă prin câteva puncte, parcursă după lungime: at(t) cu t de la 0 la 1
function line36(points){
 const s=[0];for(let i=1;i<points.length;i++)s.push(s[i-1]+Math.max(.01,Math.hypot(...points[i].map((v,j)=>v-points[i-1][j]))))
 const f=spline36(points.map((p,i)=>[s[i],...p]))
 return {at:t=>f(t*s.at(-1)),marks:s,length:s.at(-1)}
}

// Suprafață din n × m fețe. f(i,j) întoarce [x,y,z] sau, pentru vopsea cu desen, [x,y,z,u,v].
// Încă două valori, [d,w], așază dungile B.O.S.S.: distanța în mm până la dungă și lățimea ei.
// Cu `loop`, prima și ultima coloană sunt aceeași linie, iar lumina trece fără urmă peste ea.
function skin36(n,m,f,material,key,{loop=false,crown}={}){
 let k=0
 const uv=[],o=surface(n,m,(u,v)=>{if(!u)k++;const q=f(Math.round(u*n),Math.round(v*m));uv.push(q);return q.slice(0,3)},material)
 if(loop){
  // Pe telefon surface() rărește fețele, așa că numărul de rânduri și coloane se citește din rezultat
  const a=o.geometry.attributes.normal,rows=a.count/k
  for(let i=0;i<rows;i++){
   const p=i*k,q=p+k-1,v=V(a.getX(p)+a.getX(q),a.getY(p)+a.getY(q),a.getZ(p)+a.getZ(q)).normalize()
   a.setXYZ(p,v.x,v.y,v.z);a.setXYZ(q,v.x,v.y,v.z)
  }
 }
 if(crown){
  // Fața de sus își ia înclinarea din formula ei, altfel lucește cu o dungă unde se întâlnesc cele două jumătăți
  const {position:p,normal:a}=o.geometry.attributes
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i)
   if(abs(p.getY(i)-crown(x,z))>.01)continue
   const v=V(crown(x-1,z)-crown(x+1,z),2,crown(x,z-1)-crown(x,z+1)).normalize().multiplyScalar(a.getY(i)<0?-1:1)
   a.setXYZ(i,v.x,v.y,v.z)
  }
 }
 if(key){
  if(uv[0].length>5)o.userData.pin=uv.map(q=>q.slice(5))
  coat30(o,key,(u,v)=>{const q=uv[Math.round(u*n)*(m+1)+Math.round(v*m)];return [q[3],q[4]]},n,m)
 }
 return o
}

// Rotește piesele create după `start` în jurul unui punct, întâi în plan (yaw), apoi pe lungime (pitch) și lateral (roll)
function turn36(start,p,yaw=0,pitch=0,roll=0){
 const m=new T.Matrix4().makeTranslation(...p).multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(roll,yaw,pitch,'ZXY'))).multiply(new T.Matrix4().makeTranslation(-p[0],-p[1],-p[2]))
 for(const o of scene.children.slice(start))o.applyMatrix4(m)
}

// Cobul. Pe motocicletă, cel drept stă cu 2 cm mai sus decât cel stâng; aici sunt la aceeași înălțime, la media celor două.
// Muchia interioară a feței de sus (z,y)
const bagIn36=table36([[-1694,146,282],[-1640,150,331],[-1600,153,367],[-1542,158,419],[-1470,164,474],[-1420,168,511],[-1370,172,545],[-1290,179,585],[-1210,187,624],[-1170,190,649],[-1090,198,687],[-1010,207,718],[-930,211,738],[-850,214,761],[-770,217,777],[-632,222,781]])
// Muchia exterioară (z,y), cât de repede ajunge fața la înălțimea ei (1 = drept) și raza umărului. De la x = -1378 cotele sunt ale capacului.
const bagOut36=table36([[-1694,250,291,1,9],[-1640,286,338,1,14],[-1595,302,379,1,18],[-1542,325,426,1,20],[-1470,351,480,1,20],[-1417,369,518,1,18],[-1378,390,556,1,17],[-1330,408,586,1,24],[-1290,419,607,1,30],[-1250,431,630,1,36],[-1210,442,653,1,42],[-1170,451,673,1,48],
 [-1130,459,692,1,53],[-1090,465,709,1,57],[-1050,471,721,1,58],[-1010,477,732,1,58],[-970,481,745,1.15,55],[-930,484,758,1.6,48],[-890,487,780,1.75,39],[-850,490,783,3.6,32],[-800,493,785,5.2,27],[-740,494,784,7,22],[-632,494,780,7,20]])
// Marginea de jos a capacului pe lateral (z,y)
const bagSkirt36=table36([[-1379,391,537],[-1327,413,545],[-1300,420,555],[-1250,435,581],[-1195,449,606],[-1135,461,630],[-1069,471,654],[-996,481,677],[-950,487,685],[-891,496,686],[-801,508,675],[-745,509,672]])
// Muchia de jos a peretelui exterior (z,y). În stânga peretele este aproape vertical. În dreapta se deschide spre exterior, iar dedesubtul
// coboară spre roată; ultima valoare spune cu cât. În fața lui x = -1180 este locașul tobei.
const bagLow36={
 [-1]:table36([[-1694,250,262],[-1654,281,294],[-1605,309,303],[-1550,329,301],[-1492,349,302],[-1433,367,305],[-1371,383,308],[-1305,399,309],[-1234,413,309],[-1150,428,314],[-1085,440,320],[-971,455,331],[-848,466,346],[-760,468,357],[-645,470,366]]),
 1:table36([[-1694,250,257,40],[-1627,296,290,52],[-1589,317,293,56],[-1547,337,293,58],[-1509,356,300,60],[-1467,375,304,62],[-1424,393,310,64],[-1378,412,317,66],[-1332,431,325,68],[-1281,446,331,68],[-1224,462,335,68],[-1195,467,335,68],[-1165,472,334,20],[-1085,484,334,18],[-1020,494,338,18],[-952,500,338,18],[-850,492,334,16],[-790,478,334,16],[-752,464,334,14],[-632,456,334,14]])
}
// Marginea de jos a feței din față, pe dreapta (z,y): coboară spre interior, apoi ocolește toba pe deasupra
const arch36=table36([[215,447],[252,440],[275,431],[300,421],[322,411],[339,402],[353,386],[361,366],[365,340],[366,317],[392,319],[424,327],[450,332],[494,334]])
// Fața din față stă oblic: colțul exterior este mai în spate decât cel dinspre motocicletă
const bagFront36=z=>-638-.235*(z-222)
// Inelul difuzorului, văzut de sus: centrul, semiaxele și unghiul axei lungi, care merge dinspre față-interior spre spate-exterior
const ring36={x:-774,y:795.5,z:364,a:92,b:131,turn:.68}
// Punctul inelului aflat cel mai departe pe direcția [nx,nz], la 1 mm în afara benzii
function reach36(nx,nz){
 const {x,z,a,b,turn}=ring36,c=cos(turn),s=sin(turn),u=nx*c+nz*s,v=nz*c-nx*s,A=a+1,B=b+1,l=Math.hypot(A*u,B*v)
 return [x+(A*A*u*c-B*B*v*s)/l,z+(A*A*u*s+B*B*v*c)/l]
}
// Fața de sus a cobului. Sub difuzor este plată și coboară foarte puțin spre exterior.
// Colțul din față dinspre motocicletă se rotunjește larg, cu raza de 70 mm.
function bagTop36(x,z){
 const [zi,yi]=bagIn36(x),[zo,yo,k]=bagOut36(x),w=Math.max(0,Math.min(1,(z-zi)/(zo-zi)))
 const y=yi+(yo+.0245*(zo-z)*Math.min(1,(k-1)/.75)-yi)*(1-(1-w)**k)
 const a=70*T.MathUtils.smoothstep(x,-857,-727),b=70*(1-T.MathUtils.smoothstep(z,228,288))
 const u=a&&Math.max(0,1-Math.max(0,z-zi)/a),v=b&&Math.max(0,1-Math.max(0,bagFront36(z)-x)/b),m=Math.min(1,(u**6+v**6)**(1/6))
 return m?y-(a*u*u+b*v*v)/(u*u+v*v)*(1-Math.sqrt(1-m*m)):y
}

// Dungile B.O.S.S. pe cob: roșu între dunga de lângă coadă și cea de pe lateral, negru în rest. Întoarce [distanța pe suprafață, lățimea].
function bagPin36(x,y,z,inside,facing){
 const [zi]=bagIn36(x),[zo]=bagOut36(x),wide=zo-zi,t=Math.max(0,Math.min(1,(x+1694)/1050)),drop=Math.max(0,bagTop36(x,Math.min(z,zo))-y)
 const s=Math.max(0,Math.min(1,(z-zi)/wide))*wide+(inside?-drop:drop),upper=wide*(.52-.2*t)-s,side=s-wide-26-74*t-16*sin(2*pi*t)
 // Fața dinspre motocicletă este neagră
 return facing&&drop>4?[40,7]:upper>side?[upper,9+10*sin(pi*t)]:[side,8+30*t**.76]
}
// Dungile de pe coadă: banda din mijloc se lățește spre șa
function tailPin36(x,z){
 const t=Math.max(0,Math.min(1,(x+1846)/1100));return [abs(z)-6-92*t**1.15,4+15*sin(pi*Math.min(1,t*1.15))]
}

// Contur în plan, de la colțul interior din spate, spre față, pe la exterior și înapoi. Întoarce [x,z] și normala spre interior.
// `fan` spune cât de dese sunt punctele în colțul din față-exterior.
function bagRing36(rear,front,corners,m=144,fan=60){
 const line=(t,a,b,n)=>Array.from({length:n},(_,i)=>{const x=a+(b-a)*(i+.5)/n;return [x,t(x)[0],60]})
 const p=[[rear[0],bagIn36(rear[0])[0],corners[0]],...line(bagIn36,rear[0],front[0],9),[front[0],bagIn36(front[0])[0],corners[1]],
  [front[1],bagOut36(front[1])[0],corners[2]],...line(bagOut36,front[1],rear[1],13),[rear[1],bagOut36(rear[1])[0],corners[3]]]
 const q=round36(p,6,true);q.push(q[0])
 // Puncte la distanțe egale, mai dese în colțuri
 const n=q.length-1,way=i=>Math.atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0]),s=[0]
 for(let i=0;i<n;i++){const a=abs(way(i)-way((i+n-1)%n)),b=abs(way((i+1)%n)-way(i));s.push(s[i]+Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1])+(q[i][0]>-780&&q[i][1]>430?fan:22)*(Math.min(a,2*pi-a)+Math.min(b,2*pi-b)))}
 const out=[];for(let j=0,k=0;j<=m;j++){
  const t=s[n]*j/m;while(k<n-1&&s[k+1]<t)k++
  const f=(t-s[k])/Math.max(1e-6,s[k+1]-s[k]);out.push([q[k][0]+(q[k+1][0]-q[k][0])*f,q[k][1]+(q[k+1][1]-q[k][1])*f])
 }
 return out.map((c,j)=>{
  const a=out[(j+m-1)%m],b=out[(j+1)%m],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1
  return {x:c[0],z:c[1],n:[-(b[1]-a[1])/l,(b[0]-a[0])/l]}
 })
}

function bags36(covers){
 const smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp,wide=[-638,bagFront36(494)]
 // Tăietura oblică dintre capac și corp, apoi poziția pe lățime: 0 la muchia dinspre coadă, 1 la cea exterioară
 const cutAt=z=>-1420+42*(z-168)/210,across=(x,z)=>{const [a]=bagIn36(x),[b]=bagOut36(x);return Math.max(0,Math.min(1,(z-a)/Math.max(1,b-a)))}
 // Raza muchiei de sus: mică spre coadă, mare pe umăr
 const edge=(x,z)=>mix(9,bagOut36(x)[3],smooth(across(x,z),.6,.95))
 // Până unde coboară capacul. Rostul din față trece prin axul balamalelor.
 const hem=(x,z,y)=>{const w=across(x,z);return mix(w>.5?Math.min(y-1,bagSkirt36(x)[1]):y-14,680-8*w,smooth(x,-820,-720))}
 const middle=(x,rear)=>{const q=Math.max(rear,Math.min(-790,x));return [q,(bagIn36(q)[0]+bagOut36(q)[0])/2]}
 // Capacul are o adâncitură sub difuzor, ascunsă de inel
 const lidTop=(x,z)=>{
  const {turn,a,b}=ring36,X=x-ring36.x,Z=z-ring36.z,c=cos(turn),s=sin(turn)
  return bagTop36(x,z)-45*(1-smooth(Math.hypot((X*c+Z*s)/a,(Z*c-X*s)/b),.62,.8))
 }
 for(const s of S){
  // Corpul fix. Sub capac este mai îngust și se oprește deasupra rostului; în spatele tăieturii este la vedere.
  const low36=bagLow36[s],roof=447,under=(x,z)=>smooth(x-cutAt(z),-34,12),ring=bagRing36([-1694,-1640],wide,[8,30,14,46]),m=ring.length-1
  // Colțul din față-exterior este net la rost și larg la muchia de jos: `soft` spune cât se mută acolo fiecare punct al conturului
  const [tipZ]=bagOut36(-702),tipX=bagFront36(tipZ),close=ring.map((c,j)=>Math.hypot(c.x-tipX,c.z-tipZ)<55?j:-1).filter(j=>j>=0)
  const from=close[0],to=close[close.length-1],soft=ring.map((c,j)=>{
   const f=(j-from)/(to-from);if(f<0||f>1)return [0,0]
   const bend=(a,t,b)=>(1-f)**2*a+2*f*(1-f)*t+f*f*b
   return [bend(ring[from].x,tipX,ring[to].x)-c.x,bend(ring[from].z,tipZ,ring[to].z)-c.z]
  })
  const body=(i,j)=>{
   const c=ring[j],w=across(c.x,c.z),u=under(c.x,c.z),r=edge(c.x,c.z),[a,b]=middle(c.x,-1560),flank=abs(c.n[1])*smooth(w,.5,.7),[zo]=bagOut36(c.x),[zl,ridge,fall=0]=low36(c.x)
   // Pe dreapta, fața din față este decupată în arc deasupra tobei, iar locașul ei se întinde spre spate sub tavanul `roof`
   const arch=s>0?smooth(c.x,-880,-700):0,tunnel=s>0?smooth(c.x,-1195,-1165):0
   const foot=mix(mix(mix(ridge-fall,roof,tunnel),ridge,s>0?smooth(w,.3,.7):1),arch36(c.z)[0],arch)
   const at=k=>[c.x+c.n[0]*k,c.z+c.n[1]*k],top=(x,z)=>bagTop36(x,z)-6*under(x,z),y0=top(...at(8*u))-r,rim=hem(c.x,c.z,y0),y1=Math.min(y0-2,rim-3)
   const sink=y=>rim+(y-rim)*(1-.93*smooth(c.x-cutAt(c.z),30,170))
   // Retragerea peretelui față de contur la rostul capacului, apoi locul muchiei de jos. Spre pământ, fața din față se retrage spre roată.
   const inHem=mix(flank*(zo-zl)*(y0-y1)/Math.max(1,y0-foot),9-flank*(bagSkirt36(c.x)[0]-zo),u),end=s>0?5:14
   const sole=q=>[c.x-.12*(y1-foot)*smooth(c.x,-900,-690)+soft[j][0]+c.n[0]*q,c.z-(zo-zl)*w+soft[j][1]+c.n[1]*q]
   let p
   if(i<4){const [x,z]=at(8*u+r),t=i/4,X=mix(a,x,t),Z=mix(b,z,t);p=[X,sink(top(X,Z)),Z]}
   else if(i<=10){const f=(i-4)/6*pi/2,[x,z]=at(8*u+r*(1-sin(f)));p=[x,sink(top(x,z)-r*(1-cos(f))),z]}
   else if(i===11){const [x,z]=at(inHem);p=[x,y1,z]}
   else{
    const inWall=mix(inHem,inHem*(1-abs(c.n[0])),u)
    if(i<=17){const t=(i-12)/5,g=at(inWall),h=sole(0),q=t**3-t;p=[mix(g[0],h[0],t)+soft[j][0]*q,mix(y1-1,foot+end,t),mix(g[1],h[1],t)+soft[j][1]*q]}
    else if(s>0){
     // Dedesubtul: un panou vopsit care coboară spre interior, apoi locașul tobei, deschis în față
     const f=Math.min(1,(i-17)/2)*pi/2,k=Math.min(1,Math.max(0,i-19)/2),side=abs(c.n[1])*smooth(w,.5,.7)
     const [x,z]=sole(5*(1-cos(f))+k*(side*mix(Math.min(230,.97*(zo-bagIn36(c.x)[0])),97,tunnel)+(1-side)*arch*60*smooth(c.z,364,376)))
     p=[x,foot+5*(1-sin(f))-side*fall*k**mix(.5,.7,tunnel),z]
     if(i===22)p=tunnel>.5?[x,roof,z]:[mix(x,a,.5),p[1],mix(z,b,.5)]
     if(i===23)p=[a,tunnel>.5?roof:low36(a)[1]-low36(a)[2],b]
    }
    else if(i<=21){const f=(i-17)/4*pi/2,[x,z]=sole(14*(1-cos(f)));p=[x,foot+14*(1-sin(f)),z]}
    else{const t=(i-21)/2,[x,z]=sole(14);p=[mix(x,a,t),mix(foot,low36(a)[1],t),mix(z,b,t)]}
   }
   const [zi]=bagIn36(p[0]),[z1,yo]=bagOut36(p[0]),lo=low36(p[0])[1],part=405/920
   const v=i<=10?part*Math.max(0,Math.min(1,(p[2]-zi)/(z1-zi))):w>.5||c.n[0]<-.5?part+(1-part)*Math.max(0,Math.min(1,(yo-p[1])/(yo-lo))):0
   // Desenul se termină cu rama lui la colțul din față; fața dinspre motocicletă rămâne în culoarea fondului
   return [p[0],p[1],s*p[2],((i<=10?p[0]:c.x)+1754)/1046,i>10&&c.n[0]<-.5?v*smooth(w,.02,.5):v,...bagPin36(p[0],p[1],p[2],w<.5,c.n[0]<-.75)]
  }
  // Vopseaua acoperă pereții și panoul de dedesubt, restul fundului este negru mat
  skin36(21,m,body,paint,'koi',{loop:true,crown:(x,z)=>bagTop36(x,abs(z))-6*under(x,abs(z))}).userData.sumi=s>0
  surface(2,m,(u,v)=>body(21+Math.round(u*2),Math.round(v*m)).slice(0,3),dark)

  // Capacul: umăr larg pe lateral și colț net pe rost. În jurul difuzorului, fața și peretele urcă drept până la inel,
  // iar din colț se deschide un con care le leagă.
  const lid=bagRing36([-1420,-1379],wide,[5,30,14,5],160,200),k=lid.length-1
  const sides=lid.map(c=>{
   const w=across(c.x,c.z),rear=1-smooth(c.x-cutAt(c.z),1,24),r=mix(edge(c.x,c.z),2.5,rear),at=q=>[c.x+c.n[0]*q,c.z+c.n[1]*q]
   // Peretele capacului iese puțin spre exterior, iar umărul se oprește la aceeași înclinare
   const lean=mix(.18,.15,smooth(c.x,-860,-800))*abs(c.n[1])*smooth(w,.5,.7)*(1-rear),e=pi/2-Math.atan(lean)
   const y0=bagTop36(c.x,c.z)-r*(1-cos(e)),low=hem(c.x,c.z,y0),foot=at(lean*(low-y0))
   // Locul de pe inel spre care urcă peretele
   const near=smooth(c.x,-860,-800)*smooth(c.z,285,330)
   let meet=at(r*sin(e))
   if(near){
    const [x,z]=reach36(-c.n[0],-c.n[1]),gap=(c.x-x)*-c.n[0]+(c.z-z)*-c.n[1]
    meet=c.n[1]<-.97&&c.x<x?[c.x,z]:c.n[0]<-.9&&c.z<z?at(mix(gap,7,smooth(z-c.z,0,60))):[x,z]
   }
   const high=lidTop(...meet),slope=((foot[0]-meet[0])*-c.n[0]+(foot[1]-meet[1])*-c.n[1])/(high-low)
   return {c,w,r,at,lean,e,y0,low,foot,near,meet,high,slope,mid:middle(c.x,-1330),start:at(r*sin(e)).map((q,n)=>mix(q,meet[n],near))}
  })
  const cover=(i,j)=>{
   const {c,w,r,at,lean,e,y0,low,foot,near,meet,high,mid,start}=sides[j]
   let p
   if(i<=7){const t=1-(1-i/7)**1.6,X=mix(mid[0],start[0],t),Z=mix(mid[1],start[1],t);p=[X,lidTop(X,Z),Z]}
   else if(i<=18){
    if(i<=15){const f=(i-7)/8*e,[x,z]=at(r*(sin(e)-sin(f)));p=[x,bagTop36(x,z)-r*(1-cos(f)),z]}
    else{const y=mix(y0,low,(i-15)/3),[x,z]=at(lean*(y-y0));p=[x,y,z]}
    const f=(i-7)/11*pi/2,out=sin(f)**1.25
    p=[mix(p[0],mix(meet[0],foot[0],out),near),mix(p[1],mix(low,high,cos(f)**1.25),near),mix(p[2],mix(meet[1],foot[1],out),near)]
   }
   else{const [x,z]=at(lean*(low-y0)+(i===19?2.5:9));p=[x,low-(i===19?2:1),z]}
   const drop=w>.5?Math.max(0,bagTop36(p[0],p[2])-p[1])/420:0,ahead=bagFront36(p[2])
   return [p[0],p[1],s*p[2],.8*across(p[0],p[2])+drop,(ahead-p[0]-8)/(ahead-cutAt(p[2])-16),...bagPin36(p[0],p[1],p[2],w<.5,c.n[0]<-.75)]
  }
  const shell=skin36(20,k,cover,paint,'nami',{loop:true,crown:(x,z)=>lidTop(x,abs(z))}).geometry.attributes.normal
  // Între inel și rost înclinarea vine din formulă, ca reflexia să treacă lin din față spre lateral
  sides.forEach(({c,near,slope},j)=>{
   if(near)for(let i=8;i<=18;i++){
    const f=(i-7)/11*pi/2,o=i*(k+1)+j,v=V(shell.getX(o),shell.getY(o),shell.getZ(o)),n=V(-c.n[0],Math.max(-.1,slope)*(cos(f)/sin(f))**.75,-c.n[1]*s).normalize()
    if(v.dot(n)<0)n.negate()
    v.lerp(n,near).normalize();shell.setXYZ(o,v.x,v.y,v.z)
   }
  })
  // Rostul dintre capac și corp: pe tăietura din spate, apoi pe lateral și peste fața din față
  tube(Array.from({length:40},(_,i)=>{const z=169+214*i/39,x=cutAt(z)-1.6;return [x,bagTop36(x,z)-6,s*z]}),2.3,dark,44)
  const seam=[];for(let j=0;j<k;j++){
   const c=lid[j],w=across(c.x,c.z);if(c.n[0]>-.6&&(w<.5||c.n[0]>.6))continue
   const y0=bagTop36(c.x,c.z)-edge(c.x,c.z)*.83,y=hem(c.x,c.z,y0),q=1.4+4.6*abs(c.n[1])-mix(.18,.15,smooth(c.x,-860,-800))*abs(c.n[1])*(y0-y)*smooth(w,.5,.7);seam.push([c.x+c.n[0]*q,y-2.5,s*(c.z+c.n[1]*q)])
  }
  tube(seam,2.4,dark,110)
  speaker36(s,covers)

  // Balamale pe fața din față, cu axul pe rost. Pe cobul drept stau mai aproape de motocicletă.
  for(const [y,z] of s>0?[[673,403],[678,261]]:[[672,435],[677,284]]){
   const x=bagFront36(z)+.5
   const start=scene.children.length
   for(const j of S){
    const leaf=new T.Shape([[-17,2],[17,2],[17,14],[11,33],[-11,33],[-17,14]].map(([a,b])=>new T.Vector2(a,b*j)))
    const o=cut(leaf,3,.8,steel,[x+1,y,z*s]);o.rotation.y=pi/2
    for(const [a,b] of [[0,25],[-9,11],[9,11]]){rod([x+4,y+b*j,z*s+a],[x+7.5,y+b*j,z*s+a],4.2,chrome,3.4,12);rod([x+7.5,y+b*j,z*s+a],[x+7.8,y+b*j,z*s+a],1.8,dark,1.8,6)}
   }
   rod([x+5,y,z*s-18],[x+5,y,z*s+18],4.6,steel,4.6,16)
   turn36(start,[x,y,z*s],-s*Math.atan(.235))
  }
  // Încuietoare
  {const x=-1363,z=205,y=bagTop36(x,z),n=V(-.52,1,-.12*s).normalize(),at=h=>[x+n.x*h,y+n.y*h,s*z+n.z*h]
   rod(at(-3),at(5),13.5,chrome,12.5);rod(at(5),at(5.6),9.5,steel);rod(at(5.6),at(6),7.5,chrome,7.5);const o=box(at(6.2),2,1.6,9,dark);o.rotation.z=.48}
 }
}

// Difuzorul oval din capac, cu axa lungă dinspre față-interior spre spate-exterior: inel în două trepte și cupolă din plasă fină, cu două pliuri
let mesh36,lip36
function speaker36(s,covers){
 const {x:x0,y:y0,a:ra,b:rb,turn}=ring36,start=scene.children.length,z1=s*ring36.z,at=(k,a,h)=>[x0+(ra+k)*cos(a),y0+h,z1+(rb+k)*sin(a)]
 const band=(rows,mt)=>surface(80,rows.length-1,(u,v)=>{const [k,h]=rows[Math.round(v*(rows.length-1))];return at(k,2*pi*u,h)},mt)
 band([[0,-34],[0,-7],[-1.6,-6],[-1.6,-4.6],[-14,-4.6]],black)
 band([[-2,-4.8],[-.4,-4.4],[.4,-2.6],[.2,-.8],[-1.2,.3],[-4.6,.6],[-6,-.4]],lip36??=mat(0x47474b,.1,.56,.6))
 // Conul și cele două tweetere se ghicesc prin plasă
 const oval=(p,q,h,n=48)=>Array.from({length:n+1},(_,i)=>[x0+p*cos(2*pi*i/n),y0+h,z1+q*sin(2*pi*i/n)])
 surface(56,6,(u,v)=>{const k=1-v,a=2*pi*u;return [x0+86*k*cos(a),y0-4-26*(1-k*k),z1+125*k*sin(a)]},rubber)
 tube(oval(27,46,-6),1.7,chrome,60);for(const q of [-17,17])rod([x0,y0-20,z1+q],[x0,y0-12,z1+q],q<0?14:9,dark,q<0?12:8,24)
 // Plasa: cupolă de 34 mm cu mijlocul aproape plat
 const h=(x,z)=>.4+34*(1-Math.min(1,Math.hypot(x/86,z/125))**4.4)
 if(!mesh36){
  const t=texture(64,64,c=>{c.fillStyle='#3a3f49';c.fillRect(0,0,64,64);c.fillStyle='#08080a';for(const [x,y] of [[16,16],[48,16],[0,48],[32,48],[64,48]]){c.beginPath();c.arc(x,y,12.5,0,2*pi);c.fill()}})
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=small27?4:8;mesh36=mat(0xa6b8ff,.1,.8,.24);mesh36.map=t;mesh36.transparent=true;mesh36.opacity=.93
 }
 const own=scene.children.length,uv=[],o=surface(64,16,(u,v)=>{const a=2*pi*u,k=v**.8,x=86*k*cos(a),z=125*k*sin(a);uv.push(x/4.6,z/4.6);return [x0+x,y0+h(x,z),z1+z]},mesh36)
 o.geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2))
 for(const q of [-.46,.46])tube(Array.from({length:30},(_,i)=>{const z=125*.86*(i/14.5-1),x=86*q*(1-.1*(i/14.5-1)**2);return [x0+x,y0+h(x,z)-.1,z1+z]}),.8,dark,40)
 // Eticheta mică, deschisă la culoare, de pe marginea plasei
 box([x0+72,y0+h(72,0)+.4,z1],5,.6,22,steel).rotation.z=-.72
 covers.push(...scene.children.slice(own))
 turn36(start,[x0,y0,z1],-s*turn,0,s*.0245)
}

// Coada: marginea exterioară a șinei (z,y)
const rail36=table36([[-1704,133,296],[-1671,140,318],[-1564,143,378],[-1508,144,408],[-1448,145.5,445],[-1388,148.5,485],[-1325,151.5,524],[-1260,154,563],[-1200,156.5,602],[-1145,160.5,635],[-1045,165.5,684],[-935,173,718],[-860,180,722],[-745,194,716]])
// Coama: jumătatea bazei, cu cât este poala ei mai sus decât marginea șinei, vârful și exponenții secțiunii (1-u^a)^b.
// Spre șa umerii se lățesc până la marginea șinei.
const spine36=table36([[-1575,70,12,400,2.2,1],[-1548,73,12,419,2.2,1],[-1488,85,11,474,2.2,1],[-1430,94,9,521,2.2,1],[-1372,101,8,564,2.2,1],[-1315,110,8,602,2.2,1],[-1245,120,6,647,2.4,.95],[-1155,136,2,701,2,.78],
 [-1110,143,0,725,2,.74],[-1065,151,0,745,1.9,.68],[-1020,159,0,764,1.9,.6],[-960,168,0,782,2.05,.53],[-910,172,0,793,2.35,.5],[-865,176,0,802,2.9,.55],[-820,181,0,807,3.3,.55],[-742,191,0,811,3.4,.55]])
function tail36(){
 const back=(u,v)=>[.5+u,(-v-745)/1110]
 // Secțiune de la axul motocicletei spre dreapta: coama, racordul de la poală, șina, buza rotunjită și peretele
 const half=x=>{
  const [zo,yr]=rail36(x),[zb,rise,top,a,b]=x<-1575?[zo*.7,0,yr+9,2,1]:spine36(x),foot=yr+rise,lip=zo-5,out=[]
  const ramp=z=>foot-rise*(z-zb)/(zo-zb),add=(z,y)=>out.push([z,(y+ramp(z)+Math.hypot(y-ramp(z),5))/2])
  for(let i=0;i<=20;i++){const t=i*pi/40;add(Math.min(lip-1,zb*sin(t)**(2/a)),foot+(top-foot)*cos(t)**(2*b))}
  const from=Math.min(lip-1,zb);for(const t of [.1,.24,.5,.8]){const z=from+(lip-from)*t;add(z,foot-1.7*(z-from))}
  const y=out.at(-1)[1]-.2*(lip-from)*rise/(zo-zb)
  for(let i=1;i<=5;i++){const t=i*pi/10;out.push([lip+5*sin(t),y-5*(1-cos(t))])}
  out.push([zo-1,yr-40]);return out
 }
 const xs=[];for(let x=-1704;x<=-1580;x+=12.4)xs.push(x)
 xs.push(-1576,-1573,-1566);for(let x=-1548;x<-745;x+=22)xs.push(x)
 const rows=xs.map(x=>{const h=half(x);return h.slice(1).reverse().map(([z,y])=>[x,y,-z]).concat(h.map(([z,y])=>[x,y,z]))})
 const m=rows[0].length-1
 skin36(rows.length-1,m,(i,j)=>{const [x,y,z]=rows[i][j];return [x,y,z,...back(z/330,x),...tailPin36(x,z)]},paint,'ryu')
 // Vârful în săgeată: placa se strânge de la șine până la bot, cu fața de jos plată
 const tip=[[-1704,133,296,9],[-1740,100,287,10],[-1780,64,276,9],[-1815,32,264,6],[-1838,11,255,3],[-1846,3,251.5,1]]
 const tipAt=table36(tip.slice().reverse())
 const peak=[];for(let i=0;i<=16;i++){
  const x=-1704-142*i/16,[w,y,h]=tipAt(x),low=228+16*(1-i/16)
  const p=round36([[0,low],[Math.max(2,w-5),low,3],[w,low+8,4],[w,y-1,5],[w*.55,y+h*.55,40],[0,y+h]],5)
  peak.push(p.slice(1,-1).map(([z,q])=>[x,q,-z]).reverse().concat(p.slice(1,-1).map(([z,q])=>[x,q,z])).concat([[x,y+h,0]]))
 }
 // Ordine: jos stânga, muchia stângă, creastă, muchia dreaptă, jos dreapta
 const order=peak.map(r=>{const k=(r.length-1)/2,l=r.slice(0,k),q=r.slice(k,2*k),top=r[2*k];return [[top[0],q[0][1],0],...l.slice().reverse(),top,...q.slice().reverse(),[top[0],q[0][1],0]]})
 skin36(order.length-1,order[0].length-1,(i,j)=>{const [x,y,z]=order[i][j];return [x,y,z,...back(z/330,x),...tailPin36(x,z)]},paint,'ryu')
 // Pereții laterali și fundul cozii, sub coburi, până în spatele roții, unde fundul urcă rotunjit
 skin36(22,24,(i,j)=>{
  const f=Math.max(0,i-16)/6*pi/2,x=i<16?-1704+334*i/16:-1370+62*sin(f),[zo,yr]=rail36(x),top=yr-42,low=233+.0645*(x+1820)
  const p=round36([[zo-1,top],[zo-1,low,9],[1-zo,low,9],[1-zo,top]],5),k=Math.round(j*(p.length-1)/24)
  return [x,p[k][1]+(top-p[k][1])*(1-cos(f)),p[k][0]]
 },trim31)
 // Aripa interioară neagră închide locul dintre coburi, deasupra roții
 surface(36,8,(u,v)=>{const x=-1690+1020*u,z=(2*v-1)*(bagIn36(x)[0]+5);return [x,rail36(x)[1]-39-6*(1-(2*v-1)**2),z]},dark)

 // Capacul din spatele șeii continuă coama, cu 6 mm mai sus, și se termină cu o margine arcuită
 const rim=table36([[0,-994],[45,-991],[90,-968],[120,-940],[150,-890],[172,-820],[187,-762],[198,-742]])
 const cap=(x,t)=>{const [zo,yr]=rail36(x),[,,top,a,b]=spine36(x);return [yr+(top+6-yr)*cos(t)**(2*b),(zo+4)*sin(t)**(2/a)]}
 const cowl=Array.from({length:49},(_,j)=>{
  const t=abs(j-24)*pi/48;let x0=-994;for(let k=0;k<12;k++)x0=(x0+rim(cap(x0,t)[1])[0])/2
  // Marginea coboară drept până pe coadă, apoi liniile merg spre șa
  return [[0,-6],[0,-1.3],[1.4,-.1],...Array.from({length:24},(_,i)=>[5+(-747-x0)*((i+1)/24)**1.3,0])].map(([d,h])=>{const x=Math.min(-742,x0+d),[y,z]=cap(x,t);return [x,y+h,Math.sign(j-24)*z]})
 })
 skin36(26,48,(i,j)=>{const [x,y,z]=cowl[j][i];return [x,y,z,...back(z/420,x),...tailPin36(x,z)]},paint,'ryu')
 tube(cowl.map(c=>c[0]).map(([x,y,z])=>[x-1.2,y+.6,z]),1.5,dark,90)
 // Fantele cu LED dintre coadă și coburi
 for(const s of S)for(const [d,mt,h] of [[4.6,black,-3],[3.1,strip,0],[1.2,edgeRed,2.4]])tube(Array.from({length:30},(_,i)=>{const x=-1671+313*i/29,[,y]=rail36(x);return [x-h*.5,y+1+h,s*(145+9.5*i/29)]}),d,mt,40)
}


// Rezervoarele. Rând: [x, centrul (y), apoi z,y pentru creasta de lângă consolă, umăr, locul cel mai lat și muchia de jos].
// La bot, fiecare punct are x propriu: [poziție pe lungime, [x,y,z] × 5].
const tanks36=[{
 // Rezervorul din filmări: 522 mm lățime
 rows:[[-303,742,28,736,49,724,88,712,70,694],[-268,768,38,762,65,746,113,727,82,697],[-190,822,53,808,99,790,161,749,104,705],[-120,860,64,846,123,818,196,770,122,712],
  [-47,893,74,888,150,863,228,795,136,718],[50,934,86,931,169,903,250,819,146,718],[140,956,95,952,174,920,261,831,148,717],[206,954,96,948,171,917,257,836,152,720],[260,940,95,935,164,909,246,839,155,731]],
 nose:[[330,[296,926,0],[298,921,90],[303,900,150],[318,838,206],[292,750,150]],[392,[318,900,0],[320,897,66],[333,874,95],[343,836,128],[317,778,118]],[430,[309,890,0],[310,888,40],[319,866,56],[327,836,70],[307,792,76]]],
 console:[41.4,957.4,-.052],length:648
},{
 // Rezervorul „Long range” din poze: 660 mm lățime, mai înalt și cu botul prelungit
 rows:[[-303,741,23,734,50,727,107,712,98,694],[-268,778,33,766,64,754,125,721,120,697],[-190,861,53,843,95,809,181,757,150,706],[-120,904,69,891,134,850,216,765,183,716],
  [-47,943,88,927,167,880,257,775,207,720],[50,972,116,966,206,911,299,790,228,716],[140,986,127,977,223,932,322,815,246,711],[206,984,128,972,224,938,330,832,258,712],[260,970,123,958,216,932,315,838,254,719]],
 nose:[[332,[300,950,0],[302,940,108],[305,914,174],[323,838,238],[287,729,238]],[402,[322,934,0],[327,921,72],[343,886,106],[356,834,138],[323,747,188]],[446,[316,924,0],[320,912,46],[331,880,66],[340,834,82],[313,765,112]]],
 console:[-39.6,966.4,0],length:660
}]
function fuel36(k){
 const {rows,nose,length}=tanks36[k],start=scene.children.length
 const flat=rows.map(([x,y,...r])=>[x,x,y,0,...[0,2,4,6].flatMap(j=>[x,r[j+1],r[j]])]).concat(nose.map(([s,...p])=>[s,...p.flat()]))
 const at=spline36(flat),end=flat.at(-1)[0],n=58,m=84,grid=[]
 for(let i=0;i<=n;i++){
  const f=i/n,s=f<.7?-303+563*f/.7:260+(end-260)*(f-.7)/.3,q=at(s),p=[0,1,2,3,4].map(j=>q.slice(3*j,3*j+3))
  const half=p.slice(1),l=line36([...half.slice().reverse().map(([x,y,z])=>[x,y,-z]),p[0],...half]),edge=l.length/2
  const side=Array.from({length:m/2-3},(_,j)=>{const t=j/(m/2-4);return [...l.at(.5+.5*t),t*edge]})
  // Muchia de jos se rotunjește și se întoarce spre interior
  const [x,y,z]=side.at(-1),[x0,y0,z0]=side.at(-2),r=6,u=Math.hypot(y-y0,z-z0),ty=(y-y0)/u,tz=(z-z0)/u
  for(const [a,b] of [[.71,.29],[1,1],[.71,1.71],[-1.2,3.4]])side.push([x+(x-x0)*.02,y+r*(a*ty-b*tz),z+r*(a*tz+b*ty),edge+3])
  const g=Math.max(0,Math.min(1,(x+300)/length))
  const paintAt=(s,[x,y,z,d])=>[x,y,s*z,g,(d-50)/(edge-50),d-(.6+.06*g+.045*sin(pi*g))*edge,41*g**.93*(1-.68*T.MathUtils.smoothstep(g,.93,1))]
  grid.push([...side.slice(1).reverse().map(q=>paintAt(-1,q)),...side.map(q=>paintAt(1,q))])
 }
 const row=i=>grid[Math.max(0,Math.min(n,i-1))]
 // Capetele se închid spre mijloc
 skin36(n+2,m,(i,j)=>{const q=row(i)[j];return i&&i<n+2?q:[q[0]+(i?-9:-3),i?q[1]*.5+419:q[1]*.4+430,q[2]*.35,...q.slice(3)]},paint,'tsubaki')
 surface(20,2,(u,v)=>{const q=grid[Math.round(u*n)],a=q[0],b=q[m];return [a[0]+(b[0]-a[0])*v,a[1]+4+(b[1]-a[1])*v,a[2]+(b[2]-a[2])*v]},dark)
 console36(k)
 for(const o of scene.children.slice(start))o.userData.tank=k
}

// Consola: aceeași piesă pe ambele rezervoare, măsurată din pozele de deasupra. Rând: [x, centru (y), apoi z,y pentru nervură, muchie și bază].
const console36rows=[[-138,908,6,908,14,906,17,899],[-133,917,18,915.5,29,912,33,899],[-103,941,30,939,42,932,48,908],[-67,964,38,960,55,951,62,923],[-29,985,43,981,67,970,75,939],[13,1004,50,1000,77,987,86,957],[47,1020,55,1015,83,1001,92,968],[70,1026,58,1024.5,87,1008,97,974],
 [113,1037.5,64,1037,92,1023,102,979],[143,1045.5,62,1045,88,1032,104,980],[166,1055.5,52,1054.5,78,1038,104,978],[182,1052,44,1050,71,1033,104,976],[203,1039,40,1037,66,1021,104,972],[229,1016,37,1014,63,1000,102,964],[250,993,35,991,60,980,98,956],[272,969,32,967,54,960,89,946],[287,948,24,947,42,944,68,936]]
function console36(k){
 const {face,fill,textOn}=kit36,start=scene.children.length,at=table36(console36rows),top=x=>at(x)[0]
 const xs=[-138,-136.5,-133,-127,-118,-103,-85,-67,-48,-29,-8,13,30,47,64,80,97,113,128,143,155,165,174,182,192,203,216,229,240,250,261,272,280,287]
 const rows=xs.map(x=>{
  const [y,za,ya,zb,yb,zc,yc]=at(x),r=5+13*T.MathUtils.smoothstep(x,112,176)
  const h=round36([[0,y],[za,ya,50],[zb,yb,r],[zc,yc,3],[zc-1,yc-22]],5)
  return h.slice(1).reverse().map(([z,q])=>[x,q,-z]).concat(h.map(([z,q])=>[x,q,z]))
 })
 const m=rows[0].length-1
 console30(skin36(rows.length+1,m,(i,j)=>{
  if(!i||i>rows.length){const [x,y,z]=rows[i?rows.length-1:0][j];return [x+(i?1:-1),Math.min(y,i?930:902),z*.9]}
  return rows[i-1][j]
 },paint))
 // Punct pe consolă, la înălțimea h deasupra ei
 const on=(x,z,h=0)=>{const a=Math.atan((top(x+4)-top(x-4))/8);return [x-h*sin(a),top(x)+h*cos(a),z]}
 const disc=(x,h0,h1,r,mt,e=r,n=56)=>rod(on(x,0,h0),on(x,0,h1),r,mt,e,n)
 // Bușon în locașul oval
 const well=Array.from({length:65},(_,i)=>{const a=i*pi/32,x=20+43*cos(a),z=42*sin(a);return on(x,z,-.6-1.6*(z/42)**2)})
 surface(64,3,(u,v)=>{const p=well[Math.round(u*64)],c=on(13,0,-13);return p.map((q,j)=>q+(c[j]-q)*v*.6)},dark)
 tube(well,2,black,80)
 disc(14,-22,-3,37,black);disc(14,-3,3.5,35,chrome,33.5);disc(14,3.5,4.6,33.5,steel,31);disc(14,4.6,5.2,12,chrome,11);disc(14,5.2,5.5,8.5,dark)
 // Șurubul din spate și emblema
 disc(-120,-3,.8,14.5,black);disc(-120,.8,2.6,10,chrome,8.8);disc(-120,2.6,2.9,4.4,dark,4.4,6)
 face(on(-49,0,1.2),20,23,-pi/2+Math.atan((top(-43)-top(-55))/12),c=>{fill(c,0,0,512,256,'#c7c7c7');fill(c,12,6,488,244,'#23252a');c.fillStyle='#eee';c.beginPath();for(const [i,[x,y]] of [[256,16],[439,75],[368,101],[232,59],[199,74],[431,148],[260,204],[70,149],[148,123],[275,167],[316,151],[74,74]].entries())c[i?'lineTo':'moveTo'](x,y);c.closePath();c.fill();textOn(c,'SUZUKI',256,240,35)})
 // Rama vitezometrului
 tube([...glass36,glass36[0]].map(([x,z])=>[x,1026.5+(x-64)*.266,z]),2.6,black,96)
 place36(start,k)
}
// Conturul geamului: x de la marginea dinspre pilot spre față, z lateral
const glass36=[[64,-65],[93,-75],[135,-60],[156,-39],[156,39],[135,60],[93,75],[64,65]]
// Mută piesele create după `start` de pe rezervorul „Long range” pe cel cu numărul k
function place36(start,k){
 const [x,y,a]=tanks36[k].console,[x0,y0]=tanks36[1].console
 const m=new T.Matrix4().makeTranslation(x,y,0).multiply(new T.Matrix4().makeRotationZ(a)).multiply(new T.Matrix4().makeTranslation(-x0,-y0,0))
 for(const o of scene.children.slice(start))o.applyMatrix4(m)
}


// Linie prin puncte [x,y,z,rază]. Punctele cu rază primesc un arc din `steps` pași, celelalte rămân cum sunt.
function bend36(points,steps=4){
 const out=[],n=points.length
 for(let i=0;i<n;i++){
  const p=V(...points[i].slice(0,3)),r=points[i][3]
  if(!r||!i||i===n-1){out.push(p.toArray());continue}
  const a=V(...points[i-1].slice(0,3)).sub(p),b=V(...points[i+1].slice(0,3)).sub(p),la=a.length()||1,lb=b.length()||1
  a.divideScalar(la);b.divideScalar(lb)
  const half=Math.acos(Math.max(-1,Math.min(1,a.dot(b))))/2,t=Math.min(r/Math.max(.05,Math.tan(half)),.48*la,.48*lb),w=sin(half)
  for(let k=0;k<=steps;k++){
   const f=k/steps,c0=(1-f)*(1-f),c1=2*f*(1-f)*w,c2=f*f,d=c0+c1+c2
   out.push(p.clone().multiplyScalar(d).addScaledVector(a,c0*t).addScaledVector(b,c2*t).divideScalar(d).toArray())
  }
 }
 return out
}
// Două foi vecine primesc aceeași lumină pe linia comună: coloana ja din a, coloana jb din b
function weld36(a,ja,b,jb,n){
 const p=a.geometry.attributes.normal,q=b.geometry.attributes.normal,ma=p.count/(n+1),mb=q.count/(n+1)
 for(let i=0;i<=n;i++){
  const s=i*ma+ja,t=i*mb+jb,v=V(p.getX(s)+q.getX(t),p.getY(s)+q.getY(t),p.getZ(s)+q.getZ(t)).normalize()
  p.setXYZ(s,v.x,v.y,v.z);q.setXYZ(t,v.x,v.y,v.z)
 }
}

// Carenajul, jumătatea dreaptă. Liniile merg de la mijloc spre vârful aripii, stațiile sunt la distanțe egale pe fiecare linie.
const cowl36={
 // De sus în jos: buza de sub parbriz, trei linii de panou, creasta
 panel:[
  [[559,1286,0],[557,1286,64],[546,1286,129],[528,1286,196],[510,1285,272],[499,1279,363],[486,1263,468],[463,1240,545]],
  [[596,1251,0],[594,1252,77],[587,1255,154],[575,1256,231],[557,1256,306],[532,1256,382],[499,1249,460],[461,1238,546.5]],
  [[655,1178,0],[652,1179,84],[640,1182,166],[622,1191,247],[597,1206,322],[559,1221,392],[510,1233,464],[458,1235,548]],
  [[728,1076,0],[724,1081,87],[703,1097,170],[671,1124,247],[626,1158,318],[572,1200,391],[515,1223,466],[454,1231,549]],
  [[809,936,0],[803,947,85],[764,996,159],[698,1058,233],[635,1125,311],[577,1187,387],[512,1214,467],[448,1225,549]]],
 // Fațeta de sub creastă: pliul moale și marginea de jos
 facet:[
  [[809.5,934.6,0],[800,941,79],[765,966,153],[713,1010,218],[654,1052,286],[576,1087,351],[503,1108,440],[419,1142,535]],
  [[810,933.2,0],[804,941,93],[760,965,175],[684,984,244],[587,1000,295],[497,1014,330],[446,1056,358],[426,1104,386]]],
 // Lobul de lângă far: muchia de sus, burta, marginea de jos (întâi rama farului, apoi până în spate)
 lobe:[
  [[810,931.5,0],[809,932,47],[802,931,94],[789,926,141],[765,927,187],[725,934,232],[679,945,280],[634,957,325],[592,969,362],[556,977,379],[524,985,374]],
  [[821,918,0],[819,917,45],[808,913,89],[787,905,133],[757,892,176],[722,877,219],[682,875,261],[645,884,302],[612,899,335],[584,923,365],[553,951,386]],
  [[828,900,0],[812,901,60],[786,905,108],[765,887,126],[743,849,112],[712,817,116],[694,812,161],[679,830,206],[647,848,251],[598,865,302],[552,905,365]]],
 // Treptele dintre fațetă și lob: lățime, înălțime, cât din înălțime e peretele întunecat și direcția spre exterior, în grade
 step:[[0,1.5,0,0],[0,3,0,0],[2,12,.4,8],[7,29,3,21],[15,40,13,35],[22,44,20,44],[34,45,26,46],[51,42,26,52],[63,35,21,63],[65,28,16,78],[62,22,12,90]]
}
// Linia întreagă, din vârful stâng în cel drept: w de la -1 la 1
function span36(row){
 const n=row.length-1,f=spline36([...row.slice(1).reverse().map(([x,y,z],i)=>[i-n,x,y,-z]),...row.map((p,i)=>[i,...p])])
 return w=>f(w*n)
}
function fairing36(){
 const {smoothstep}=T.MathUtils,panel=cowl36.panel.map(span36),facet=cowl36.facet.map(span36),n=132,rows=[]
 const mix=(a,b,t)=>a.map((q,j)=>q+(b[j]-q)*t)
 for(let i=0;i<=n;i++){
  const w=2*i/n-1,p=line36(panel.map(f=>f(w))),q=line36([panel[4](w),...facet.map(f=>f(w))]),ridge=q.at(0),t=Math.min(13,.4*q.length,.3*p.length)
  const a=p.at(1-t/p.length),b=q.at(t/q.length),arc=[]
  for(let k=0;k<=6;k++){const f=k/6;arc.push(a.map((v,j)=>(1-f)**2*v+2*f*(1-f)*ridge[j]+f*f*b[j]))}
  const top=p.at(0),end=1-.75*smoothstep(abs(w),.86,1),low=q.at(1),side=Math.sign(w)*smoothstep(abs(w),.5,.9)
  // Buzele se răsfrâng spre interior
  const lip=[[-17,-8],[-10,-3],[-3.5,-.4]].map(([x,y])=>[top[0]+x*end,top[1]+y*end,top[2]*(1+.004*x*end)])
  const hem=[[-2,1,-1],[-5,2.5,-3],[-15,5,-9]].map(([x,y,z])=>[low[0]+x,low[1]+y,low[2]+z*side])
  rows.push({
   up:[...lip,...Array.from({length:21},(_,k)=>p.at(k/21*(1-t/p.length))),...arc.slice(0,4)],
   down:[...arc.slice(3),...Array.from({length:12},(_,k)=>q.at(t/q.length+(1-t/q.length)*(k+1)/12)),...hem],
   run:p.length,w
  })
 }
 const mu=rows[0].up.length-1,md=rows[0].down.length-1
 const upper=skin36(n,mu,(i,j)=>{
  const {up,run}=rows[i],[x,y,z]=up[j],d=Math.hypot(...up[mu].map((v,k)=>v-up[j][k])),s=Math.max(0,1-d/run)
  // Dungile B.O.S.S. merg paralel cu creasta, la 12 mm de ea
  const wide=15+19*sin(pi*Math.min(1,abs(z)/545))
  return [x,y,z,.5-z/1120,.75*s+.25*(1286-y)/350,12+wide-d,wide]
 },paint,'kabuto')
 const lower=skin36(n,md,(i,j)=>rows[i].down[j],trim31)
 weld36(upper,mu,lower,0,n)

 // Treptele și lobii, dintr-o bucată de la un capăt la altul
 const lobe=cowl36.lobe.map(span36),last=cowl36.step.length-1,N=140
 const stepAt=spline36([...cowl36.step.slice(1).reverse().map(([a,h,b,q],i)=>[i-last,a,h,b,-q]),...cowl36.step.map((p,i)=>[i,...p])])
 const low=[];for(let i=0;i<=N;i++){
  const w=2*i/N-1,[a,high,b,deg]=stepAt(w*last),wide=Math.max(0,a),wall=Math.max(0,b),o=[cos(deg*pi/180),sin(deg*pi/180)],l=line36(lobe.map(f=>f(w))),e=l.at(0)
  const at=(out,up)=>[e[0]+o[0]*out,e[1]+up,e[2]+o[1]*out],flat=.09*high,k=Math.min(15,.45*wide),front=1-smoothstep(abs(w),.34,.52)
  const r=11*Math.min(1,wide/20)+1.5,face=Array.from({length:12},(_,q)=>l.at((r+5)/l.length+(1-(r+5)/l.length)*(q/11)))
  const end=face.at(-1),back=[-16*front-13*o[0]*(1-front),5*(1-front),-13*o[1]*(1-front)]
  low.push(bend36([at(-wide,high),[...at(k-wide,flat+wall),.2+.35*wall],[...at(Math.min(0,k-4*Math.min(1,wall/12)-wide),flat),.2+.16*wall],[...e,r],...face.slice(0,-1),[...end,3],end.map((v,q)=>v+back[q])],5))
 }
 const m=low[0].length-1
 skin36(N,m,(i,j)=>low[i][j],trim31)
 // Interiorul lobilor, negru mat, văzut prin locașul farului și de dedesubt
 surface(70,8,(u,v)=>{const q=low[Math.round(u*N)],[x,y,z]=q[Math.round(24+v*(m-26))],k=Math.sign(z)*smoothstep(abs(z),20,120);return [x-5,y+1.5,z-4*k]},dark)
 // Pâlnia neagră dintre rama carenajului și far
 surface(56,5,(u,v)=>{
  const q=low[Math.round(N*(.27+.46*u))][m],y=q[1]-844,l=Math.hypot(y,q[2]),k=1-v+v*Math.min(1,74/l),e=v*v*(3-2*v)
  return [q[0]+(676-q[0])*e,844+y*k,q[2]*k]
 },black)
 // Cheder de cauciuc pe buza aripii, de la parbriz peste vârf până la treaptă
 const {grille}=kit36,rim=[],at=w=>Math.round((w+1)*n/2)
 for(let i=at(.49);i<n;i+=2)rim.push(rows[i].up[2])
 rim.push(rows[n].up[2],rows[n].up[14],rows[n].up[mu],...[4,6,8,10,12,14].map(j=>rows[n].down[j]))
 for(let i=n-1;i>at(.62);i-=2)rim.push(rows[i].down[md-1])
 for(const s of S)tube(rim.map(([x,y,z])=>[x,y,s*z]),3.2,rubber,150)

 // Interiorul: panou negru lucios, adâncit la mijloc și lipit de buză la capete
 const inside=[
  [[478,1268,0],[478,1268,64],[474,1267,128],[466,1265,193],[456,1262,266],[452,1256,352],[458,1245,450],[459,1230,541]],
  [[432,1225,0],[432,1225,64],[428,1223,127],[421,1221,191],[414,1217,263],[416,1210,349],[434,1200,446],[441,1192,541]],
  [[405,1130,0],[405,1130,62],[401,1128,124],[394,1126,186],[388,1122,256],[396,1118,340],[419,1128,440],[423,1150,535]],
  [[398,1060,0],[398,1060,60],[396,1058,118],[392,1056,177],[392,1054,242],[408,1056,318],[430,1084,405],[419,1132,520]],
  [[425,1014,0],[425,1014,58],[427,1012,114],[436,1009,170],[458,1007,228],[492,1012,300],[446,1057,352],[428,1105,382]]].map(span36)
 surface(96,26,(u,v)=>{
  const w=2*u-1,r=rows[Math.round(u*n)],p=[r.up[0],...inside.map(f=>f(w))]
  return line36(abs(w)>.68?[...p.slice(0,5),mix(p[5],r.down[md],smoothstep(abs(w),.68,.8))]:p).at(v)
 },black)
 for(const s of S){
  // Spatele lobului, tot negru lucios, de sub difuzor până la marginea de jos
  const up=line36([[440,1008,108],[448,1008,150],[456,1007,192],[468,1007,230],[484,1009,264],[498,1012,298],[508,1012,322],[514,1008,334]])
  const down=line36([[690,828,120],[672,836,166],[655,847,210],[628,860,255],[590,876,306],[554,914,364],[545,950,380],[518,984,366]])
  surface(36,14,(u,v)=>{const a=up.at(u),b=down.at(u),h=sin(pi*v);return [a[0]+(b[0]-a[0])*v-16*h,a[1]+(b[1]-a[1])*v-10*h,s*(a[2]+(b[2]-a[2])*v)]},black)
  // Difuzor oval, lăsat pe spate cu 21 de grade
  const c=[393,1163,s*290],first=scene.children.length
  kit36.shell([[c[0]+22,c[1],c[2],0,0],[c[0]+20,c[1],c[2],88,122],[c[0]+4,c[1],c[2],87,120],[c[0]-3,c[1],c[2],83,115],[c[0]-2,c[1],c[2],0,0]],jade32,0,.96)
  grille([c[0]-3,c[1],c[2]],108,77,0)
  turn36(first,c,0,-.36,0)
  // Oglinda de la capătul aripii
  const glassAt=scene.children.length,plan=[[-48,26,13],[46,52,16],[41,-46,13],[-32,-50,15]]
  const ring=k=>new T.Shape(round36(plan.map(([z,y,r])=>[z*s*k,y*k,r]),6,true).map(q=>new T.Vector2(...q)))
  for(const [k,d,m,x] of [[1.07,8,black,9],[1,1.2,chrome,-1.6]]){const o=cut(ring(k),d,1.2,m,[416+x,1165,s*490]);o.rotation.y=-pi/2}
  turn36(glassAt,[416,1165,s*490],s*.12,-.1,0)
 }
}

// Bandă cu secțiune rotunjită de-a lungul unei linii. at(t) dă punctul, up direcția înălțimii; w și h sunt jumătăți de grosime și înălțime.
function sweep36(at,up,w,h,m,{n=60,p=.55,cap=.03}={}){
 const e=.002,U=V(...up).normalize()
 return surface(n,24,(u,v)=>{
  const a=V(...at(Math.max(0,u-e))),t=V(...at(Math.min(1,u+e))).sub(a).normalize(),o=t.clone().cross(U).normalize(),q=o.clone().cross(t)
  const f=Math.min(u,1-u)/cap,k=f<1?Math.sqrt(Math.max(0,1-(1-f)**2)):1,b=2*pi*v
  return V(...at(u)).addScaledVector(o,w*k*pow(cos(b),p)).addScaledVector(q,h*k*pow(sin(b),p)).toArray()
 },m)
}

// Parbrizul: conturul celui din filmări (196 mm), unul înalt și unul scurt fumuriu. Întoarce [mediu, înalt, scurt].
const glassLine36=z=>541-71*(abs(z)/249)**1.57
function screens36(){
 const edge=mat(0x5d5145,.3,.2);edge.transparent=true;edge.opacity=.48
 const smoke=mat(0x171d24,.42,.3)
 const make=(tall,top,bend,m)=>{
  const at=(a,v)=>{const q=sin(a*pi/2),h=tall*Math.max(0,1-abs(q)**bend)**(1/bend)*v,z=q*(257-(257-top)*h/tall);return [glassLine36(z)-.48*h,1293+h,z]}
  return [surface(96,20,(u,v)=>at(2*u-1,v),m),tube(Array.from({length:73},(_,i)=>at(i/36-1,1)),1.7,edge,150)]
 }
 const all=[make(196,256,3.05,glass),make(322,214,3.4,glass),make(104,236,2.9,smoke)]
 // Rama neagră cu fante ovale și trei șuruburi
 const line=t=>{const z=266*(2*t-1);return [glassLine36(z)+4,1292,z]},lean=[-.43,.9,0]
 sweep36(line,lean,6.5,13.5,black,{n:90,p:.5,cap:.025})
 const face=(z,up,out)=>{const n=V(1,0,142*1.57*Math.sign(z)*(abs(z)/249)**.57/249).normalize(),q=V(...lean).normalize();n.addScaledVector(q,-n.dot(q)).normalize();return V(glassLine36(z)+4,1292,z).addScaledVector(q,up).addScaledVector(n,out).toArray()}
 for(const s of S)for(let k=0;k<3;k++){
  const c=48+66*k,oval=(r,out)=>Array.from({length:33},(_,i)=>{const a=i*pi/16;return face(s*(c+27*r*pow(cos(a),.8)),5.4*r*sin(a),out)}),ring=oval(1,6.9)
  surface(32,2,(u,v)=>{const q=ring[Math.round(u*32)],o=face(s*c,0,6.9);return q.map((x,j)=>x+(o[j]-x)*v)},dark);tube(ring,1.1,pipe,40)
 }
 for(const z of [-249,0,249]){rod(face(z,0,4),face(z,0,10.5),8.4,chrome,6.8,24);rod(face(z,0,10.5),face(z,0,11),3.2,dark,3.2,6)}
 return all
}

// Farul are înclinarea și mărimea măsurate: inelul LED de la (738,898) la (714,790), 138 mm lățime
function lamp36(start){
 const m=new T.Matrix4().makeTranslation(726,844,0).multiply(new T.Matrix4().makeRotationZ(-.218)).multiply(new T.Matrix4().makeScale(1,1.063,.91)).multiply(new T.Matrix4().makeTranslation(-744,-834.5,0))
 for(const o of scene.children.slice(start))o.applyMatrix4(m)
}

// Bordul: ecranul sus, imediat sub parbriz, capacul radioului sub el, comutatoarele de o parte și de alta
function dash36(start){
 const go=(o,from,to,turn,k)=>o.applyMatrix4(new T.Matrix4().makeTranslation(...to).multiply(new T.Matrix4().makeRotationZ(turn)).multiply(new T.Matrix4().makeScale(...k)).multiply(new T.Matrix4().makeTranslation(...from.map(q=>-q))))
 for(const o of scene.children.slice(start)){
  if(o.userData.tank!==undefined)continue
  const {y,z}=o.position,s=Math.sign(z)
  if(y<1060.5)go(o,[0,0,0],[34,66,0],0,[1,1,1])
  else if(abs(z)>80)go(o,[198,1160,s*106],[404,1212,s*131],-.24,[.8,.78,.8])
  else if(y>1130)go(o,[157,1172,0],[376,1251,-2],-.23,[1,1,1])
  else go(o,[189,1091,0],[404,1146,0],-.12,[1.15,1.32,1.42])
 }
}

// Ghidonul „T”: tub de bază prins pe jug, două montante drepte și capete lăsate spre pilot
const bar36=t=>[144-.479*(t-170),1432-.2*(t-170),t]
// Unde ajunge pe ghidonul real o piesă desenată pentru cel vechi
function lift36(x,y,z){
 const k=T.MathUtils.smoothstep(y,1120,1300),d=Math.max(0,abs(z)-161)
 return [x+30+k*(24-.213*d),y+22+k*(84-.05*d),z+6*k*Math.sign(z)]
}
function bars36(){
 const [x0,y0]=[262,1084]
 rod([x0,y0,-150],[x0,y0,150],16,paint,16,40)
 for(const s of S){
  const w=56*s
  rod([x0,y0,w-15],[x0,y0,w+15],25,black);for(const x of [x0-18,x0+18])rod([x,y0+13,w],[x,y0+24,w],5,steel,5,6)
  rod([x0,y0,s*142],[x0,y0,s*150],19,black)
  const post=[[264,1076,160],[261,1096,159],[250,1130,156],[228,1196,154],[196,1286,158],[168,1364,165],[149,1419,169],[144,1434,170]].map(([x,y,z])=>[x,y,s*z])
  tube(post,19.5,paint,64);ball(post[0],19.5,19.5,19.5,paint);rod([x0,y0,s*150],[x0,y0,s*160],16,paint)
  const at=t=>{const [x,y,z]=bar36(t);return [x,y,s*z]}
  rod(at(149),at(320),19.5,paint);rod(at(146),at(149),17,black,19.5)
  rod(at(318),at(455),20.4,rubber);for(const t of [324,334,443,449])rod(at(t),at(t+3),21.6,black)
  rod(at(455),at(462),19,black,15);rod(at(462),at(463),11,pipe)
 }
}

// Capac cu muchia rotunjită. Conturul [x,y,rază] urcă de la z0 la z1, muchia are raza r, iar fața este bombată cu `dome`.
// `lean(x,y)` mută fața în adâncime, pentru capacele care nu stau paralel cu motocicleta. s=-1 pune piesa pe stânga.
function boss36(points,z0,z1,m,{s=1,r=8,dome=0,lean=()=>0,steps=5,face=4}={}){
 const p=round36(points.map(([x,y,q=4])=>[x,y,q]),steps,true),n=p.length
 let area=0,cx=0,cy=0;p.forEach(([x,y],i)=>{const [a,b]=p[(i+1)%n],k=x*b-a*y;area+=k;cx+=(x+a)*k;cy+=(y+b)*k});cx/=3*area;cy/=3*area
 const side=Math.sign(area),inner=p.map(([x,y],i)=>{const a=p[(i+n-1)%n],b=p[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [-side*(b[1]-a[1])/l,side*(b[0]-a[0])/l]})
 return skin36(7+face,n,(i,j)=>{
  const [x,y]=p[j%n],[a,b]=inner[j%n]
  let q=[x,y],z=z0
  if(i>0&&i<=7){const f=(i-1)/6*pi/2,o=r*(1-cos(f));q=[x+a*o,y+b*o];z=z1-r+r*sin(f)}
  else if(i>7){const t=(i-7)/face;q=[x+a*r+(cx-x-a*r)*t,y+b*r+(cy-y-b*r)*t];z=z1+dome*(1-(1-t)**2)}
  return [q[0],q[1],s*(z+lean(...q))]
 },m,undefined,{loop:true})
}

// Corp de revoluție în jurul unei axe paralele cu Z. Profil: [z,rază]; un rând scris de două ori lasă muchia vie.
function lathe36(profile,x,y,m,s=1,k=64){
 return skin36(profile.length-1,k,(i,j)=>{const a=2*pi*j/k,[z,r]=profile[i];return [x+r*cos(a),y+r*sin(a),s*z]},m,undefined,{loop:true})
}

// Țeavă cu grosime variabilă. Rând: [x,y,z,rază]
function pipe36(rows,m,n=90,k=36){
 const l=line36(rows),c=Array.from({length:n+1},(_,i)=>l.at(i/n)),f=[];let u
 for(let i=0;i<=n;i++){
  const t=V(...c[Math.min(n,i+1)].slice(0,3)).sub(V(...c[Math.max(0,i-1)].slice(0,3))).normalize()
  if(!u)u=abs(t.y)<.9?V(0,1,0):V(1,0,0)
  u.addScaledVector(t,-u.dot(t)).normalize();f.push([u.clone(),t.clone().cross(u)])
 }
 return skin36(n,k,(i,j)=>{const [x,y,z,r]=c[i],[a,b]=f[i],q=2*pi*j/k,w=r*cos(q),h=r*sin(q);return [x+a.x*w+b.x*h,y+a.y*w+b.y*h,z+a.z*w+b.z*h]},m,undefined,{loop:true})
}

// Bară din țeavă dreaptă, cu îmbinări tăiate la unghi: fiecare inel stă în planul care împarte colțul în două
function miter36(points,r,m,k=20){
 const p=points.map(q=>V(...q.slice(0,3))),n=p.length-1,d=p.slice(1).map((q,i)=>q.clone().sub(p[i]).normalize()),ring=[]
 let u=abs(d[0].y)<.9?V(0,1,0):V(1,0,0)
 for(let i=0;i<=n;i++){
  const t=d[Math.max(0,i-1)],b=d[Math.min(n-1,i)].clone().add(t).normalize();u=u.clone().addScaledVector(t,-u.dot(t)).normalize()
  const w=t.clone().cross(u);ring.push(Array.from({length:k+1},(_,j)=>{const q=2*pi*j/k,o=u.clone().multiplyScalar(r*cos(q)).addScaledVector(w,r*sin(q));return o.addScaledVector(t,-o.dot(b)/t.dot(b)).add(p[i]).toArray()}))
 }
 return skin36(n,k,(i,j)=>ring[i][j],m,undefined,{loop:true})
}

// Motorul în V: arborele la (98,326), cilindrii la 27 de grade față de verticală, bara capacelor cromate la 380 mm de arbore
function engine36(){
 const hub=[98,326],at=(v,w,d)=>[hub[0]+v*(.454*d-.891*w),hub[1]+.891*d+.454*w]
 const bolt=(x,y,z,r,s,h=6)=>{rod([x,y,s*(z-10)],[x,y,s*z],r*1.25,steel);rod([x,y,s*z],[x,y,s*(z+h)],r,chrome,r*.92,16);rod([x,y,s*(z+h)],[x,y,s*(z+h+.5)],r*.5,dark,r*.5,6)}
 ball([40,345,0],285,165,150,black);ball([-250,360,0],190,150,128,black);box([98,470,0],250,220,150,dark)
 for(const v of S){
  // Nervurile: plăci negre subțiri cu muchia lustruită, 17 bucăți la 13 mm
  const wide=d=>Math.min(100,d*.52-8),plan=round36([[-1,-1,.42],[1,-1,.42],[1,1,.42],[-1,1,.42]],6,true),N=plan.length
  const fin=(d,j,o)=>{const [a,b]=plan[j%N],[x,y]=at(v,a*(wide(d)-o),d);return [x,y,b*(112-o)]}
  for(const k of [0,1,2]){
   const count=k<2?6:5,from=112+k*78
   skin36(count*4,N,(i,j)=>{const f=Math.min(count-1,i>>2),q=i>>2>f?3:i&3;return fin(from+f*13+[0,0,4.6,4.6][q],j,[17,.8,.8,17][q])},black,undefined,{loop:true})
   skin36(count*4-1,N,(i,j)=>{const f=i>>2,q=i&3;return fin(from+f*13+[1.4,1.4,3.2,3.2][q],j,[18,0,0,18][q])},machined,undefined,{loop:true})
  }
  const [x0,y0]=at(v,0,70),[x1,y1]=at(v,0,345);rod([x0,y0,0],[x1,y1,0],98,dark)
  const head=box([...at(v,0,364),0],180,60,206,black);head.rotation.z=-v*.471
  const lid=box([...at(v,4,400),0],132,32,184,black);lid.rotation.z=-v*.471
  // Capacul cromat în „T”: buză, doi umeri rotunjiți, pana din mijloc și piciorul cu fante.
  // Pe dreapta piciorul stă cu 22 mm mai spre față decât axul cilindrului, pe stânga stă drept.
  for(const s of S){
   const c=s>0?-22*v:v<0?4:0,end=s>0&&v<0?100:82,to=list=>list.map(([w,d,q])=>[...at(v,w,d),q])
   boss36(to([[-84,368,5],[end,368,5],[end,381,4],[-84,381,4]]),96,136,chrome,{s,r:4})
   boss36(to([[-82,374,6],[c-22,374,5],[c-17,421,9],[c-40,417,16],[-78,397,12]]),96,144,chrome,{s,r:14})
   boss36(to([[c+22,374,5],[end-2,374,6],[end-6,397,12],[c+42,416,16],[c+16,421,9]]),96,144,chrome,{s,r:14})
   boss36(to([[c-39,371,4],[c+39,371,4],[c+20,425,8],[c-19,425,8]]),96,150,chrome,{s,r:7})
   boss36(to([[c-36,369,4],[c+36,369,4],[c+19,281,6],[c-19,281,6]]),96,139,chrome,{s,r:4})
   for(let i=0;i<9;i++){const d=288+i*9.2,w=17+i*1.75;box([...at(v,c,d-4.6),s*138.6],2*w,1.8,2.4,dark).rotation.z=-v*.471;rod([...at(v,c-w,d),s*137.4],[...at(v,c+w,d),s*137.4],4.3,chrome,4.3,12)}
   for(const w of [-70,end-14])bolt(...at(v,w,379),139,6,s,4)
  }
 }
 // Conducte și mufe între cilindri, văzute pe lângă nervuri
 for(const s of S){tube([[110,640,s*70],[106,560,s*104],[118,480,s*112],[150,420,s*124]],9,black,40);tube([[92,650,s*60],[84,540,s*96],[88,470,s*108]],6,rubber,40)}

 // Dreapta: capacul ambreiajului, capacul transmisiei, carcasa neagră cu buză cromată
 boss36([[-199,398,10],[-191,424,8],[-160,437,8],[-155,457,7],[-98,481,10],[-66,474,10],[-20,470,20],[60,440,30],[74,372,30],[44,302,30],[-40,286,20],[-106,342,8],[-152,344,10],[-170,358,8],[-168,376,8]],140,184,chrome,{r:10})
 pipe36([[-201,400,178,2],[-198,400,179,9],[-190,400,180,13],[-178,400,180,14],[-80,400,180,14]],chrome,24,28)
 boss36([[-147,441,5],[-98,464,8],[-66,458,10],[-60,436,8],[-92,421,8],[-147,427,5]],176,190,chrome,{r:5})
 boss36([[-160,381,5],[-96,381,5],[-100,349,6],[-150,351,8]],176,188,chrome,{r:5})
 for(const [x,y] of [[-176,424],[-92,468],[-158,362]])bolt(x,y,186,5.5,1,4)
 lathe36([[150,88],[190,88],[196,87],[201,84],[204,79],[204,79],[204,76],[203,75],[203,75],...Array.from({length:9},(_,i)=>[203+7*(1-(1-i/8)**2),75*(1-i/8)])],-15,372,chrome)
 boss36([[40,470,20],[84,486,8],[128,484,8],[160,466,10],[182,424,8],[183,389,8],[158,362,14],[110,330,20],[50,330,20]],110,170,black,{r:9})
 tube([[82,482,170],[112,479,171],[140,470,171],[158,452,171],[173,426,171],[178,392,171]],3.8,chrome,50)
 for(const [x,y] of [[84,479],[118,475],[151,458],[170,427],[176,394]]){rod([x,y,166],[x,y,176],8,chrome,7.4,20);bolt(x,y,176,4.6,1,4)}
 kit36.oval([137,408,170.4],7,24,.9,pipe,2)
 // Capacul negru rotund și mufele cromate
 boss36([[-414,366,20],[-412,428,30],[-352,462,30],[-262,468,30],[-204,444,24],[-194,380,24],[-206,336,20],[-330,332,20]],90,146,black,{r:10})
 boss36([[-402,352,12],[-400,392,30],[-372,434,30],[-330,455,30],[-284,459,30],[-242,446,30],[-218,410,30],[-212,366,20],[-220,337,8],[-300,335,60]],130,188,black,{r:18,dome:5})
 tube([[-384,356,188],[-383,388,188.6],[-362,419,189.4],[-326,436,190],[-285,440,190],[-252,429,189.6],[-235,402,189],[-231,364,188.4]],3.6,black,60);bolt(-219,444,146,6,1,2)
 rod([-208,475,70],[-208,475,112],15,chrome,16.5,24);rod([-208,475,112],[-208,475,117],16.5,chrome,13,24);bolt(-197,448,112,6,1,5)
 tube([[-236,520,70],[-214,500,88],[-206,470,70],[-190,430,96]],11,rubber,40)

 // Stânga: alternatorul, capacul din față, puntea și capacul lung al transmisiei
 boss36([[280,404,12],[254,434,10],[206,474,14],[170,489,12],[112,478,20],[46,440,20],[24,360,30],[60,300,20],[190,318,20],[252,366,14]],110,190,chrome,{s:-1,r:14,dome:5})
 for(const [x,y] of [[258,408],[206,458],[160,473],[236,372]])bolt(x,y,190,5.5,-1,4)
 for(const b of [[[277,376,6],[263,426,8],[238,416,7],[243,368,6]],[[247,436,8],[208,472,10],[178,455,8],[206,404,8]]])boss36(b,180,195,chrome,{s:-1,r:5})
 lathe36([[176,101],[190,100],[196,98],[200,94],[203,90],[206,88.5],[212,88],[217,86],[221,82],[222.5,77],[222.5,72],[222.5,72],[219,70]],112,346,chrome,-1,72)
 lathe36([[219,70.5],[221,69.5],[222,66],...Array.from({length:7},(_,i)=>[222+5*(1-(1-i/6)**2),66*(1-i/6)])],112,346,black,-1,64)
 for(let i=0;i<5;i++){const a=(92+72*i)*pi/180;bolt(112+55*cos(a),346+55*sin(a),224,5,-1,4)}
 ball([112,346,-226],9,14,7,chrome);rod([109,340,-232.4],[115,352,-232.4],1.6,dark)
 boss36([[76,430,14],[-2,447,16],[-92,450,12],[-108,392,20],[-100,322,20],[-62,280,20],[14,268,20],[60,300,20]],110,197,chrome,{s:-1,r:18,dome:4})
 boss36([[30,372,14],[-30,384,14],[-70,372,14],[-62,320,18],[-6,304,18],[36,320,14]],180,204,chrome,{s:-1,r:7})
 tube([[64,440,-184],[48,412,-194],[32,388,-199],[12,368,-201]],3,black,24);kit36.oval([-2,384,-198.5],10,5.5,1.5,chrome,2)
 const long=table36([[-424,322,2,2],[-420,324,44,34],[-404,330,78,62],[-372,335,101,80],[-320,339,113,90],[-250,341,117,94],[-160,341,116,92],[-112,340,108,84],[-98,340,98,74]])
 const barrel=(x,a,k=1)=>{const [y,h,w]=long(x);return [x,y+k*h*cos(a),-138-k*w*Math.max(-.2,sin(a))]}
 skin36(40,48,(i,j)=>barrel(-424+326*(1-cos(pi*i/80))/1,pi*(1.06*j/48-.03)),chrome)
 tube(Array.from({length:36},(_,i)=>{const t=i/35;return barrel(-249+14*t*t,.06+t*2.1,1.022)}),4.2,rubber,44)
 for(const x of [-172,-322]){const q=barrel(x,2.42,1.03);rod(q,[q[0],q[1]-4,q[2]-9],8.5,chrome,8,18);rod([q[0],q[1]-4,q[2]-9],[q[0],q[1]-4.2,q[2]-9.6],4,dark,4,6)}
 {const mark=label([0,0,0],118,52,c=>{c.fillStyle='#babcb9';c.fillRect(0,0,512,256);c.fillStyle='#151519';c.font='bold 54px Arial';c.fillText('SKR SUPERBIKES',12,72,490);c.fillRect(16,87,480,8);c.fillStyle='#f0cb2d';c.fillRect(110,146,265,54);c.fillStyle='black';c.font='bold 38px Arial';c.fillText('HYPERPRO',125,188)})
  const g=new T.PlaneGeometry(118,52,12,8),q=g.attributes.position
  for(let i=0;i<q.count;i++)q.setXYZ(i,...barrel(-331-q.getX(i),1.27-q.getY(i)/106,1.006));g.computeVertexNormals();mark.geometry=g;mark.position.set(0,0,0)}
 // Trei mufe cromate sub capacul lateral
 for(const [x,y,r] of [[-196,470,16],[-226,486,13],[-224,462,13]]){rod([x,y,-66],[x,y,-104],r,chrome,r*.95,24);rod([x,y,-104],[x,y,-106],r*.95,steel,r*.7,24)}
 tube([[-240,540,-60],[-206,510,-84],[-180,470,-70],[-168,420,-96]],10,rubber,40)
}

// Schimbătorul: pedala cu cauciuc în față, brațul până la articulație și tija cromată care trece pe sub capacul rotund
function shift36(){
 rod([297,430,-292],[297,430,-346],11.5,rubber,11.5,24);for(const z of [-288,-346])rod([297,430,z],[297,430,z-5],12,steel,12,24)
 pipe36([[297,428,-288,7.5],[284,418,-287,8],[240,380,-280,7.5],[202,347,-271,8],[188,335,-267,9]],steel,30,16)
 rod([188,335,-248],[188,335,-278],12,steel,12,24);rod([188,335,-278],[188,335,-284],6.5,chrome,6.5,6)
 tube([[186,338,-268],[120,332,-268],[40,325,-267],[-4,321,-265]],4.8,chrome,24);ball([-4,321,-265],4.8,4.8,4.8,chrome)
 rod([-4,321,-265],[-20,322,-236],4.8,chrome);rod([-20,322,-240],[-20,322,-186],8.5,steel,8.5,20)
}

// Admisia: gât vertical, cot cromat spre față și filtru K&N conic, îmbrăcat în husa neagră
function intake36(){
 const cloth=mat(0x343336,0,.84,.7)
 // [parte, gât x, cot y, cot z, gură x, rază la filtru, înălțimea capătului, lungimea husei]
 for(const [s,x0,y0,z0,x1,r1,rise,long] of [[1,180,599,212,216,49,8,152],[-1,49,588,-205,128,57,0,162]]){
  const neck=y=>[x0,y,z0-s*(s>0?44:40)*T.MathUtils.smoothstep(y,600,690)]
  rod(neck(660),neck(700),36.5,chrome,36.5,44);rod(neck(700),neck(714),40,rubber,40,36)
  const [px,,pz]=neck(662),top=boss36([[px-47,-pz-43,10],[px+47,-pz-43,10],[px+47,-pz+43,10],[px-47,-pz+43,10]],644,663,chrome,{r:4})
  top.applyMatrix4(new T.Matrix4().set(1,0,0,0, 0,0,1,0, 0,-1,0,0, 0,0,0,1))
  for(const a of S)for(const b of S)rod([px+a*37,660,pz+b*33],[px+a*37,668,pz+b*33],5,steel,5,6)
  if(s>0){
   pipe36([[...neck(655),39],[...neck(636),40],[x0+3,612,z0-8,r1*.88],[x0+12,y0+8,z0-1,r1*.97],[x0+(x1-x0)*.6,y0+1,z0,r1],[x1,y0,z0,r1+1]],chrome,40)
   ball([x0+4,612,z0-6],r1*.88,r1*.86,r1*.88,chrome)
  }else pipe36([[...neck(658),39],[...neck(642),41],[x0+2,620,z0+7,46],[x0+12,601,z0+2,51],[x0+33,590,z0,55],[x0+56,588,z0,57],[x1,y0,z0,r1+1]],chrome,48,40)
  ring([x1,y0,z0],r1+1,3.4,chrome).rotation.y=pi/2;rod([x1+2,y0,z0],[x1+13,y0,z0],r1+2.6,steel,r1+2.6,48)
  const end=s>0?41:37,p=(t,a,k=1)=>{const r=(r1+4.5+(end-r1-4.5)*t/long)*k*(1+.006*sin(9*a)*sin(pi*t/long));return [x1+9+t,y0+rise*t/long+r*cos(a),z0+r*sin(a)]}
  skin36(15,56,(i,j)=>{const a=2*pi*j/56;if(i<13)return p(long*i/12,a);const k=[.93,.7,0][i-13];return p(long+[4,6,6][i-13],a,k)},cloth,undefined,{loop:true})
  // Husele sunt la fel, iar cea din stânga este trasă rotită: sigla ei stă cu susul în jos, ca pe motocicletă
  const mark=kn36(s),g=new T.PlaneGeometry(140,64,20,14),q=g.attributes.position
  for(let i=0;i<q.count;i++){q.setXYZ(i,...p(80+q.getX(i),s*(pi/2-.12)-q.getY(i)/54,1.012))}
  g.computeVertexNormals();mark.geometry=g;mark.position.set(0,0,0);mark.rotation.set(0,0,0);mark.material.side=T.DoubleSide
 }
 // Brida oțelită dintre capacul cilindrului din spate și gâtul drept
 rod([32,676,128],[32,676,150],9,chrome,8,20);tube([[34,674,146],[62,656,164],[104,640,190]],4.5,black,24)
}
const kn36=s=>kit36.kn([0,0,0],s)

// Evacuarea 2 în 1, negru mat: coloana din spate ocolește capacul ambreiajului, cea din față vine pe dedesubt, toba intră sub cobul drept
function exhaust36(){
 const coat=mat(0x343435,.5,.47,1)
 pipe36([[-152,549,84,34],[-141,541,126,34],[-110,527,164,34],[-55,511,191,35],[10,490,206,36],[64,453,215,37],[94,398,222,38],[92,341,229,40],[58,296,233,43],[4,272,232,47],[-54,268,228,50],[-108,274,225,51.5],[-190,281,226,52]],coat,120,40)
 pipe36([[-184,280.5,226,53.5],[-252,287,229,54],[-380,302,247,55],[-480,312,261,56.5],[-556,320,270,58],[-580,322,273,60],[-640,327,281,69],[-720,332,291,73],[-860,340,305,73],[-1000,347,316,73],[-1058,350,320,73],[-1068,350.5,321,70],[-1070,350.5,321,65],[-1060,350,320,61],[-990,346,315,60]],coat,110,40)
 rod([-184,280.5,226],[-187,280.8,226.3],54.4,black,54.4,40);rod([-571,321.5,272],[-575,321.8,272.4],60.4,black,60.6,40)
 pipe36([[318,540,60,31],[316,520,104,31],[300,482,146,31],[268,434,172,31],[226,382,186,32],[186,326,196,34],[148,272,204,36],[92,236,210,38],[20,226,214,40],[-60,240,218,42],[-120,262,222,43]],coat,96,32)
 rod([-151,548,82],[-149,547,94],42,steel,42,24)
 // Manșonul de îmbinare de sub cot
 pipe36([[-34,504,195.8,37.6],[-14,498.4,200.4,37.8],[10,490,206,38],[40,473,211.6,38.6]],coat,16,36);rod([-36,504.6,195.3],[-33.4,503.8,196],38,black,38,40)
}

// Șaua: perna, spătarul mic și banda laterală cu textură de carbon, legate prin cusătură.
// Secțiuni pe jumătatea dreaptă, din față spre spate: marginea (din față marginea de jos, apoi cusătura), umărul, mijlocul și axul.
const saddle36=[
 [[-225,742,106],[-226,768,94],[-226,777,52],[-226,779,0]],
 [[-262,720,112],[-264,754,104],[-265,765,58],[-266,767,0]],
 [[-306,690,122],[-310,738,118],[-312,755,66],[-313,758,0]],
 [[-349,667,142],[-352,726,136],[-354,751,78],[-355,753,0]],
 [[-388,655,158],[-392,723,152],[-396,751,88],[-399,751,0]],
 [[-450,698,177],[-448,737,160],[-452,757,98],[-457,753,0]],
 [[-500,720,182],[-495,749,160],[-498,760,104],[-508,756,0]],
 [[-552,741,178],[-534,754,152],[-532,760,98],[-547,759,0]],
 [[-567,760,186],[-556,775,158],[-565,784,96],[-579,783,0]],
 [[-585,780,183],[-580,794,150],[-596,804,88],[-609,805,0]],
 [[-600,803,178],[-601,814,136],[-622,826,78],[-637,829,0]],
 [[-614,821,167],[-623,832,118],[-645,844,64],[-658,848,0]],
 [[-632,841,147],[-649,849,94],[-665,857,48],[-675,861,0]],
 [[-656,856,110],[-671,861,62],[-680,866,30],[-685,867,0]],
 [[-692,866,0],[-692,866,0],[-692,866,0],[-692,866,0]]
]
// Marginea de jos și din spate a benzii, câte un punct pentru fiecare secțiune de la a cincea încolo
const hem36=[[-388,652,158],[-462,617,188],[-525,621,201],[-580,660,203],[-612,702,195],[-640,739,182],[-662,768,168],[-686,795,146],[-702,820,122],[-713,840,84],[-721,854,0]]
function seat36(){
 const last=saddle36.length-1,cut=7,along=[0]
 for(let i=1;i<=last;i++)along.push(along[i-1]+[0,1,2,3].reduce((a,j)=>a+Math.hypot(...saddle36[i][j].map((v,c)=>v-saddle36[i-1][j][c])),0)/4)
 // Perna și spătarul se întâlnesc în pliul din spatele pilotului, de aceea au curbe separate
 const part=(a,b)=>Array.from({length:4},(_,j)=>spline36(saddle36.slice(a,b+1).map((r,i)=>[along[a+i],...r[j]])))
 const front=part(0,cut),back=part(cut,last),hem=spline36(hem36.map((p,i)=>[along[i+4],...p]))
 const row=(k,m=20,sink=0)=>{
  const half=(k<=along[cut]?front:back).map(f=>f(k)),[a,b,c,d]=half
  if(k>=along[last]-.01)return Array.from({length:2*m+1},()=>a)
  const l=line36([a,b,c,d,[c[0],c[1],-c[2]],[b[0],b[1],-b[2]],[a[0],a[1],-a[2]]])
  return Array.from({length:2*m+1},(_,j)=>{const p=l.at(j/m/2),e=Math.min(j,2*m-j)/m,f=sink*(.35+.65*T.MathUtils.smoothstep(e,0,.3));return [p[0]-.3*f,p[1]-.95*f,p[2]]})
 }
 const sheet=(ks)=>{const rows=ks.map(k=>row(k,20,9*Math.exp(-abs(k-along[cut])/6)));skin36(rows.length-1,40,(i,j)=>rows[i][j],seat)}
 sheet(Array.from({length:43},(_,i)=>along[cut]*(1-(1-i/42)**1.7)))
 sheet(Array.from({length:39},(_,i)=>along[cut]+(along[last]-along[cut])*(i/38)**1.6))
 // Banda: pornește din cusătură pe direcția pernei, se rotunjește și coboară pe caroserie
 const weave=texture(32,64,c=>{c.fillStyle='#2b2b2e';c.fillRect(0,0,32,64);for(let y=0;y<64;y+=8){c.fillStyle='#17171a';c.fillRect(0,y,32,3);c.fillStyle='#3a3a3e';c.fillRect(y%16?0:16,y+4,16,2)}})
 weave.wrapS=weave.wrapT=T.RepeatWrapping
 const carbon=mat(0xffffff,.1,.47,.62);carbon.map=weave
 const n=84,m=12,k0=along[4]
 for(const s of S){
  const uv=[],o=skin36(n,m+1,(i,j)=>{
   const k=k0+(along[last]-k0)*(1-(1-i/n)**1.25),f=k<=along[cut]?front:back,b=V(...f[0](k)),e=V(...hem(k)),t=V(...f[0](Math.min(along[last],k+3))).sub(V(...f[0](Math.max(k0,k-3))))
   const out=V(t.z,0,-t.x);out.lengthSq()>.01?out.normalize():out.set(-1,0,0);if(out.dot(V(-.3,0,1))<0)out.negate()
   if(i===n){out.set(-1,0,0);b.z=e.z=0}
   const h=b.distanceTo(e),g=T.MathUtils.smoothstep(h,0,60),p1=b.clone().addScaledVector(out,.22*h*g+3*g);p1.y+=2*g
   const p2=e.clone().addScaledVector(out,5*g);p2.y+=.4*h
   const w=j/m,q=1-w,p=j>m?e.clone().addScaledVector(out,-16*g).add(V(0,-5*g,0)):b.clone().multiplyScalar(q**3).addScaledVector(p1,3*q*q*w).addScaledVector(p2,3*q*w*w).addScaledVector(e,w**3)
   uv.push(k/38,w*h/19);return [p.x,p.y,s*p.z]
  },carbon)
  o.geometry.setAttribute('uv',new T.BufferAttribute(new Float32Array(uv),2))
  // Tivul și cele două rânduri de ață de o parte și de alta a cusăturii
  const seam=k=>(k<=along[cut]?front:back)[0](k),ks=Array.from({length:90},(_,i)=>k0+2+(along[last]-k0-2)*i/89)
  tube(ks.map(k=>{const [x,y,z]=seam(k);return [x,y+.4,s*(z+.3)]}),1.7,black,150)
 }
}

// Spătarul rabatabil: perna ovală, ridicată ca în filmare, și brațul în S prins de șa
function back36(){
 const a=2*pi/180,cz=[-613,987],at=(d,h,z)=>[cz[0]+d*cos(a)-h*sin(a),cz[1]+d*sin(a)+h*cos(a),z]
 const side=[[-50,0],[-50,.66],[-50,.66],[-59,.7],[-61,.86],[-57,.955],[-48,.995],[-30,1.005],[-15,1],[-15,1],[-13,.985],[-13,.985],[-9,.995],[-3,.985],[2,.95],[6,.87],[8.5,.7],[10,.4],[10.5,0]],k=72
 skin36(side.length-1,k,(i,j)=>{const q=2*pi*j/k,[d,r]=side[i];return at(d,89*r*pow(cos(q),.86),118.5*r*pow(sin(q),.86)*(1-.03*cos(q)))},seat,undefined,{loop:true})
 for(const d of [-18,-10])tube(Array.from({length:73},(_,j)=>{const q=2*pi*j/72;return at(d,89.6*pow(cos(q),.86),119.1*pow(sin(q),.86)*(1-.03*cos(q)))}),.75,pipe,110)
 // Placa din spate cu patru șuruburi și lamela de prindere de pe margine
 const plate=boss36([[-46,-52,10],[46,-52,10],[46,40,10],[-46,40,10]],0,5,steel,{r:1.5});plate.applyMatrix4(new T.Matrix4().makeBasis(V(0,0,1),V(-sin(a),cos(a),0),V(-cos(a),-sin(a),0)).setPosition(...at(-49,0,0)))
 for(const z of [-34,34])for(const h of [-40,28])rod(at(-53,h,z),at(-58,h,z),5,chrome,5,6)
 for(const s of S){rod(at(-34,-40,s*106),at(-34,-40,s*110.5),9,black,9,20);rod(at(-34,-40,s*110),at(-34,-40,s*111.5),4,dark,4,6)}
 // Banda de oțel: stă întinsă pe marginea șeii, urcă și se fixează în spatele pernei
 const arm=line36([[-640,858],[-672,870],[-696,876],[-706,884],[-700,898],[-686,913],[-676,932],[-671,958],[-670,1000]]),w=27,t=2.6,e=[[1,1],[1,-1],[1,-1],[-1,-1],[-1,-1],[-1,1],[-1,1],[1,1]]
 skin36(48,7,(i,j)=>{const [x,y]=arm.at(i/48),[x0,y0]=arm.at(Math.max(0,i/48-.01)),[x1,y1]=arm.at(Math.min(1,i/48+.01)),l=Math.hypot(x1-x0,y1-y0),[p,q]=e[j];return [x-q*t*(y1-y0)/l,y+q*t*(x1-x0)/l,p*w]},steel)
}

// Panou întins pe stații: fiecare stație are aceleași puncte, de la marginea de sus la cea de jos, iar marginile se întorc spre interior cu `tuck` mm
function panel36(rows,n,m,material,s,tuck=20){
 const mark=[0],mid=rows[0].length>>1;for(let i=1;i<rows.length;i++)mark.push(mark[i-1]+Math.max(1,Math.hypot(...rows[i][mid].map((v,c)=>v-rows[i-1][mid][c]))))
 const at=rows[0].map((_,j)=>spline36(rows.map((r,i)=>[mark[i],...r[j]])))
 return skin36(n,m,(i,j)=>{
  const p=at.map(f=>f(mark.at(-1)*i/n)),a=p[0],b=p.at(-1),l=line36([[a[0],a[1]+2,a[2]-tuck],...p,[b[0],b[1]-2,b[2]-tuck]]),q=l.at(j/m)
  return [q[0],q[1],s*q[2]]
 },material)
}

// Capacele vopsite de sub șa: flancul din fața cobului, capacul cadrului, capacele laterale lucioase și carcasa neagră de sub ele
function covers36(){
 // Capacul cadrului, din față spre spate: marginea de sub șa, muchia care prinde lumina, fața, marginea de jos
 const frame=[
  [[-126,712,124],[-125,703,138],[-128,684,145],[-134,665,142]],
  [[-170,714,118],[-168,704,132],[-170,680,137],[-173,657,131]],
  [[-226,711,102],[-223,701,117],[-222,671,115],[-222,645,105]],
  [[-292,695,98],[-294,684,113],[-288,655,107],[-282,629,96]],
  [[-350,669,122],[-354,658,137],[-347,630,130],[-340,606,118]],
  [[-402,645,144],[-406,634,160],[-394,608,161],[-384,585,152]],
  [[-452,627,166],[-458,615,184],[-442,588,186],[-428,564,177]],
  [[-508,619,182],[-516,606,200],[-496,572,207],[-478,543,200]],
  [[-556,635,188],[-566,620,205],[-548,568,213],[-530,523,207]],
  [[-590,652,194],[-602,637,207],[-590,582,214],[-578,532,209]],
  [[-636,652,199],[-642,642,206],[-638,602,210],[-634,566,207]],
  [[-682,651,200],[-682,648,203],[-682,644,204],[-682,640,202]]
 ]
 for(const s of S)panel36(frame,60,18,trim31,s,24)
 // Flancul dintre șa și cob continuă forma capacului din spatele șeii
 const wall=y=>y<735?203:203-52*((y-735)/67)**1.25,top=table36([[-742,802],[-712,802],[-690,797],[-656,757],[-641,737],[-624,717],[-610,698],[-597,678],[-586,662]])
 for(const s of S){
  skin36(26,14,(i,j)=>{const x=-742+156*i/26,y=656+(top(x)[0]-656)*j/14;return [x,y,s*(wall(y)-(j===14?6:0))]},trim31)
  tube([[-742,747,s*202],[-700,737,s*203.4],[-654,717,s*203.4],[-606,699,s*203]],1.7,dark,40)
  tube([[-742,655,s*200],[-676,653,s*201],[-625,653,s*200],[-586,655,s*197]],2.6,dark,40)
  rod([-598,655,s*194],[-598,655,s*203],5.5,steel,4.5,16)
 }
 surface(10,16,(u,v)=>{const z=(2*v-1)*152;return [-742+70*u,802+9*(1-(z/152)**2),z]},trim31)
 // Încuietoarea cromată și șuruburile mici de pe stânga, clema mică de pe dreapta
 lathe36([[190,13],[205,13],[208,11],[208,11],[207,8],[209,6],[210,0]],-476,571,chrome,-1,28)
 for(const [x,y] of [[-518,566],[-518,552],[-551,567],[-550,551],[-534,558]])rod([x,y,-200],[x,y,-213],4.4,steel,3.8,12)
 rod([-401,597,150],[-401,597,164],5,steel,4,12)
 // Capacele laterale lucioase: buza de sus prinde cerul, burta iese în afară spre spate și jos
 const side=[
  [[-150,650,120],[-150,648,122],[-150,646,122],[-151,643,120]],
  [[-174,648,117],[-174,640,130],[-176,618,137],[-178,597,126]],
  [[-202,638,106],[-201,628,126],[-204,594,137],[-206,566,122]],
  [[-240,627,101],[-238,615,132],[-242,560,152],[-244,518,134]],
  [[-280,612,108],[-277,600,145],[-280,542,176],[-282,496,160]],
  [[-320,597,124],[-317,586,163],[-320,538,203],[-322,499,192]],
  [[-360,580,148],[-357,570,185],[-360,534,222],[-362,502,212]],
  [[-400,561,170],[-398,552,203],[-402,527,228],[-404,503,219]],
  [[-440,541,187],[-439,533,212],[-442,518,226],[-444,502,216]],
  [[-474,522,194],[-474,516,210],[-476,508,216],[-477,498,207]],
  [[-494,511,196],[-495,509,200],[-496,507,201],[-496,504,199]]
 ]
 for(const s of S){
  panel36(side,48,18,jade32,s,20)
  // Carcasa neagră de lângă punte și capacul triunghiular
  boss36([[-526,508,8],[-470,506,8],[-452,440,20],[-424,360,16],[-418,246,14],[-520,246,14],[-539,330,20],[-532,420,20]],110,188,black,{s,r:9,dome:2})
  boss36([[-470,478,8],[-398,476,8],[-428,408,8],[-446,404,8]],110,163,black,{s,r:6});rod([-432,430,s*158],[-432,430,s*168],8,steel,7,20)
  tube([[-518,498,s*189],[-526,420,s*190],[-528,330,s*190],[-508,256,s*189]],3.4,black,30);tube([[-480,498,s*189],[-462,440,s*190],[-436,360,s*190],[-430,256,s*189]],3.4,black,30)
 }
}

// Placa de inox lustruit dintre cob și cadru, cu scărița pasagerului
function plates36(){
 const inox=mat(0xc4c5c4,1,.2,1.1)
 for(const s of S){
  const a=V(-573,539,217),b=V(-638,639,290),c=V(-684,408,254),d=V(-577,385,175),u=b.clone().sub(a).normalize(),n=u.clone().cross(c.clone().sub(a)).normalize();if(n.z<0)n.negate()
  const w=n.clone().cross(u),flat=p=>{const q=p.clone().sub(a);return [q.dot(u),q.dot(w),5]}
  const start=scene.children.length,m=new T.Matrix4().makeBasis(u,w,n).setPosition(a)
  boss36([a,b,V(-648,639,296),c,d].map(flat),-2,2,inox,{r:1.2}).applyMatrix4(m)
  for(const o of scene.children.slice(start)){if(s<0)o.applyMatrix4(new T.Matrix4().makeScale(1,1,-1))}
  // Balamaua și scărița dreptunghiulară, rabatabilă
  const h=V(-562,463,s*209),e=V(-650,445,s*297),r=e.clone().sub(h).normalize(),up=V(0,1,0).addScaledVector(r,-r.y).normalize(),side=r.clone().cross(up),place=(o,t)=>{o.applyMatrix4(new T.Matrix4().makeBasis(r,up,side).setPosition(h.clone().addScaledVector(r,t)));return o}
  place(box([0,0,0],30,30,30,black),2);place(box([0,0,0],20,22,36,chrome),14)
  const peg=boss36([[-46,-12,8],[46,-12,8],[46,12,8],[-46,12,8]],-7,7,chrome,{r:4});place(peg,72);place(boss36([[-46,-12,8],[46,-12,8],[46,12,8],[-46,12,8]],-7,7,chrome,{s:-1,r:4}),72)
  place(box([0,0,0],14,27,19,rubber),30);for(const z of [-5,5])place(rod([0,0,z],[3,0,z],2.4,steel,2.4,10),117)
  rod(h.toArray(),h.clone().addScaledVector(up,17).toArray(),6,steel,6,16)
 }
}

// Radiatorul: miezul, lamelele arcuite, panoul vopsit de pe fiecare parte, capacul tubului de cadru și bărbia ascuțită
function shroud36(){
 const slope=.33,line=y=>404+slope*(y-220),front=table36([[300,414],[343,424],[385,435],[440,446],[515,464],[588,481],[640,488]])
 // Miezul stă în spatele lamelelor
 const core=box([line(480)-66,480,0],46,368,268,dark);core.rotation.z=-Math.atan(slope)
 for(let j=-30;j<=30;j++)rod([line(312)-41,312,j*4.4],[line(640)-41,640,j*4.4],1.1,pipe,1.1,6)
 for(let i=0;i<11;i++){
  // Lamela este mai avansată la mijloc și se retrage spre panourile vopsite
  const y=333+30.3*i,lead=z=>{const mid=line(y)-Math.max(0,y-330)*.08;return mid-(mid-front(y)[0]+3)*abs(z/149)**3}
  const edge=[[0,-1.6],[1,0],[0,1.6],[-27,12],[-28,9.4]]
  skin36(edge.length,26,(k,j)=>{const z=-149+298*j/26,[a,b]=edge[k%edge.length];return [lead(z)+a,y+b,z]},black)
  tube(Array.from({length:19},(_,j)=>{const z=-147+294*j/18;return [lead(z)+1.4,y,z]}),1.5,pipe,40)
 }
 for(const s of S){
  // Panoul vopsit: buză îngustă spre lamele, față lată, marginea din spate ascunsă sub capacul tubului
  const [q0,...q]=[[326,350,424,426],[345,358,426,430],[385,368,433,440],[440,380,443,449],[500,394,452,461],[560,406,458,474],[610,417,464,488],[652,427,468,491]]
  const row=([y,r,c,f],k=0)=>[[f,y,152-k],[f-3,y,160-k],[c,y,169-k],[(c+r)/2,y,171-k],[r+7,y,168-k],[r,y,160-k]]
  panel36([row(q0,20),row(q0),...q.map(p=>row(p)),row(q.at(-1),20)],44,16,trim31,s,22)
  // Capacul negru al tubului de cadru, între panou și motor
  boss36([[330,316,10],[358,318,10],[392,470,60],[418,590,40],[438,652,14],[362,646,16],[354,590,40],[330,440,60],[312,340,20]],96,154,black,{s,r:10,dome:2})
  tube([[352,330,s*155.5],[372,440,s*157],[396,560,s*157],[412,636,s*156]],1.6,dark,40)
 }
 // Bărbia: marginea de sus dreaptă sub lamele, buza în V cu vârful la mijloc, pereții laterali până la panouri
 const top=w=>[427,301,137*w],lip=w=>{const a=abs(w);return [495-66*a**1.5,166+65*a**1.7,(108+8*a)*w]},hold=w=>[430-4*abs(w),186+62*abs(w)**1.7,124*w]
 skin36(20,64,(i,j)=>{const w=j/32-1,t=Math.max(0,i-2)/18,q=1-t,a=top(w),b=hold(w),c=lip(w);return i<2?[[360,312,143*w],[424,304,140*w]][i]:a.map((v,k)=>q*q*v+2*q*t*b[k]+t*t*c[k])},trim31)
 tube(Array.from({length:25},(_,j)=>top(j/12-1)),3,trim31,48);tube(Array.from({length:65},(_,j)=>lip(j/32-1)),3.2,trim31,120)
 for(const s of S){
  const rim=line36([[427,341,162],[427,322,157],[427,301,140],[428,266,124],[429,231,116],[437,219,103],[452,200,82],[474,178,46],[495,166,0]])
  const back=line36([[352,320,164],[342,296,166],[328,262,166],[308,214,163],[297,180,156],[306,160,128],[328,148,88],[350,142,44],[360,140,0]])
  skin36(56,18,(i,j)=>{
   const a=rim.at(i/56),b=back.at(i/56),t=j/18,k=4*t*(1-t)
   return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-6*k*(i/56),s*(a[2]+(b[2]-a[2])*t+11*k*(1-(i/56)**2))]
  },trim31)
 }
}

// Panourile dintre rezervor și furcă: masca de sus și fusta care se deschide spre carcasa radiatorului
function neck36(){
 for(const s of S){
  // Masca de sus: pornește de sub rezervor, se întoarce rotunjit în față, iar sus se închide ca un umăr
  const rim=line36([[472,751],[509,761],[539,790],[551,836],[541,884],[512,922],[452,956]]),n=30,m=26
  skin36(n,m,(i,j)=>{
   const t=i/n,[fx,fy]=rim.at(t),ry=850+118*t,k=Math.min(1,j/20),x=300+(fx-300)*k,y=ry+(fy-ry)*k,z=127-(x-400)*.17-Math.max(0,y-868)**2*.0072-Math.max(0,800-y)*.12
   const f=Math.max(0,j-20)/6*pi/2;return [x-10*(1-cos(f))-(j===m?14:0),y-(y-840)*.05*(1-cos(f)),s*(z-26*sin(f)-(j===m?16:0))]
  },trim31)
  // Îmbinarea dintre cele două panouri este o treaptă de 3 mm
  const seam=table36([[262,862],[300,848],[351,824],[395,799],[433,769],[470,748],[500,742]]),flare=table36([[262,722,104],[284,712,112],[322,684,134],[355,660,152],[400,645,168],[455,648,168],[500,664,160]])
  skin36(36,20,(i,j)=>{
   const x=262+238*i/36,y=seam(x)[0],[b,z]=flare(x),mid=Math.min(y-8,738),t=j/20,p=t<.5?[y-(y-mid)*t*2,116-(x-300)*.105-9*sin(t*2*pi/2)]:null
   if(p)return [x,p[0],s*p[1]]
   const f=(t-.5)*2,a=107-(x-300)*.105;return [x,mid+(b-mid)*f,s*(a+(z-a)*(.25*f+.75*f*f))]
  },trim31)
  rod([420,750,s*88],[420,750,s*99],8.5,black,8.5,24);rod([420,750,s*99],[420,750,s*101],6.4,steel,5.4,20);rod([420,750,s*101],[420,750,s*101.4],2.8,dark,2.8,6)
 }
 // Interiorul dintre panouri, mat, ca să nu se vadă prin motocicletă
 box([170,700,0],470,90,150,dark);box([330,830,0],300,190,150,dark)
}

// Barele de protecție: țeavă neagră cu un colț tăiat la unghi și capătul de sus rotunjit
function guard36(){
 const at=(y,z)=>[385+.25*(y-450),y,z],r=15
 for(const s of S){
  const bend=(list,n)=>{const l=line36(list.map(([y,z])=>at(y,s*z)));return Array.from({length:n+1},(_,i)=>l.at(i/n))}
  miter36([...bend([[690,220],[660,213],[622,206],[585,207],[558,213],[526,226],[503,240],[482,266],[465,297]],22),at(456,s*442),at(390,s*442),...bend([[330,428],[306,417],[284,394],[263,365],[252,328],[244,285],[236,242],[224,200],[212,150]],22)],r,black,22)
  ball(at(690,s*220),r,r,r,black)
 }
}

// Panourile de iarnă din fața barelor și apărătoarea, scoase la nevoie. Întoarce piesele, ca butonul să le ascundă.
function winter36(){
 const from=scene.children.length,sheet=mat(0x2a2a2c,.05,.66,.7)
 for(const s of S){
  const shape=new T.Shape(round36([[165,215,8],[300,232,14],[415,300,20],[432,440,12],[425,470,6],[300,478,10],[240,500,14],[205,560,30],[160,690,6],[150,500,30]],4,true).map(([z,y])=>new T.Vector2(-s*z,(y-450)*Math.hypot(1,.25))))
  const o=cut(shape,3,1,sheet,[385+19,450,0]);o.rotation.order='ZYX';o.rotation.y=pi/2;o.rotation.z=-Math.atan(.25)
  for(const [z,y] of [[206,470],[214,600],[300,440],[414,330],[300,262]])rod([385+.25*(y-450)+20,y,s*z],[385+.25*(y-450)+25,y-1.2,s*z],5.5,steel,4.6,14)
 }
 return scene.children.slice(from)
}

// Cricul: suport cu inel sub cadru, picior subțire cromat și talpa pe asfalt
function stand36(){
 ring([8,237,-196],13,5,chrome);rod([8,248,-150],[8,248,-222],10,chrome,10,20);rod([8,248,-222],[8,248,-227],13,steel,13,6)
 boss36([[-14,262,10],[26,262,10],[30,228,10],[14,206,10],[-6,206,10],[-20,228,10]],186,196,black,{s:-1,r:3})
 pipe36([[8,250,-212,11],[10,232,-230,11.5],[16,190,-276,11],[25,130,-348,10.5],[36,62,-434,10],[43,26,-481,10],[47,14,-497,9]],chrome,48,20)
 tube([[4,240,-222],[-10,235,-232],[-22,229,-243]],6,chrome,16);ball([-22,229,-243],7,7,7,chrome)
 shell36([[20,10,-484,0,0],[32,9,-494,5,17],[54,8,-504,6,21],[76,9,-510,5,16],[88,11,-513,0,0]],chrome)
 // Arcurile de rapel
 for(const d of [0,9])tube(Array.from({length:121},(_,j)=>{const t=j/120,a=pi*j/4;return [-62+56*t+4*cos(a),214-26*t+4*sin(a),-206-60*t-d]}),1.3,steel,240)
 rod([-64,216,-150],[-64,216,-216],6,steel,6,16)
}
const shell36=(rows,m)=>kit36.shell(rows,m,0,.7)

// Pedala de frână: brațul lustruit și rola striată
function brake36(){
 pipe36([[196,300,232,8],[206,322,246,8],[226,366,252,8],[240,396,254,8.5]],steel,24,16)
 rod([242,402,246],[242,402,350],13,steel,13,32);for(let i=0;i<9;i++)rod([242,402,262+i*9.4],[242,402,267+i*9.4],14.6,rubber,14.6,28)
 rod([242,402,350],[242,402,354],13,chrome,10,28);rod([196,300,214],[196,300,244],13,black,13,24);rod([196,300,244],[196,300,249],8,steel,8,6)
}
