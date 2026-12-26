const dict24={"Motocicletă":"Motorcycle","Motocicleta reală":"Real bike","Proiect":"Project","Standard":"Standard","Long range":"Long range","Se construiește…":"Building the bike…","Finisaj":"Paint","Negru cu fulgi aurii":"Black, gold flake","Negru lucios":"Gloss black","SUZUKI &nbsp; / &nbsp; BAGGER SE": "SUZUKI &nbsp; / &nbsp; BAGGER SE", "Intruder M1800R": "Intruder M1800R", "Decor": "Scene", "Garaj seara": "Garage at dusk", "Studio alb": "White studio", "Route 66": "Route 66", "Trage pentru rotire · Folosește rotița pentru zoom": "Drag to rotate · Scroll to zoom", "Vederi": "Views", "Detalii": "Details", "Rotire 360°": "360° spin", "Echipare": "Setup", "Lumini": "Lights", "Față": "Front", "Spate": "Rear", "Stânga": "Left", "Dreapta": "Right", "De sus": "Top", "De la ghidon": "Rider view", "Nicio piesă găsită": "No matching parts", "Ghidon și bord": "Handlebars and dash", "Interior batwing": "Inner fairing", "Instrumente": "Instruments", "Quad Lock": "Quad Lock", "Ursuleț": "Teddy bear", "Boxă față": "Front speaker", "Partea din față": "Front end", "Batwing": "Batwing", "Far": "Headlight", "Roată față": "Front wheel", "Aripă față": "Front fender", "Radiator și chin scoop": "Radiator and chin scoop", "Motor și comenzi": "Engine and controls", "Motor stânga": "Engine left", "Motor dreapta": "Engine right", "Filtru stânga": "Left air filter", "Filtru dreapta": "Right air filter", "Platformă și schimbător": "Floorboard and shifter", "Platformă și frână": "Floorboard and brake", "Cric": "Kickstand", "Rezervor și șa": "Tank and seat", "Rezervor": "Fuel tank", "Profil rezervor": "Tank profile", "Șa": "Seat", "Spătar": "Backrest", "Spate și evacuare": "Rear and exhaust", "Coburi": "Saddlebags", "Plăcuță": "License plate", "Evacuare": "Exhaust", "Tobă sub cob": "Muffler under saddlebag", "Ieșire evacuare": "Exhaust outlet", "18″ Standard": "18″ Standard", "18″ Fat Tire": "18″ Fat Tire", "21″": "21″", "Parbriz": "Windshield", "Scurt": "Short", "Mediu": "Medium", "Înalt": "Tall", "Deflectoare": "Wind deflectors", "Lumină de zi": "Daylight", "Lumini LED": "LED lights", "Bord aprins": "Dashboard lights", "Rotire": "Rotate", "Trage cu degetul sau cu mouse-ul. Folosește săgețile de pe tastatură pentru reglaje fine.": "Drag with your finger or mouse. Use the arrow keys for fine adjustments.", "Zoom și deplasare": "Zoom and pan", "Apropie sau depărtează două degete ori folosește rotița. Mută imaginea cu două degete sau trage cu Shift apăsat.": "Pinch or scroll to zoom. Drag with two fingers or hold Shift while dragging to pan.", "Revenire": "Reset view", "Apasă de două ori pe motocicletă sau folosește săgeata circulară. Echiparea rămâne neschimbată.": "Double-tap the motorcycle or use the circular arrow. Your setup stays the same.", "Comenzi rapide": "Keyboard shortcuts", "Folosește + și − pentru zoom, 0 pentru revenire și Esc pentru a închide panoul.": "Use + and − to zoom, 0 to reset the view and Esc to close the panel.", "Mărește": "Zoom in", "Micșorează": "Zoom out", "Motocicletă 3D": "3D motorcycle", "Caută o piesă…": "Search parts…", "Caută o piesă": "Search parts", "Control cameră": "Camera controls", "Închide": "Close", "Revino la vederea inițială": "Reset view", "Cum folosesc modelul?": "How to use the viewer", "Comenzi principale": "Main controls", "Pauză": "Pause", "Trage pentru rotire · Două degete pentru zoom": "Drag to rotate · Pinch to zoom", "Limbă": "Language"}
function tr24(v){return document.documentElement.lang==="en"?(dict24[v]||v):v}
const small27=matchMedia('(max-width: 950px), (pointer:coarse)').matches
let prevMove27=false,scale27=1,total27=0,samples27=0,viewH27=1
let shadowMap21;const T=THREE,V=(...a)=>new T.Vector3(...a),pi=Math.PI,{sin,cos,abs}=Math,S=[-1,1],scene=new T.Scene,cam=new T.PerspectiveCamera(26,1,40,80000),canvas=document.querySelector('canvas')
function fallback(){
const pixels=new Map(),ctx=canvas.getContext('2d'),cache=new Map,buf=document.createElement('canvas'),out=buf.getContext('2d')
let w,h,img,zbuf
function highlight27(v){return v<=179?v:179+76*(v-179)/(v-103)}

function reduce22(o,src){
 if(o.material===white29||src.tex||src.idx.length<1200)return src
 const {p,n,idx}=src,grid=new Map(),remap=new Uint32Array(p.length/3),verts=[],norms=[],counts=[],faces=[]
 let cell=o.material===paint||o.material===gold35?8:o.material===chrome?8:11
 for(let i=0;i<p.length;i+=3){
  let key=(Math.floor(p[i]/cell)*2048+Math.floor(p[i+1]/cell))*2048+Math.floor(p[i+2]/cell)
  let k=grid.get(key)
  if(k===undefined){k=counts.length;counts.push(0);grid.set(key,k);verts.push(0,0,0);norms.push(0,0,0)}
  counts[k]++;remap[i/3]=k
  for(let j=0;j<3;j++){verts[k*3+j]+=p[i+j];norms[k*3+j]+=n[i+j]}
 }
 for(let k=0;k<counts.length;k++){
  let d=Math.hypot(norms[k*3],norms[k*3+1],norms[k*3+2])||1
  for(let j=0;j<3;j++){verts[k*3+j]/=counts[k];norms[k*3+j]/=d}
 }
 for(let j=0;j<idx.length;j+=3){
  let a=remap[idx[j]],b=remap[idx[j+1]],c=remap[idx[j+2]]
  if(a!==b&&b!==c&&c!==a)faces.push(a,b,c)
 }
 return {p:new Float32Array(verts),n:new Float32Array(norms),idx:new Uint32Array(faces),ns:new Float32Array(verts.length),proj:new Float32Array(verts.length)}
}

function prepare(o){
let g=o.geometry.clone().applyMatrix4(o.matrixWorld),p=g.attributes.position.array,n=g.attributes.normal.array,idx=g.index?.array||Uint32Array.from({length:p.length/3},(_,i)=>i),proj=new Float32Array(p.length),ns=new Float32Array(p.length)
let uv=g.attributes.uv?.array,tex=o.material.map?.image
if(tex){if(!pixels.has(tex)){
 const w=tex.width,h=tex.height
 pixels.set(tex,{w,h,bytes:tex.getContext('2d').getImageData(0,0,w,h).data})
}tex=pixels.get(tex)}
let a={p,n,idx,proj,ns,uv,tex};cache.set(o,a);return a}
return {invalidate(){cache.clear()},setSize(x,y){canvas.width=x;canvas.height=y;canvas.style.width='100%';canvas.style.height='100%'},setPixelRatio(){},render(sc,c){
sc.updateMatrixWorld();c.updateMatrixWorld()
let M=c.matrixWorldInverse.elements,factor=Math.min(1.55,(moving22?810:2000)/Math.max(canvas.width,canvas.height))
let W=Math.round(canvas.width*factor),H=Math.round(canvas.height*factor)
if(W!==w||H!==h){buf.width=w=W;buf.height=h=H;img=out.createImageData(w,h);zbuf=new Float32Array(w*h)}
let pixels=img.data;pixels.fill(0);zbuf.fill(1e8)
const n27=key.position.clone().normalize(),lx27=n27.x*M[0]+n27.y*M[4]+n27.z*M[8],ly27=n27.x*M[1]+n27.y*M[5]+n27.z*M[9],lz27=n27.x*M[2]+n27.y*M[6]+n27.z*M[10]
let f=h*c.projectionMatrix.elements[5]/2
for(let pass=0;pass<2;pass++)for(let o of sc.children){
if(!o.isMesh||!o.visible||o.material.map===shadow||Number(o.material===glass)!==pass)continue
let src=cache.get(o)||prepare(o),m=o.material
let {p,n,idx,proj,ns,tex,uv}=moving22?(src.lod||=reduce22(o,src)):src
let metal=m.metalness||0,spec=m===paint||m===gold35?.32:m===chrome?1:m===steel?.66:m===glass?.23:m.roughness<.36?.16:.044
let cr=Math.sqrt(m.color.r)*255,cg=Math.sqrt(m.color.g)*255,cb=Math.sqrt(m.color.b)*255
for(let i=0;i<p.length;i+=3){
let x=p[i],y=p[i+1],z=p[i+2],d=-(M[2]*x+M[6]*y+M[10]*z+M[14])
proj[i]=(M[0]*x+M[4]*y+M[8]*z+M[12])*f/d+w/2;proj[i+1]=h/2-(M[1]*x+M[5]*y+M[9]*z+M[13])*f/d;proj[i+2]=d
x=n[i];y=n[i+1];z=n[i+2]
ns[i]=M[0]*x+M[4]*y+M[8]*z;ns[i+1]=M[1]*x+M[5]*y+M[9]*z;ns[i+2]=M[2]*x+M[6]*y+M[10]*z}
for(let j=0;j<idx.length;j+=3){
let a=idx[j]*3,b=idx[j+1]*3,d=idx[j+2]*3,az=proj[a+2],bz=proj[b+2],dz=proj[d+2]
if(az<1||bz<1||dz<1)continue
let x=proj[a],y=proj[a+1],x1=proj[b],y1=proj[b+1],x2=proj[d],y2=proj[d+1]
let top=Math.max(0,Math.ceil(Math.min(y,y1,y2))),bot=Math.min(h-1,Math.floor(Math.max(y,y1,y2)))
if(top>bot)continue
let left=Math.max(0,Math.ceil(Math.min(x,x1,x2))),right=Math.min(w-1,Math.floor(Math.max(x,x1,x2)))
if(left>right)continue
let A=x1-x,B=y1-y,C=x2-x,D=y2-y,det=A*D-B*C
if(!det)continue
for(let Y=top;Y<=bot;Y++)for(let X=left;X<=right;X++){
let u=((X-x)*D-(Y-y)*C)/det,v=((Y-y)*A-(X-x)*B)/det,q=1-u-v
if(u<0||v<0||q<0)continue
let Z=1/(q/az+u/bz+v/dz),I=Y*w+X
if(Z>=zbuf[I])continue;u*=Z/bz;v*=Z/dz;q*=Z/az
let k=I*4,R,G,L,alpha=1
if(tex){
let U=2*a/3,E=2*b/3,F=2*d/3
const tw=tex.w,th=tex.h,bytes=tex.bytes
const x0=(tw-1)*(uv[U]*q+uv[E]*u+uv[F]*v),y0=(th-1)*(1-uv[U+1]*q-uv[E+1]*u-uv[F+1]*v)
const ix=Math.max(0,Math.min(tw-1,x0|0)),iy=Math.max(0,Math.min(th-1,y0|0)),t=4*(iy*tw+ix)
if(bytes[t+3]<100)continue
R=bytes[t];G=bytes[t+1];L=bytes[t+2]
if(m.userData.ink){
 const x1=ix===tw-1?t:t+4,dy=iy===th-1?0:tw*4,fx=x0-ix,fy=y0-iy
 const aa=(1-fx)*(1-fy),bb=fx*(1-fy),cc=fy*(1-fx),dd=fx*fy
 const ax=ns[a]*q+ns[b]*u+ns[d]*v,ay=ns[a+1]*q+ns[b+1]*u+ns[d+1]*v,az=ns[a+2]*q+ns[b+2]*u+ns[d+2]*v
 const sign=az<0?-1:1,ny=ay*sign,nz=abs(az)
 const sun=Math.max(0,(ax*lx27+ay*ly27+az*lz27)*sign)
 const lit=.69+.18*ny+.19*nz+(sunny?.25:.12)*sun
 const gleam=32*(1-nz)**3+46*Math.max(0,1-abs(2*ny*nz-.76)/.09)**2
 R=(aa*R+bb*bytes[x1]+cc*bytes[t+dy]+dd*bytes[x1+dy])*lit+gleam
 G=(aa*G+bb*bytes[x1+1]+cc*bytes[t+dy+1]+dd*bytes[x1+dy+1])*lit+gleam
 L=(aa*L+bb*bytes[x1+2]+cc*bytes[t+dy+2]+dd*bytes[x1+dy+2])*lit+gleam
 if(m.userData.candy){
  const pearl=38*(1-nz)**2+24*Math.max(0,1-abs(ny*nz-.24)/.066)**3
  if(m.userData.ruby&&R>G*2){R+=pearl*1.35;G+=pearl*.68;L+=pearl*.87}else{R+=pearl*.79;G+=pearl*.56;L+=pearl}
 }
}
}else if(m.isMeshBasicMaterial){R=cr;G=cg;L=cb}
else{
let nx=ns[a]*q+ns[b]*u+ns[d]*v,ny=ns[a+1]*q+ns[b+1]*u+ns[d+1]*v,nz=ns[a+2]*q+ns[b+2]*u+ns[d+2]*v
let len=(nz<0?-1:1)/Math.sqrt(nx*nx+ny*ny+nz*nz+.000001);nx*=len;ny*=len;nz*=len
let rx=2*nx*nz,ry=2*ny*nz,rz=2*nz*nz-1
let br=.53+.48*ny+.24*nz+(sunny?.3:0),edge=(1-nz)**4
let sky=ry>.02?25+78*ry:ry<-.13?62+35*ry:8
let shine=sky+Math.max(0,1-Math.abs(ry-.74+.13*rx)/.104)*390+Math.max(0,1-Math.abs(rx+.81)/.051)*190+Math.max(0,1-Math.abs(ry+.21)/.034)*85
let refl=spec*shine*(.68+.26*rz)+edge*spec*125
br*=1-metal*.64;R=cr*br+refl;G=cg*br+refl*1.025;L=cb*br+refl*1.07
if(place19){
 let s=places21[place19],X=M[0]*rx+M[1]*ry+M[2]*rz,Y=M[4]*rx+M[5]*ry+M[6]*rz,Z=M[8]*rx+M[9]*ry+M[10]*rz
 if(s.p&&spec>.09){
 let u=(s.offset+Math.atan2(X,-Z)/(2*pi)+1)%1;let v=Math.max(0,Math.min(.999,s.horizon-Math.asin(Math.min(1,Math.max(-1,Y)))/pi))
 let x=u*s.w,y=v*(s.h-1),ix=x|0,iy=y|0,h=x-ix,f=y-iy
 const i=4*(ix+iy*s.w),j=ix===s.w-1?i-ix*4:i+4,l=i+s.w*4,q=j+s.w*4
 const amt=spec*(m===paint?.64:.81),a=(1-h)*(1-f)*amt,b=h*(1-f)*amt,c=(1-h)*f*amt,d=h*f*amt,P=s.p
 R=R*.76+a*P[i]+b*P[j]+c*P[l]+d*P[q]
 G=G*.76+a*P[i+1]+b*P[j+1]+c*P[l+1]+d*P[q+1]
 L=L*.76+a*P[i+2]+b*P[j+2]+c*P[l+2]+d*P[q+2]
 }
 if(place19===1){
 let power=sunny?Math.max(0,lx27*nx+ly27*ny+lz27*nz):0,glint=sunny?Math.pow(Math.max(0,lx27*rx+ly27*ry+lz27*rz),72)*spec*1450:0
 R=R*((sunny?1.19:1.02)+.9*power)+glint;G=G*((sunny?1.09:1)+.6*power)+glint*.79;L=L*(1.01+.06*power)+glint*.35
 }else if(place19===2){let side=M[0]*nx+M[1]*ny+M[2]*nz,rim=(1-nz)**2*spec*162,hi=Math.max(0,1-abs(Y-.69)/.084)*spec*145
 R=R*(1.09+.26*side)+rim*.68+hi;G=G*1.12+rim*.88+hi;L=L*(1.28-.37*side)+rim+hi}}
if(spec>.09){R=highlight27(R);G=highlight27(G);L=highlight27(L)}
if(pass)alpha=.31}
zbuf[I]=Z
pixels[k]=R*alpha+pixels[k]*(1-alpha);pixels[k+1]=G*alpha+pixels[k+1]*(1-alpha);pixels[k+2]=L*alpha+pixels[k+2]*(1-alpha);pixels[k+3]=255*alpha+pixels[k+3]*(1-alpha)
}}}
out.putImageData(img,0,0);ctx.clearRect(0,0,canvas.width,canvas.height)
for(let o of sc.children)if(o.material?.map===shadow){let center=o.position.clone().project(c),x=canvas.width*(.5+.5*center.x),y=canvas.height*(.5-.5*center.y)
let unit=f/factor/c.position.distanceTo(o.position),a=o.geometry.parameters.width*.5*unit,b=o.geometry.parameters.height*.5*unit*o.scale.y
ctx.save();ctx.translate(x,y);ctx.transform(M[0]*a,-M[1]*a,M[8]*b,-M[9]*b,0,0);let g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(0,0,0,'+o.material.opacity+')');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore()}
ctx.drawImage(buf,0,0,canvas.width,canvas.height)
}}}

let r;try{r=new T.WebGLRenderer({canvas,alpha:true,antialias:true})}catch(e){r=fallback()}
r.setPixelRatio(Math.min(small27?1.5:1.75,devicePixelRatio))
function texture(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
// Studio HDRI • Greg Zaal, Poly Haven (CC0), completat cu panouri luminoase
r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05
function mat(color,metalness=.1,roughness=.4,envMapIntensity=1){return new T.MeshStandardMaterial({color,metalness,roughness,envMapIntensity,side:T.DoubleSide})}
let paint=new T.MeshPhysicalMaterial({color:0x1d1c19,metalness:.69,roughness:.26,clearcoat:.78,clearcoatRoughness:.103,envMapIntensity:1.04,side:T.DoubleSide}),steel=mat(0xabb2ba,.89,.24,1.14),chrome=mat(0xe4e5e7,1,.108,1.28),black=mat(0x111215,.54,.27),rubber=mat(0x242326,0,.79,.55),dark=mat(0x070709,0,.85,.25),seat=mat(0x1e1e21,.04,.56,.58),pipe=mat(0x292829,.43,.48,.68),red=mat(0x80060e),glass=mat(0x594e41,.14,.12,.58),led=new T.MeshBasicMaterial({color:0xf0faff,toneMapped:false})
const strip=new T.MeshBasicMaterial({color:0xff2610,toneMapped:false}),edgeRed=new T.MeshBasicMaterial({color:0xff9473,toneMapped:false})
const rad33=paint.clone(),trim31=paint.clone(),jade32=paint.clone(),edge32=steel.clone(),rim32=chrome.clone(),panel32=black.clone(),lip32=pipe.clone()
// Carena are normalele spre interior. Fără întoarcere, normalBias o împinge sub propria umbră și soarele nu ajunge pe vopsea.
// Fața ei e aproape plană, așa că reflexia lămpii e redusă, altfel ar acoperi desenul cu o pată albă.
function sun34(s,base){
 s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\nclearcoatSpecularDirect*=.04;reflectedLight.directSpecular*='+base+';')
 s.vertexShader=s.vertexShader.replace('#include <shadowmap_vertex>',T.ShaderChunk.shadowmap_vertex.replace('inverseTransformDirection( transformedNormal,','inverseTransformDirection( faceforward( transformedNormal, mvPosition.xyz, transformedNormal ),'))
}
const plain34=s=>sun34(s,'.1')
paint.onBeforeCompile=plain34
// Negru cu fulgi aurii. Fulgii sunt celule în coordonatele piesei, în mm, cu mărimea aleasă după pixel:
// două niveluri vecine se amestecă la apropiere, iar de departe rămâne luciul lor mediu.
// sun35 este puterea luminii directe pe fulgi. La 0 vopseaua e oprită, pentru ornamentele cu alte culori.
const sun35={value:0},gold35=paint.clone()
gold35.color.set(0x201d13) // culoarea din fallback; în WebGL o înlocuiesc fulgii
for(const m of [gold35,trim31,jade32,rad33])m.onBeforeCompile=s=>{
  sun34(s,'1.');s.uniforms.sun35=sun35
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 pos35;').replace('#include <begin_vertex>','#include <begin_vertex>\npos35=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 pos35;uniform float sun35;vec3 tilt35=vec3(0.);
vec3 rnd35(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`)
  .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
if(sun35>0.){
 float mm=max(sqrt(length(dFdx(pos35))*length(dFdy(pos35))),.2),level=log2(mm*5.),cell=.22*exp2(floor(level)),near=min(1.,.4/mm);
 vec3 a=rnd35(floor(pos35/cell)+17.),b=rnd35(floor(pos35/cell*.5)+17.);
 vec2 hit=step(.8,vec2(a.x,b.x)),part=vec2(1.-fract(level),fract(level));
 vec2 shine=vec2(a.y*a.y,b.y*b.y);
 float gold=mix(.23,dot(part,.04+hit*(.3+3.2*shine*shine)),near);
 tilt35=near*(part.x*(fract(a*vec3(71.7,53.3,91.1))-.5)*(.2+.6*hit.x)+part.y*(fract(b*vec3(71.7,53.3,91.1))-.5)*(.2+.6*hit.y));
 diffuseColor.rgb=vec3(.05,.039,.0125)*gold;
 metalnessFactor=1.;roughnessFactor=mix(.54,.4,near);
}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(sun35>0.)normal=normalize(normal+tilt35);`)
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
if(sun35>0.){
 const vec3 hue=vec3(1.26,.985,.32),luma=vec3(.2126,.7152,.0722);
 // Pe lac soarele se vede alb. Cerul din decor e mai albastru decât în pozele reale și ar face negrul să pară bleumarin.
 clearcoatSpecularDirect=vec3(dot(clearcoatSpecularDirect,luma));
 vec3 c=clearcoatSpecularIndirect;
 clearcoatSpecularIndirect=mix(c,vec3(dot(c,luma)),.7*clamp(1.-c.r/max(c.b,.0001),0.,1.));
 // Fulgii rămân aurii și la soarele portocaliu, și sub cerul albastru
 reflectedLight.directSpecular=sun35*mix(reflectedLight.directSpecular,dot(reflectedLight.directSpecular,luma)*hue,.8);
 float glow=dot(reflectedLight.indirectSpecular,luma);
 reflectedLight.indirectSpecular=glow*glow/(glow+.008)*hue;
}`)
}
glass.transparent=true;glass.opacity=.29;glass.depthWrite=false;glass.forceSinglePass=true
let key=new T.DirectionalLight(0xfff6eb,1.55);key.position.set(1450,3750,2000);scene.add(key,new T.HemisphereLight(0xf7fbff,0xa59588,.32))
if(r.shadowMap){r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-2100,right:1850,top:2030,bottom:-1230,near:100,far:7300});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=4;key.shadow.bias=-.00009;key.shadow.autoUpdate=false;shadowMap21=null;key.shadow.needsUpdate=true}
function mesh(g,m,p=[0,0,0]){let o=new T.Mesh(g,m);o.position.set(...p);scene.add(o);return o}
function ball(p,a,b,c,m){let o=mesh(new T.SphereGeometry(1,a<10?12:a<23?24:36,a<10?8:a<23?15:22),m,p);o.scale.set(a,b,c);return o}
function box(p,a,b,c,m){return mesh(new T.BoxGeometry(a,b,c),m,p)}
function rod(a,b,d,m,e=d,n=32){let v=V(...b).sub(V(...a)),o=mesh(new T.CylinderGeometry(e,d,v.length(),Math.min(n,Math.max(d,e)<5?12:Math.max(d,e)<13?22:n)),m,V(...a).addScaledVector(v,.5).toArray());o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return o}
function tube(a,d,m,n=32){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(a.map(p=>V(...p))),d<1.6?Math.max(6,Math.ceil(n*.75)):n,d,d<1?5:d<2.8?7:12),m)}
function ring(p,a,b,m){return mesh(new T.TorusGeometry(a,b,b<2?7:12,a<15?28:a<50?52:88),m,p)}
function surface(u,v,f,m){
 if(small27&&u>=60&&v>=20&&m!==paint&&m!==trim31&&m!==jade32&&!(u===204&&v===84)){u=4*Math.ceil(u*.20);v=4*Math.ceil(v*.20)}
 const pos=new Float32Array((u+1)*(v+1)*3),idx=new ((u+1)*(v+1)>65535?Uint32Array:Uint16Array)(6*u*v)
 let at=0;for(let i=0;i<=u;i++)for(let j=0;j<=v;j++){let k=i*(v+1)+j;pos.set(f(i/u,j/v),3*k);if(i*j){idx[at++]=k-v-2;idx[at++]=k-1;idx[at++]=k;idx[at++]=k-v-2;idx[at++]=k;idx[at++]=k-v-1}}let g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals();return mesh(g,m)}
let pow=(a,b)=>Math.sign(a)*abs(a)**b
function curve(rows,t){let u=t*(rows.length-1),i=Math.min(Math.floor(u),rows.length-2),q=u-i;return rows[i].map((b,j)=>{let a=rows[Math.max(0,i-1)][j],c=rows[i+1][j],d=rows[Math.min(i+2,rows.length-1)][j];return b+.5*q*(c-a+q*(2*a-5*b+4*c-d+q*(3*(b-c)+d-a)))})}
function loft(rows,m,p=.7,axis=0){return surface(rows.length*6,64,(u,v)=>{let [x,y,z,h,w]=curve(rows,u),a=2*pi*v,b=h*pow(cos(a),p),c=w*pow(sin(a),p);return axis==0?[x,y+b,z+c]:axis==1?[x+b,y,z+c]:[x+b,y+c,z]},m)}
function label(p,w,h,draw){let m=new T.MeshBasicMaterial({map:texture(512,256,draw),transparent:true,alphaTest:.025,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return mesh(new T.PlaneGeometry(w,h),m,p)}
const glyphs=new Map()
function cut(shape,depth,bevel,m,pos){
return mesh(new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:12}),m,pos)}
function contour(path,rx,ry,cx=0,cy=0,theta=0,n=40){
for(let i=0;i<n;i++){let t=i*2*pi/n,x=rx*cos(t),y=ry*sin(t);path[i?'lineTo':'moveTo'](cx+x*cos(theta)-y*sin(theta),cy+x*sin(theta)+y*cos(theta))}path.closePath();return path}
function opening(sh,...args){sh.holes.push(contour(new T.Path,...args))}
let machined=mat(0xdedbd2,.88,.29,1.18),tireType=mat(0x363537,0,.76,.55)

const wheels10=[
 [18,3.5,130,70],[18,3.5,150,70],[18,3.5,160,60],
 [18,5.5,180,55],[21,3.25,130,60],[21,5.5,180,50,3]
].map(([inch,width,mm,ratio,rake=0],id)=>{
 let bead=inch*12.7,flank=mm*ratio/100
 return {avon:inch===18&&mm===150&&ratio===70,id,inch,width,mm,ratio,rake,bead,flank,radius:bead+flank,half:width*12.7,extra:(mm-130)/2,size:mm+'/'+ratio+' R'+inch}
})
const white29=mat(0xf4f2e9,0,.81,.56)
// Artwork is registered in the local coordinates of each panel, before rake and pitch.
const parts30=[],ink30=[null,{},{},{},{}],jobs31=[]
let active30=5,version30=0
// Distance across the paint break and local stripe width, in model millimetres.
function pin33(key,u,v,x,y,z,n){
 const clamp=t=>Math.max(0,Math.min(1,t)),q=abs(z)
 switch(key){
  case 'tsubaki':{
   const t=clamp((x+287)/735)
   const edge=.478+.047*t+.038*sin(pi*t)
   return [(v-edge)*510,41*Math.pow(t,.93)*(1-.68*T.MathUtils.smoothstep(t,.95,1))]
  }
  case 'kabuto':{
   const t=clamp((y-890)/355)
   const line=87+191*t*t+30*sin(pi*t)
   return [q-line,14+22*sin(pi*t)]
  }
  case 'ryu':return [(v-.14-.108*sin(pi*u))*410,(8+16*sin(pi*u))*T.MathUtils.smoothstep(u,0,.25)]
  case 'nami':
   if(n===104)return [(abs(2*v-1)-.37-.085*sin(pi*u))*135,9+10*sin(pi*u)]
   // Lid overlays the bag, so sample the exact same stripe at its seam.
   {const t=.344+.061*v;u=t+(.79-t)*u;v*=.405+.033*T.MathUtils.smoothstep(u,.59,.79)}
  case 'koi':{
   const t=clamp((x+1772)/1168)
   const shoulder=.241+.07*Math.cos(1.38*pi*t)+.06*t
   const edge=.502-.108*t+.028*sin(2*pi*t)
   const upper=(v-shoulder)*1150
   if(upper<30)return [-upper-36,10+11*sin(pi*t)]
   const side=(v-edge)*1470
   return [Math.max(-upper-36,side),42*Math.pow(t,.76)]
  }
  default:return [-180,0]
 }
}
function boss33(){
 // One shared tapered ribbon, sampled by all panels. Narrow dark keyline between alloys.
 const c=art22(256,1536,g=>{
  let seed=8731
  const pix=g.createImageData(256,1536),data=pix.data
  for(let j=0;j<1536;j++)for(let i=0;i<256;i++){
   const d=(j-672)/3,w=i/255*48,t=d/Math.max(.001,w)
   let r,b,h
   if(d<0){
    const glow=Math.exp(-((d+54)**2)/10100)
    r=91+81*glow;h=2+7*glow;b=19+16*glow
   }else if(d>=w){
    const glow=Math.exp(-((d-w-44)**2)/11800)
    r=12+19*glow;h=r+2;b=r+8
   }else if(t<.32){
    const a=sin(pi*t/.32)
    r=150+99*a;h=160+91*a;b=177+78*a
   }else if(t<.42){r=18;h=13;b=16}
   else{
    const a=sin(pi*(t-.42)/.58)
    r=185+70*a;h=108+99*a;b=32+88*a
   }
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const flake=(seed/4294967296-.5)*10,k=(j*256+i)*4
   data[k]=r+flake;data[k+1]=h+flake;data[k+2]=b+flake;data[k+3]=255
  }
  g.putImageData(pix,0,0)
 })
 const m=makeInk30(c,true,false)
 if('sheen' in m){m.sheen=.32;m.sheenColor.set(0xffc7d7);m.sheenRoughness=.36}
 m.clearcoatRoughness=.105;m.userData.ruby=true
 return m
}
function bind33(o,on){
 const key=o.userData.livery
 if(on===4&&key!=='inlay'&&key!=='console'){
  if(!o.userData.bossUV){
   const {position:p,uv}=o.geometry.attributes,{cols:n,rows:m}=o.userData
   const attr=new T.BufferAttribute(new Float32Array(p.count*2),2)
   for(let j=0;j<p.count;j++){
    // Formele motocicletei reale își aduc singure distanța până la dungă
    const [d,w]=o.userData.pin?.[j]||pin33(key,Math.floor(j/(m+1))/n,j%(m+1)/m,p.getX(j),p.getY(j),p.getZ(j),n)
    attr.setXY(j,w/48,Math.min(.999,Math.max(.001,1-(672+3*d)/1536)))
   }
   o.userData.origUV=uv;o.userData.bossUV=attr
  }
  o.geometry.setAttribute('uv',o.userData.bossUV);o.material=ink30[4].boss
 }else{
  if(o.userData.origUV)o.geometry.setAttribute('uv',o.userData.origUV)
  o.material=on===5?gold35:key==='console'?paint:key==='inlay'?(on===3?ink30[3].inlay:on===2?trim31:paint):on?ink30[on][on===3&&o.userData.sumi?'sumi':key]:paint
 }
}

function coat30(o,key,uvAt,n,m){
 const attr=o.geometry.attributes.position
 const uv=new Float32Array(attr.count*2)
 for(let j=0;j<attr.count;j++){
  const u=Math.floor(j/(m+1))/n,v=(j%(m+1))/m
  const [a,b]=uvAt(u,v,attr.getX(j),attr.getY(j),attr.getZ(j))
  uv[2*j]=Math.min(1,Math.max(0,a));uv[2*j+1]=1-Math.min(1,Math.max(0,b))
 }
 o.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
 o.userData.livery=key;parts30.push(o)
 o.userData.cols=n;o.userData.rows=m;if(active30)bind33(o,active30)
 return o
}
function console30(o){o.userData.livery='console';parts30.push(o);bind33(o,active30)}
function makeInk30(photo,candy,jade){
 const c=art22(photo.width,photo.height,g=>g.drawImage(photo,0,0))
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=small27?4:8
 const m=new T.MeshPhysicalMaterial({color:0xffffff,map:tx,roughness:.36,metalness:.13,clearcoat:.76,clearcoatRoughness:.16,envMapIntensity:.68,side:T.DoubleSide})
 if(candy){
  const g=c.getContext('2d'),data=g.getImageData(0,0,c.width,c.height).data
  const w=Math.ceil(c.width/2),h=Math.ceil(c.height/2),mask=new Uint8Array(w*h*4)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*c.width+x)*8,j=(y*w+x)*4
   mask[j+2]=Math.min(190,44+data[i+1]*.56)
   mask[j+3]=255
  }
  const metal=new T.DataTexture(mask,w,h);metal.flipY=true;metal.generateMipmaps=true
  metal.minFilter=T.LinearMipmapLinearFilter;metal.magFilter=T.LinearFilter;metal.needsUpdate=true
  m.setValues({metalnessMap:metal,metalness:.78,roughness:.29,clearcoat:1,clearcoatRoughness:.125,envMapIntensity:.91})
  if('sheen' in m){m.sheen=.33;m.sheenColor.set(0xb9a4ff);m.sheenRoughness=.46}
  if(jade){
   if('sheen' in m){m.sheenColor.set(0xffe6bc);m.sheen=.2}
   m.clearcoatRoughness=.15;m.metalness=.59
  }
  m.userData.candy=true
 }
 m.userData.ink=true;m.onBeforeCompile=plain34
 return m
}
const bezel32=black.clone()
function inlay32(){
 const c=art22(512,512,g=>{
  let bg=g.createLinearGradient(0,0,410,460)
  bg.addColorStop(0,'#02080a');bg.addColorStop(.5,'#03513b');bg.addColorStop(1,'#020507')
  g.fillStyle=bg;g.fillRect(0,0,512,512)
  for(let j=0;j<17;j++)for(let i=-1;i<10;i++){
   let x=i*64+32*(j%2),y=100+j*24
   g.strokeStyle='rgba(219,180,92,.42)';g.lineWidth=1.6
   for(let r=9;r<35;r+=6){g.beginPath();g.arc(x,y,r,Math.PI,2*Math.PI);g.stroke()}
  }
  g.beginPath();g.moveTo(-4,130);g.bezierCurveTo(180,120,308,380,520,300);g.lineTo(520,510);g.lineTo(-4,514);g.closePath();g.fillStyle='#06110f';g.fill()
  for(let j of [0,11,45]){
   g.beginPath();g.moveTo(-4,130+j);g.bezierCurveTo(180,120+j,308,380+j,520,300-j)
   g.strokeStyle=j===45?'#15906b':'#edc576';g.lineWidth=j?3:7;g.stroke()
  }
 })
 return makeInk30(c,false)
}

function syncTrim31(){
 bezel32.color.copy(black.color);bezel32.metalness=black.metalness;if(active30===3){bezel32.color.set(0xe4aa43);bezel32.metalness=.64}
 trim31.color.copy(paint.color)
 trim31.envMapIntensity=paint.envMapIntensity
 trim31.metalness=paint.metalness
 const flakes=active30===5
 sun35.value=flakes?(sunny?[.2,1,.9][place19]:.45):0
 gold35.envMapIntensity=place19===1?.9:1.2*paint.envMapIntensity
 for(const m of [gold35,trim31,jade32]){m.clearcoat=flakes||m===gold35?1:paint.clearcoat;m.clearcoatRoughness=flakes||m===gold35?.045:paint.clearcoatRoughness}
 if(flakes){trim31.color.copy(gold35.color);trim31.envMapIntensity=gold35.envMapIntensity}
 if(active30===3){trim31.color.set(0x070b0c);trim31.metalness=.48}
 if(active30===4){trim31.color.set(0x191a21);trim31.metalness=.46;trim31.envMapIntensity=.8}
 if(active30===2){trim31.color.set(0xb60727);trim31.metalness=.45;trim31.envMapIntensity=.82}
 for(const [m,base,col,met] of [[jade32,trim31,0x066048,.47],[edge32,steel,0xf5bd58,.74],[rim32,chrome,0xe5ac4e,.78],[lip32,pipe,0x1b8769,.48],[panel32,black,0x034739,.46]]){
  m.color.copy(base.color);m.envMapIntensity=base.envMapIntensity;m.metalness=base.metalness
  if(active30===4){
   if(m===jade32){m.color.set(0x90051e);m.metalness=.42}
   if(m===rim32||m===edge32){m.color.set(0xe4b464);m.metalness=.74}
  }
  if(active30===3){m.color.set(col);m.metalness=met;m.envMapIntensity=.96}
 }
 rad33.copy(active30===4?trim31:jade32)
}
async function finish30(on){
 on=Number(on)
 const version=++version30,info=$('status30'),en=document.documentElement.lang==='en'
 info.textContent=''
 if(on&&on<5){
  info.textContent=en?'Loading artwork…':'Se încarcă grafica…'
  try{
   if(on===4){ink30[4].boss??=boss33()}else{
   if(!jobs31[on])jobs31[on]=Promise.all(['nami','ryu','tsubaki','koi','kabuto',...(on===3?['sumi']:[])].map(async key=>{
    if(!ink30[on][key])ink30[on][key]=makeInk30(await loadPic27((on===3?'jade-':on===2?'candy-':'')+key+'.webp'),on>=2,on===3)
   }))
   await jobs31[on];if(on===3&&!ink30[3].inlay)ink30[3].inlay=inlay32()}
  }catch(e){
   jobs31[on]=null
   if(version===version30)info.textContent=en?'Could not load artwork. Tap to retry.':'Grafica nu s-a încărcat. Apasă din nou.'
   return
  }
 }
 if(version!==version30)return
 active30=on
 for(const o of parts30)bind33(o,on)
 $('boss33').setAttribute('aria-pressed',String(on===4))
 $('gold35').setAttribute('aria-pressed',String(on===5))
 $('black30').setAttribute('aria-pressed',String(!on))
 $('irezumi30').setAttribute('aria-pressed',String(on===1))
 $('jade32').setAttribute('aria-pressed',String(on===3))
 $('candy31').setAttribute('aria-pressed',String(on===2))
 syncTrim31()
 info.textContent=''
 if(r.invalidate)r.invalidate()
 dirty=true
}

// Două motociclete din același cod. real=true este motocicleta de azi, măsurată după poze și cotele de fabrică.
// real=false este forma v34, păstrată neschimbată ca „Proiect”. Fiecare se construiește o singură dată, la prima afișare.
function build35(real){
const first35=scene.children.length
if(real)Object.assign(kit36,{shell,oval,badge,face,fill,round,textOn,needle,grille,kn})
// Cote Suzuki pentru motocicleta reală: ampatament 1.710 mm, unghi 31,25°, spate 240/40 R18 (Ø 649,2 mm), disc spate 275 mm.
const ax=real?870:840,ay=real?328:326,rearR=real?324.6:333
function identify10(start,id){for(let o of scene.children.slice(start))o.userData.wheel=id}
buildWheel27(null);buildWheel27(wheels10[0]);function buildWheel27(cfg){
let x=cfg?ax:-840,start10=scene.children.length

let front=x>0,w=front?cfg.mm/2:real?120:126,R=front?cfg.radius:rearR,y=front?ay:333,pt=(a,r,z)=>[x+r*cos(a),y+r*sin(a),z],disc=(a,b,d,m)=>rod([x,y,a],[x,y,b],d,m,d,80)

let seatR=front?cfg.bead:228.6,off=seatR-228.6,half=front?cfg.half:96
let profile=front?[[1,0],[.994,.13],[.975,.26],[.94,.39],[.887,.52],[.815,.65],[.72,.79],[.61,.91],[.49,.98],[.39,1],[.30,.994],[.19,.96],[.09,(half+6)/w],[0,half/w],[-.016,(half-6)/w]]:null
let tire=(a,t,s)=>{
 // Anvelopa reală de 240 are coroana mai rotundă decât cea din proiect
 if(!front)return real?pt(a,R-60+60*pow(cos(t),1.15),s*w*sin(t)):pt(a,R-55+55*pow(cos(t),.84),s*w*pow(sin(t),.88))
 let [k,b]=curve(profile,t/2)
 return pt(a,seatR+cfg.flank*k,s*w*Math.min(1,b))
}
const avon=cfg?.avon
let textR=avon?seatR+54:front?seatR+cfg.flank*.39:273+R-333
// Find the profile parameter at a radial distance from the bead.
function profileAt29(mm){
 let a=0,b=2
 for(let j=0;j<24;j++){
  const t=(a+b)/2
  if(curve(profile,t/2)[0]*cfg.flank>mm)a=t;else b=t
 }
 return (a+b)/2
}

if(avon){
 // Split the actual sidewall into matching opaque faces, never overlay a disc.
 const outer=profileAt29(43),inner=profileAt29(18)
 const tyre=surface(204,84,(u,v)=>{
  const j=Math.abs(2*v-1)*42
  const t=j<=26?outer*j/26:j<=34?outer+(inner-outer)*(j-26)/8:inner+(2-inner)*(j-34)/8
  return tire(2*pi*u,t,v<.5?-1:1)
 },rubber)
 const g=tyre.geometry,indices=g.index.array,blackFaces=[],band=[]
 for(let i=0;i<indices.length;i+=6){
  const row=Math.abs((i/6)%84-41.5)
  const dst=row>26&&row<34?band:blackFaces
  for(let k=0;k<6;k++)dst.push(indices[i+k])
 }
 g.setIndex(blackFaces)
 const stripe=new T.BufferGeometry()
 for(const key of ['position','normal'])stripe.setAttribute(key,g.attributes[key].clone())
 stripe.setIndex(band)
 mesh(stripe,white29)
}else if(front)surface(204,84,(u,v)=>tire(2*pi*u,Math.abs(2*v-1)*2,v<.5?-1:1),rubber)
else surface(168,72,(u,v)=>tire(2*pi*u,2*pi*v,1),rubber)
let hub=front?82:w*.8
disc(-hub,hub,54,black)
let grow10=o=>{if(off){let p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++){let X=p.getX(i),Y=p.getY(i),r=Math.hypot(X,Y),k=1+off*T.MathUtils.clamp((r-59)/159,0,1)/Math.max(1,r);p.setXY(i,X*k,Y*k)}
 o.geometry.computeVertexNormals()}return o}
let spoke=new T.Shape()
spoke.moveTo(38,-34);spoke.bezierCurveTo(92,-36,172,-2,223,56);spoke.quadraticCurveTo(230,68,212,90);spoke.lineTo(170,156);spoke.bezierCurveTo(183,109,110,56,35,38);spoke.closePath()
for(let i=0;i<5;i++){
let a=2*pi*i/5+.14,blade=cut(spoke,32,4,paint,[x,y,-16]);blade.rotation.z=a;grow10(blade)
let crown=new T.Shape();crown.moveTo(213,52);crown.quadraticCurveTo(212,82,170,146);crown.lineTo(124,186);crown.quadraticCurveTo(165,153,186,61);crown.lineTo(193,73);crown.closePath()
for(let s of S)grow10(cut(crown,3,1,machined,[x,y,s*20-1.5])).rotation.z=a
}
for(let s of S){
let z=s*(front?half+7:w*.84)
surface(168,36,(u,v)=>{
 let [r,b]=curve(front?[[seatR-14,0],[seatR-13,.45],[seatR-10,.76],[seatR-7,.93],[seatR-3,1],[seatR+10,1],[seatR+12,.97],[seatR+11,half/(half+7)],[seatR,half/(half+7)],[seatR,.66],[seatR,.31],[seatR,0]]:[[218,0],[219,.37],[221,.67],[222,.86],[226,.94],[231,.99],[244,1],[248,.97],[249,.86],[240,.72],[235,0]],v)
 return pt(2*pi*u,r,b*z)},machined)
ring([x,y,z*.95],228+off,2,rim32);ring([x,y,z*.79],219+off,2.1,black)
if(avon){for(let mm of [16.8,44.2]){let [k,p]=curve(profile,profileAt29(mm)/2);ring([x,y,s*w*p],seatR+cfg.flank*k,.48,rubber)}}
else if(front){for(let t of [1.06,1.58]){let [k,p]=curve(profile,t/2);ring([x,y,s*w*p],seatR+cfg.flank*k,.65,rubber)}}
else for(let q of [252,259,283])ring([x,y,s*w*(q===252?real?.916:.938:q===259?real?.959:.967:.976)],q+R-333,1.2,rubber)

let N=avon?32:front?34:27
for(let i=0;i<N;i++){
let a=i*2*pi/N+s*.039
for(let j of [0,1]){
let points=Array.from({length:13},(_,k)=>{let f=k/12,t=avon?(j?.39+.49*f:.02+1.01*f):j?.45+.36*f:.014+1.25*f;let p=tire(a+(avon?(j?.136-.049*f+.018*f*f:.19*f-.068*f*f+.037*f**5):j?.104-.038*f:.143*f+.035*f*f),t,s);if(front){let d=j?.89:1.75;p[0]-=d*cos(a);p[1]-=d*sin(a);p[2]-=s*d*t*.44}return p})
tube(points,j?1.18:2.2,dark,12)
}}
if(avon){
 const p=curve(profile,profileAt29(54)/2)[1]*w
 for(const [txt,start] of [['AVON',1.57],['COBRA CHROME',3.65],[cfg.size,5.51]]){
  for(let i=0;i<txt.length;i++){
   if(txt[i]===' ')continue
   const t=start-s*(i-(txt.length-1)/2)*.038
   const key='avon-'+txt[i],at=pt(t,textR,s*(p+.6))
   const mark=glyphs.has(key)?mesh(new T.PlaneGeometry(12,9),glyphs.get(key),at):label(at,12,9,c=>{
    c.font='italic 900 234px Arial';c.fillStyle='#575755';c.textAlign='center';c.fillText(txt[i],256,214)
   })
   glyphs.set(key,mark.material);mark.rotation.order='ZYX';mark.rotation.z=t-pi/2;mark.rotation.y=s>0?0:pi;mark.rotation.x=-s*.18
  }
 }
}else for(let [txt,start] of [['CRUISETEC',1.57],['METZELER',3.65],[(front?cfg.size:'240/40 R18'),5.51]]){
for(let i=0;i<txt.length;i++){let t=start-s*(i-(txt.length-1)/2)*.066
let mark=glyphs.has(txt[i])?mesh(new T.PlaneGeometry(19,12),glyphs.get(txt[i]),pt(t,textR,s*(w+.55))):label(pt(t,textR,s*(w+.55)),19,12,c=>{c.font='italic 900 238px Arial';c.fillStyle='#414042';c.textAlign='center';c.fillText(txt[i],256,215)})
glyphs.set(txt[i],mark.material);mark.rotation.order='ZYX';mark.rotation.z=t-pi/2;mark.rotation.y=s>0?0:pi}}
if(!front&&s<0){disc(-138,-74,96,steel);disc(-153,-139,71,black);for(let i=0;i<6;i++)rod(pt(i*pi/3,80,-136),pt(i*pi/3,80,-145),7,chrome,7,6);continue}
let k=real&&!front?275/312.2:1,b=s*(front?hub:141),rim=new T.Shape(),carrier=contour(new T.Shape(),113*k,113*k,0,0,0,112)
for(let i=0;i<400;i++){let t=2*pi*i/400,r=(151+5.1*cos(20*t))*k;rim[i?'lineTo':'moveTo'](r*cos(t),r*sin(t))}
rim.closePath();opening(rim,104*k,104*k,0,0,0,112);opening(carrier,28,28)
for(let i=0;i<10;i++){
let a=pi*i/5,t=a+pi/10
opening(carrier,25*k,17*k,81*k*cos(t),81*k*sin(t),t,26)
for(let j of S){let f=a+j*.139;opening(rim,13.2*k,3.8*k,130*k*cos(f),130*k*sin(f),f+j*.29,18)}
rod(pt(a,108*k,b-5*s),pt(a,108*k,b+6*s),10,machined)
rod(pt(a,108*k,b+6*s),pt(a,108*k,b+7*s),5,dark,5,8)}
cut(carrier,5,.65,black,[x,y,b-2.5]);cut(rim,5,.45,machined,[x,y,b-2.5])
for(let i=0;i<6;i++){let t=i*pi/3;rod(pt(t,45,b),pt(t,45,b+s*8),6.5,chrome,6.5,6);rod(pt(t,45,b+8*s),pt(t,45,b+s*9),3,pipe,3,6)}
ring([x,y,b+4*s],29,4,steel)
ball([x-119*k,y+43*k,b+s*10],28,61,24,black).rotation.z=-.42
for(let j of S)rod([x-120*k+j*14,y+43*k+j*28,b+21*s],[x-120*k+j*14,y+43*k+j*28,b+34*s],12,pipe)
}
rod([x,y,-139],[x,y,139],15,steel)
if(front)identify10(start10,cfg.id)
}

for(let s of S){
if(!real){const startFork=scene.children.length;let z=s*125
for(let [a,b,d,m] of [[0,.22,31,black],[.22,.43,23,chrome],[.43,1,27.5,black]])rod([840-294*a,326+600*a,z],[840-294*b,326+600*b,z],d,m)
rod([840,326,z],[840,326,z+s*37],30,black);rod([840,326,z+s*38],[840,326,z+s*44],14,steel,14,6)
for(let j of [0,1,2])rod([840-294*(.43+.021*j),326+600*(.43+.021*j),z],[840-294*(.44+.021*j),326+600*(.44+.021*j),z],29,pipe)

for(let j of [-1,1])rod([729+18*j,367+38*j,z-29*s],[729+18*j,367+38*j,z-4*s],9,steel,9,6)
tube([[573,874,z+9*s],[615,671,z+20*s],[688,475,z+19*s],[709,394,z-15*s]],4,rubber)
for(const o of scene.children.slice(startFork))o.userData.fork=true
}
tube([[-840,333,s*148],[-501,251,s*153],[-408,211,s*151],[-349,177,s*150],[-251,168,s*148],[60,168,s*147],[244,168,s*145],[305,182,s*137],[347,259,s*126],...(real?[[412,560,s*104],[466,704,s*82],[506,790,s*44]]:[[557,815,s*99]])],23,black,90)
tube([[-416,561,s*122],[-344,300,s*133],[-255,191,s*136],[-167,174,s*136],[170,174,s*142],[310,185,s*145],[357,265,s*132],...(real?[[404,520,s*106],[448,656,s*86],[494,748,s*46]]:[[561,784,s*100]])],22,black,72)
if(!real)tube([[442,666,s*158],[421,536,s*205],[403,452,s*222],[386,429,s*286],[375,423,s*364],[359,342,s*365],[329,247,s*339],[292,202,s*281],[245,164,s*168]],14,black)
}

buildFender27(wheels10[0]);function buildFender27(cfg){let start10=scene.children.length,ext=cfg.extra*.50
function arc9(u,v,offset=0){
 let q=2*v-1,b=q*1.49,t=Math.sin(b),start=1.265+.42*t*t,end=3.63+.14*t*t
 let angle=start+(end-start)*u,r=cfg.radius+16-59*(1-cos(b))+9*(1-u)**19-4*u**7-offset
 return [ax+r*cos(angle),ay+r*sin(angle),(84+ext-offset*.58)*t]
}
coat30(surface(104,40,arc9,paint),'nami',(u,v)=>[v,u],104,40)
surface(80,34,(u,v)=>arc9(u,1-v,4),rubber)
for(let i of [0,1]){
 surface(36,4,(u,v)=>arc9(i,u,v*4),trim31)
 surface(84,4,(u,v)=>arc9(u,i,v*4),trim31)
 let s=i*2-1
 // Suportul urmează aripa sus și piciorul furcii jos
 const tabX=(x,y)=>real?x+14+16*T.MathUtils.clamp((y-480)/120,0,1):x
 let tab=new T.Shape([[806,619],[791,589],[798,530],[827,465],[816,450],[745,453],[682,520],[616,530],[683,582],[735,604]].map(([x,y])=>new T.Vector2(tabX(x,y),y+ay-326+(cfg.radius-326)*T.MathUtils.clamp((y-500)/80,0,1))))
 cut(tab,5,3,trim31,[0,0,s*(81+ext)-2])
 for(let [x,y] of [[803,479],[756,477]])rod([tabX(x,y),y+ay-326,s*(82+ext)],[tabX(x,y),y+ay-326,s*(92+ext)],7,steel,7,6)
}
identify10(start10,cfg.id)}
// Radiator 
function rad9(y){return 404+.33*(y-220)}
if(real){shroud36();neck36();guard36()}else{
box([rad9(433)-40,433,0],62,450,275,dark).rotation.z=-Math.atan(.33)
for(let j=-31;j<=31;j++)rod([rad9(220)-6,220,j*4.4],[rad9(646)-6,646,j*4.4],1.1,pipe,1.1,6)
for(let i=0;i<16;i++){
 let y=223+27.7*i,x=rad9(y)
 box([x+3,y,0],24,4,284,black).rotation.z=.085
 rod([x+15,y+1,-142],[x+15,y+1,142],2,pipe)
}
for(let s of S){
 rod([rad9(220)+5,220,75*s],[rad9(647)+5,647,75*s],5,black)
 loft([[370,215,s*156,62,24],[383,266,s*158,65,26],[414,382,s*161,75,29],[455,514,s*166,79,34],[469,590,s*164,94,34],[458,650,s*149,121,39],[450,718,s*124,109,32],[443,778,s*93,43,9],[443,790,s*91,0,0]],rad33,.52,1)
 rod([477,621,s*184],[477,621,s*201],11,rubber)
 rod([477,621,s*201],[477,621,s*202],6,black,6,6)
}
}
// Bărbie cu panou adâncit și buză continuă
function chin9(u,v){
 let q=2*v-1,t=Math.abs(q),[x,y,w,d]=curve([[424,214,177,1],[434,204,179,3],[435,198,180,10],[441,181,180,18],[454,170,179,19],[475,161,176,7],[489,156,172,0],[484,150,169,0],[452,145,163,0],[371,145,155,0],[278,145,141,0],[251,157,150,0],[295,211,172,0],[424,214,177,0]],u)
 let k=Math.min(1,Math.max(0,(t-.81)/.19)),r=Math.max(0,1-((t-.72)/.28)**2)
 return [x-(x-339)*.36*t**4-11*k*k-d/(1+Math.exp((t-.73+.43*u)*52)),y+4*r*sin(pi*u),q*w]
}
if(!real)surface(90,84,chin9,trim31)
if(!real)for(let s of S){
 surface(90,24,(u,v)=>{let [x,y,z]=chin9(u,(s+1)/2);return [x+(345-x)*v,y+(178-y)*v,z+s*4*sin(pi*v)]},trim31)
 tube([[279,194,s*161],[312,216,s*174],[378,217,s*179],[432,217,s*147]],2,rubber)
}
if(!real){tube([[-692,258,-150],[-640,206,-149],[-580,173,-148],[-532,168,-147],[-410,168,-147],[-244,168,-147],[-158,168,-147]],22,black,64)
loft([[-671,212,-146,0,0],[-614,207,-146,36,23],[-553,195,-146,43,23],[-410,196,-146,44,23],[-286,187,-146,32,26],[-246,179,-146,0,0]],black,.52)}


function kn(p,s){
let o=label(p,108,55,c=>{c.save();c.transform(1,0,-.32,1,77,0);c.fillStyle='#dedede';c.fillRect(0,29,138,88);c.fillRect(68,125,133,91);c.font='900 134px Arial';c.fillStyle='white';c.fillText('K',139,123);c.fillText('N',204,220);c.font='900 89px Arial';c.fillText('&',245,118);c.restore()});if(s<0)o.rotation.y=pi;return o}
// Motor. Cel real are cilindrii, capacele, filtrele și evacuarea măsurate din filmări
if(real){
engine36();intake36();exhaust36();shift36()
shell([[312,800,0,0,0],[318,800,0,62,70],[340,802,0,80,83],[392,792,0,78,84],[436,772,0,72,80],[464,752,0,58,70],[472,748,0,0,0]],black,0,.5)
}
else{
ball([65,522,0],314,196,104,dark)
ball([-344,397,0],130,160,119,black)
for(let s of S){
tube([[-530,588,s*146],[-415,537,s*154],[-359,302,s*164]],17,black)
for(let i=0;i<3;i++)tube([[425,748,s*(85+i*9)],[388,654,s*(100+i*9)],[361,553,s*(123+i*9)],[289,471,s*163]],7,pipe)
rod([-428,478,s*150],[-428,478,s*173],12,steel,12,6)
}
box([390,815,0],152,182,169,black)

ball([0,317,0],363,182,178,black)
for(let s of S){
let axis=(d,z=0)=>[84+s*d*.454,290+d*.891,z]
rod(axis(39),axis(379),130,black,128,24)
for(let i=0;i<17;i++){
let d=101+i*14.8,b=135-4*sin(pi*i/16)
rod(axis(d),axis(d+10),b,black,b+1,32)
rod(axis(d+10),axis(d+14.2),b+3.6,machined,b+4,32)
for(let j of S){let w7=Math.min(202,d*.94-12),p=axis(d+11,j*139),o=box(p,w7,3.3,16,steel);o.rotation.z=-s*.471;let b7=box(axis(d+5,j*127),w7,10,26,black);b7.rotation.z=-s*.471}}
rod(axis(351),axis(369),141,steel,139,14)
rod(axis(369),axis(410),139,chrome,122,12)
for(let j of S){
let b=axis(371,123*j),cap=new T.Shape()
cap.moveTo(-103,13);cap.quadraticCurveTo(-89,37,-61,47);cap.quadraticCurveTo(0,55,64,46);cap.lineTo(103,14);cap.lineTo(96,-8);cap.lineTo(37,-16);cap.lineTo(27,-89);cap.quadraticCurveTo(0,-95,-27,-89);cap.lineTo(-37,-16);cap.lineTo(-97,-8);cap.closePath()
let o=cut(cap,27,7,chrome,[b[0],b[1],j*144-13]);o.rotation.z=-s*.48;o.scale.y=.82
for(let h of S){let x=b[0]+h*61,y=b[1]-s*h*31
rod([x,y,j*164],[x,y,j*172],6.3,steel,6.3,6)}
for(let i=0;i<7;i++){let p=axis(303+i*9,j*164);rod([p[0]-17,p[1]+s*9,j*164],[p[0]+17,p[1]-s*9,j*164],1.8,steel)}
}
let panel=[[-455,466,140,0,0],[-400,471,149,32,31],[-270,491,163,66,44],[-175,536,163,76,45],[-155,584,131,32,28],[-130,608,110,0,0]]
loft(panel.map(([x,y,z,h,w])=>[x,y,z*s,h,w]),jade32,.59)
tube([[-451,458,161*s],[-366,437,183*s],[-251,428,188*s],[-179,458,181*s],[-117,548,166*s]],4,black)
tube([[420,718,s*111],[372,519,s*172],[290,382,s*186],[202,227,s*190]],21,black)
for(let [x,y] of [[-391,411],[-361,295],[-174,411],[217,423],[318,460]]){
rod([x,y,s*123],[x,y,s*184],15,black);rod([x,y,s*184],[x,y,s*193],9,steel,9,6);rod([x,y,s*193],[x,y,s*195],4,dark,4,6)}
}
for(let s of S){
tube([[-139,438,s*132],[-92,463,s*136],[-64,477,s*126]],9,rubber)
for(let [x,y] of [[-111,426],[-131,410],[-92,436],[52,652],[68,670],[275,426]]){
rod([x,y,s*100],[x,y,s*157],10,pipe);rod([x,y,s*157],[x,y,s*163],7,steel,7,6)}
rod([56,633,s*68],[91,683,s*85],15,pipe)
}
shell([[-169,306,151,0,0],[-132,304,171,58,40],[-92,310,186,72,48],[-35,314,194,105,44],[97,301,190,103,48],[184,315,159,68,31],[208,321,133,0,0]],chrome,0,.60)
rod([94,299,190],[94,299,241],99,chrome,92);ring([94,299,232],93,4,steel)
ring([94,299,243],87,7,chrome);ball([94,299,242],83,83,23,chrome);ring([94,299,252],77,1.8,steel)
for(let i=0;i<9;i++){let a=2*pi*i/9;rod([94+93*cos(a),299+93*sin(a),209],[94+93*cos(a),299+93*sin(a),232],5,steel,5,6)}
shell([[-354,291,148,0,0],[-328,292,149,75,47],[-236,294,154,88,55],[-171,289,145,67,50],[-151,289,141,0,0]],paint,0,.53)
tube([[-105,499,100],[-112,479,173],[-95,448,205],[-42,430,227],[119,398,248],[180,360,262],[194,271,265],[148,195,269],[95,180,265],[-45,180,260],[-225,183,248],[-349,194,248]],32,pipe,76)
tube([[301,569,90],[369,503,141],[311,333,179],[215,194,187],[144,180,198],[-200,181,213],[-357,194,231]],32,pipe)
for(let [x,y,z] of [[-41,430,227],[143,389,253],[10,180,262],[-224,183,249]])rod([x,y,z],[x-5,y,z],35.5,black)

// Evacuarea dreaptă, racord, corp conic și terminație întoarsă
let inox17=mat(0x69625b,.69,.43),coat17=mat(0x302e2c,.39,.61)
let run17=x=>[x,192+(-x-294)*.083,246+(-x-294)*.022]
for(let [f,t,r] of [[-291,-421,46],[-421,-572,48]]) {
 rod(run17(f),run17(t),r,pipe)
 rod(run17(f),run17(f-4),r+.7,black)}
rod(run17(-570),run17(-584),44,dark)
let can17=[[-579,216,252,43],[-585,217,252,45],[-694,248,232,57],[-786,258,226,63],[-958,272,226,64],[-1033,270,241,64],[-1036,270,241,63],[-1040,270,241,62],[-1107,272,245,39],[-1115,272,245,35]]
surface(126,72,(u,v)=>{let [x,y,z,r]=curve(can17,u);return [x,y+r*cos(v*2*pi),z+r*sin(v*2*pi)]},coat17)
rod([-1034,270,241],[-1037,270,241],64.3,pipe)
rod([-1070,260,290],[-1070,260,295],6,dark)
let tail17=new T.CatmullRomCurve3([[-1114,272,245],[-1220,259,244],[-1440,227,221],[-1625,226,180],[-1698,218,172],[-1701,199,172],[-1701,183,172]].map(p=>V(...p)))
mesh(new T.TubeGeometry(tail17,98,33,48),coat17)
mesh(new T.TubeGeometry(tail17,98,29,48),new T.MeshStandardMaterial({color:0x080808,side:T.BackSide}))
let end17=tail17.getPoint(1),axis17=tail17.getTangent(1)
let rim17=mesh(new T.RingGeometry(29,33,64),inox17,end17.toArray())
rim17.quaternion.setFromUnitVectors(V(0,0,1),axis17)
rod([-1701,201,172],[-1701,198,172],29,dark)
let plaque17=box([-878,235,282],86,34,4,inox17)
plaque17.rotation.z=-.09;plaque17.rotation.x=.49
let badge17=label([-878,234,285],80,29,c=>{
 textOn(c,'Dr. Jekill & Mr. Hyde',256,100,47,'#d7cdb5','serif')
 textOn(c,'SE01',256,194,71,'#bbb29e')})
badge17.rotation.copy(plaque17.rotation)
for(let s of S)rod([-878+s*37,235-s*3.3,282],[-878+s*37,233-s*3.3,287],2.7,steel)
tube(Array.from({length:53},(_,i)=>[-878+24*cos(pi*i/26),260+10*sin(pi*i/26),291]),2,inox17,54)
tube([[-898,255,291],[-885,265,291],[-873,257,291],[-859,266,291]],2.6,inox17)
}



// Admisii laterale
function filter7(s,x,y,z,angle){

let cx=84+s*4
let path=[[cx,628,s*72],[cx,620,s*149],[cx,603,s*186],[cx+6,573,s*213],[cx+31,y+6,s*(z-3)],[x,y,s*z]]
tube(path,39,chrome,48)
box([cx,623,s*148],94,78,13,chrome).rotation.x=.20*s
for(let dx of [-38,38])for(let dy of [-29,29])rod([cx+dx,623+dy,s*152],[cx+dx,623+dy,s*166],5,chrome,5,6)

let point=(t,r=0,a=0)=>[x+t*cos(angle)-r*sin(angle)*sin(a),y+t*sin(angle)+r*cos(angle)*sin(a),s*(z+r*cos(a))]
rod(point(-17),point(5),43,chrome)
rod(point(-10),point(4),46,steel)
for(let a of [-.3,.3])rod(point(-8,46,a),point(2,46,a),2,chrome)
rod(point(-4,48,-.22),point(-4,48,.22),5,chrome,5,6)
rod(point(0),point(160),56,rubber,46)
for(let j of [0,1]){let t=j?154:0;rod(point(t),point(t+9),j?49:60,black)}
for(let j=0;j<52;j++){let a=2*pi*j/52;rod(point(8,56.5,a),point(155,47,a),1.85,pipe,1.65,7)}
rod(point(163),point(165),43,pipe);rod(point(165),point(166),40,dark)
let mark=kn(point(79,54),s)
let g=new T.PlaneGeometry(106,54,30,18),pos=g.attributes.position
for(let i=0;i<pos.count;i++){
let t=79+s*pos.getX(i),r=60.3-.064*t
pos.setXYZ(i,...point(t,r,pos.getY(i)/r))}
mark.position.set(0,0,0);mark.rotation.set(0,0,0);mark.geometry=g;mark.material.side=T.DoubleSide}
if(!real){
filter7(1,164,554,233,-.115)
for(let s of S){
let shape8=new T.Shape([[-551,346],[-551,541],[-444,356]].map(([x,y])=>new T.Vector2(x,y)))
cut(shape8,3,1,pipe,[0,0,202*s])
rod([-445,371,201*s],[-445,371,215*s],12,chrome,10,6)
}
filter7(-1,156,544,229,-.14)
// Cric
rod([-41,204,-122],[-41,204,-223],27,black)
rod([-41,204,-224],[-41,204,-236],16,chrome,16,6)
tube([[-41,204,-218],[-39,172,-247],[-26,130,-305],[17,46,-416],[49,13,-454]],11.5,chrome)
rod([-39,177,-243],[-29,134,-299],15,chrome,12)
tube([[29,29,-437],[55,12,-459],[104,11,-473],[123,16,-477]],8,chrome)
shell([[23,12,-443,0,0],[44,10,-460,6,20],[88,9,-468,7,24],[119,15,-475,6,14],[133,21,-479,0,0]],chrome,0,.68)
rod([-27,123,-312],[-19,122,-297],5,chrome);rod([-95,193,-152],[-95,193,-211],7,chrome);rod([-95,193,-210],[-27,123,-312],4,steel)
tube(Array.from({length:181},(_,j)=>{let t=j/180,a=pi*j/5;return [-85+53*t+6*cos(a),182-53*t+6*sin(a),-226-77*t-4*sin(a)+4*cos(a)]}),1.6,chrome,210)
}

// Rezervor, șa
// Rezervor extins. Profil longitudinal, umeri, linia de sub rezervor
let sections8=[[-309,660,663,1],[-290,641,695,78],[-248,637,731,121],[-182,651,800,159],[-77,664,888,204],[42,656,954,248],[145,641,981,284],[231,635,984,288],[322,639,963,257],[398,672,920,196],[448,721,862,120],[467,791,795,1]]
function fuel8(u,v){
let [x,low,top,w]=curve(sections8,u)
let [k,t]=curve([[0,1],[.22,.991],[.48,.957],[.666,.895],[.761,.839],[.862,.768],[.951,.666],[.995,.551],[.986,.34],[.903,.156],[.754,.044],[.622,.01],[.402,0],[0,.016]],v)
return [x,low+t*(top-low)-83*t*T.MathUtils.smoothstep(x,183,240)*(1-T.MathUtils.smoothstep(abs(w*k),116,206))*(1-T.MathUtils.smoothstep(x,332,435)),w*k]}
if(real){fuel36(0);fuel36(1)}else{
for(let s of S){
coat30(surface(108,80,(u,v)=>{let [x,y,z]=fuel8(u,v);return [x,y,z*s]},paint),'tsubaki',(u,v,x)=>[(x+283)/732,(v-.105)/.68],108,80)
tube(Array.from({length:78},(_,i)=>{let [x,y,z]=fuel8(.055+.88*i/77,.813);return [x,y-1,z*s]}),3.7,black,80)}
// Console centrale
console30(shell([[-165,808,0,0,0],[-142,844,0,14,36],[-93,880,0,23,48],[-35,923,0,23,61],[31,955,0,27,73],[82,974,0,31,86],[135,987,0,39,86],[176,985,0,23,61],[214,972,0,0,0]],paint,0,.65))
let port8=(x,y,a,d)=>[x-d*sin(a),y+d*cos(a),0]
for(let [x,y,a,r,d] of [[-13,956,.47,41,9],[-13,956,.47,37,11],[-13,956,.47,32,12],[-13,956,.47,28,13],[-13,956,.47,23,14],[-132,866,.63,10,5],[-132,866,.63,7,6]]){
rod(port8(x,y,a,-13),port8(x,y,a,d),r,d==9||d==6?black:d==12?pipe:chrome,r,64)}
let flap8=box(port8(-13,956,.47,15),26,3,32,steel);flap8.rotation.z=.47
box(port8(-13,956,.47,17),3,2,14,pipe).rotation.z=.47
face([-74,923,0],21,25,-.965,c=>{fill(c,0,0,512,256,'#c7c7c7');fill(c,12,6,488,244,'#23252a');c.fillStyle='#eee';c.beginPath();for(let [i,[x,y]] of [[256,16],[439,75],[368,101],[232,59],[199,74],[431,148],[260,204],[70,149],[148,123],[275,167],[316,151],[74,74]].entries())c[i?'lineTo':'moveTo'](x,y);c.closePath();c.fill();textOn(c,'SUZUKI',256,240,35)})
}

if(real){seat36();covers36();plates36()}
else loft([[-825,694,0,0,0],[-683,672,0,78,174],[-563,600,0,55,167],[-442,563,0,60,158],[-264,607,0,47,105],[-130,676,0,0,0]],trim31)
let seat7=[[-744,781,0,0],[-710,802,28,112],[-671,782,55,167],[-628,748,76,191],[-583,693,88,198],[-534,651,78,194],[-480,634,62,185],[-401,639,47,166],[-327,662,40,136],[-272,684,35,102],[-244,691,15,68],[-232,693,0,0]]
function saddle7(t,a,pad=0){
let [x,y,h,w]=curve(seat7,t),k=pow(sin(a),.79),c=pow(cos(a),.63)
return [x,y+h*c+Math.max(0,c)*(22*k*k-8)*Math.min(1,h/40)+pad,w*k]}
if(!real){
surface(88,80,(t,v)=>saddle7(t,v*2*pi),seat)
for(let s of S){
tube(Array.from({length:56},(_,i)=>saddle7(.025+.93*i/55,s*1.04,1)),2.35,black,62)
tube(Array.from({length:56},(_,i)=>saddle7(.035+.91*i/55,s*.99,1.4)),.85,pipe,62)}
tube(Array.from({length:48},(_,j)=>saddle7(.345+.065*cos((j/47-.5)*pi),1.01*(2*j/47-1),1.5)),2,pipe,52)
}
function shell(rows,m,ax=0,p=.46){return loft(rows,m,p,ax)}
function oval(p,rx,ry,r,m,axis=0){let a=[];for(let i=0;i<=64;i++){let b=i*pi/32,x=rx*cos(b),y=ry*sin(b);a.push([p[0]+(axis===0?0:x),p[1]+(axis===1?0:y),p[2]+(axis===0?x:axis===1?y:0)])}return tube(a,r,m,80)}
let backStart=scene.children.length

if(real)back36()
else{
loft([[-714,794,0,11,45],[-714,822,0,17,45],[-715,837,0,9,38],[-732,859,0,6,29],[-741,899,0,6,24]],steel,.24,1)
box([-716,825,0],47,19,88,black)
function pad9(u,v){
 let [x,h,w]=curve([[-733,0,0],[-733,48,75],[-731,66,100],[-724,76,114],[-708,79,118],[-681,79,118],[-669,76,113],[-659,62,93],[-654,39,60],[-652,0,0]],u)
 let b=v*2*pi,k=pow(cos(b),.84)
 return [x-6*k,921+h*k,w*pow(sin(b),.84)*(1+.065*k)]
}
surface(66,80,pad9,seat)
for(let u of [.345,.664])tube(Array.from({length:85},(_,i)=>pad9(u,i/84)),1.9,pipe,92)
loft([[-731,864,0,2,46],[-731,869,0,5,58],[-733,902,0,5,48],[-736,947,0,5,61],[-737,962,0,5,57],[-738,977,0,4,26],[-738,980,0,2,0]],steel,.23,1)
for(let [z,y] of [[0,968],[46,877],[-46,877],[-19,901],[19,901]])rod([-730,y,z],[-746,y,z],4.6,chrome,4.6,8)
rod([-744,897,-32],[-744,897,32],8,chrome)
for(let s of S)rod([-744,897,32*s],[-744,897,36*s],5,steel,5,6)
}

function badge(p,size){let points=[[0,1],[.85,.34],[.51,.1],[-.12,.57],[-.3,.46],[.82,-.3],[0,-1],[-.85,-.35],[-.52,-.1],[.11,-.56],[.28,-.43],[-.83,.3]],sh=new T.Shape(points.map(([x,y])=>new T.Vector2(size*x,size*y)));mesh(new T.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false}),black,p).rotation.y=-pi/2}
if(!real)badge([-742,936,0],19)
let backParts=scene.children.slice(backStart)
// Aripă centrală
let rearRows=[[-1902,176,194,2],[-1835,175,216,62],[-1768,175,252,116],[-1701,177,302,122],[-1570,180,409,126],[-1370,190,566,130],[-1160,450,708,136],[-995,635,783,146],[-824,688,825,154],[-698,693,799,149],[-605,645,714,110]]
function fender(u,v){let [x,y,t,w]=curve(rearRows,u),[k,h]=curve([[0,1],[.13,.994],[.37,.954],[.74,.90],[.93,.865],[.99,.80],[1,.65],[1,.16],[.95,.025],[.84,0],[0,0]],v);return [x,y+h*(t-y),k*w]}
if(real)tail36();else for(let s of S){
coat30(surface(96,66,(u,v)=>{let [x,y,z]=fender(u,v);return [x,y,s*z]},paint),'ryu',(u,v,x,y,z)=>[.5+s*Math.min(.5,.36*abs(z)/Math.max(1,curve(rearRows,u)[3])+.14*v/.43),(-x-723)/1175],96,66)
tube(Array.from({length:28},(_,i)=>{let [x,y,z]=fender(.684+.045*(i/27)**2,.58*i/27);return [x,y,s*z]}),2.3,dark)
}
// Muchie inferioară cu racord rotunjit în față.

// Secțiuni longitudinale comune ambelor coburi. Muchia exterioară se îngustează mai ales spre vârf.
let bagRows=[[-1772,185,225,129,130],[-1746,181,244,130,214],[-1694,181,285,131,271],[-1610,183,355,134,322],[-1440,187,492,139,371],[-1240,192,628,144,411],[-1020,198,736,154,438],[-836,201,790,162,450],[-732,208,794,167,449],[-657,214,766,172,433],[-618,246,719,183,407],[-604,326,640,215,378],[-602,477,478,286,287]]
const bagSection12=[[.003,.81],[.006,.956],[.041,.991],[.17,.999],[.49,1],[.79,.991],[.92,.963],[.982,.915],[1,.819],[1,.67],[.999,.45],[.994,.23],[.979,.087],[.947,.028],[.883,.006],[.68,0],[.31,0],[.073,.008],[.014,.045],[.003,.21],[.003,.81]]
function bagUV30(u,v,x,y,z){
 const [cx,lo,hi,inside,outside]=curve(bagRows,u)
 const edge=.405+.033*T.MathUtils.smoothstep(u,.59,.79)
 const f=(abs(z)-inside)/Math.max(1,outside-inside)
 const a=(x+1754)/1129
 const seam=405/920
 if(v<=edge)return [a,seam*(.72*f+.28*v/edge)]
 const h=curve(bagSection12,edge)[1]
 return [a,seam+(1-seam)*(h-(y-lo)/Math.max(1,hi-lo))/(h-.023)]
}
function bag(u,v,s,offset=0){
 let [x,low,top,inZ,outZ]=curve(bagRows,u),[k,h]=curve(bagSection12,v)
 let z=inZ+k*(outZ-inZ),y=low+h*(top-low)
 // Marginea capacului curge pe lateral, către încuietoare
 let lip=T.MathUtils.smoothstep(v,.26,.4)
 z+=offset*lip
 y+=offset*(1-lip)
 if(v<.4){
   let q=Math.hypot((x+785)/105,(z-301)/109)
   let blend=1-T.MathUtils.smoothstep(q,.93,1.26)
   y+=(797-(z-301)*.035+offset-y)*blend
 }
 let retreat=58*(1-T.MathUtils.smoothstep(y,220,560))*T.MathUtils.smoothstep(x,-908,-602)
 x-=retreat
 if(s>0&&v>.45){
 let [mid,height,width]=curve17(x)
 let dz=abs(z-mid)/(z>mid?1+.64*T.MathUtils.smoothstep(x,-1260,-1050):1)
 let mask=1-T.MathUtils.smoothstep(dz,width*.75,width)
 let lip17=-23*T.MathUtils.smoothstep(x,-1190,-810)
 mask*=1-T.MathUtils.smoothstep(k,.81,.974); let raise=lip17+mask*Math.max(0,height-low-lip17)
 y+=raise*(1-h)*(1-T.MathUtils.smoothstep(h,.15,.65))
 }
 return [x,y,s*z]}
function curve17(x){
 let rows=[[-1790,166,166,45],[-1740,170,235,54],[-1690,172,267,59],[-1560,193,275,68],[-1440,221,276,75],[-1220,244,311,85],[-1110,257,332,94],[-1037,258,349,112],[-840,259,338,118],[-660,255,318,114],[-570,252,288,110]]
 for(let j=1;j<rows.length;j++)if(x<=rows[j][0]){
 let [a,...b]=rows[j-1], [c,...d]=rows[j]
 return b.map((val,i)=>val+(d[i]-val)*(x-a)/(c-a))}
 return [252,288,110]}














let covers=[]
function grille(p,w,h,axis){
let sign=Math.sign(p[2]),tr=(a,b,d)=>axis?[p[0]+a,p[1]+.58*d-.035*b*sign,p[2]+b]:[p[0]-d,p[1]+b,p[2]+a]

let section=(profile,m)=>surface(96,profile.length*3,(u,v)=>{let [r,d]=curve(profile,v);return tr(w*r*cos(2*pi*u),h*r*sin(2*pi*u),d)},m)
let band=(q,d,r,m)=>tube(Array.from({length:73},(_,j)=>tr(w*q*cos(j*pi/36),h*q*sin(j*pi/36),d)),r,m,80)
section([[0,-37],[.85,-31],[.99,-8],[1,1],[.98,7],[.94,9],[.85,9],[.85,3],[0,2]],black)
band(.983,5,1.3,edge32);band(.89,9,2,lip32)
section([[.87,8],[.83,13],[.78,15],[.735,11],[.70,7],[.55,5],[.27,3],[0,3]],rubber)
section([[.31,5],[.28,13],[.26,20],[0,20]],dark)
for(let i=0;i<8;i++){let a=pi*i/4,x=w*.932*cos(a),y=h*.932*sin(a);rod(tr(x,y,8),tr(x,y,11),2.6,steel,2.6,8);rod(tr(x,y,11),tr(x,y,12),1.25,black,1.25,6)}
for(let j of [0,1]){let q=j?-.215:.115,r=j?10:17
rod(tr(w*q,0,20),tr(w*q,0,26),r,steel)
rod(tr(w*q,0,26),tr(w*q,0,28),r*.81,dark)
ball(tr(w*q,0,28),...(axis?[r*.64,3,r*.64]:[3,r*.64,r*.64]),black)}
tube(Array.from({length:57},(_,j)=>{let a=j*pi/28;return tr(w*.397*cos(a),h*.243*sin(a)*(1+.24*cos(a)),25)}),2.6,chrome,64)
band(.755,14,1.2,pipe)
for(let j of [0,1]){let q=j?-.215:.115,r=j?10:17
for(let i=-2;i<=2;i++)rod(tr(w*q-r*.62,3*i,31),tr(w*q+r*.62,3*i,31),.83,pipe,.83,6)}
let start=scene.children.length
let screen8=mat(0x121216,.12,.67);screen8.transparent=true;screen8.opacity=.42;screen8.depthWrite=false
section([[1,4],[1,22],[.95,29],[.76,33],[.4,36],[0,37]],screen8)
band(.965,28,2.5,bezel32)
for(let i=-34;i<=34;i++){let b=i/37,t=Math.sqrt(.88-b*b);tube(Array.from({length:15},(_,j)=>{let a=t*(j/7-1);return tr(w*a,h*b,38-8*(a*a+b*b))}),.48,pipe,16)}
if(!axis){
tube(Array.from({length:65},(_,i)=>tr(.376*w*cos(i*pi/32),.233*h*sin(i*pi/32)*(1+.22*cos(i*pi/32)),39)),1.55,steel,68)
for(let j of [-1,1])tube(Array.from({length:32},(_,i)=>tr((i/31-.5)*w*1.53,j*h*(.29+.17*Math.sin(pi*i/31)),38-5*Math.abs(i/31-.5))),1.45,black,36)}
if(!axis)face(tr(0,-h*.71,38),33,8,0,c=>{fill(c,0,0,512,256,'#111114');textOn(c,'HERTZ',256,186,149)})
covers.push(...scene.children.slice(start))
}

if(real)bags36(covers);else for(let s of S){
coat30(surface(160,120,(u,v)=>bag(u,v,s),paint),'koi',bagUV30,160,120).userData.sumi=s>0
let end=v=>.344+.061*v
let seam12=(u,v)=>v*(.405+.033*T.MathUtils.smoothstep(u,.59,.79))
coat30(surface(96,66,(u,v)=>{let t=end(v)+(.79-end(v))*u;return bag(t,seam12(t,v),s,4)},paint),'nami',(u,v,x,y,z)=>[.55*v+.45*(abs(z)-140)/276,1-u],96,66)
for(let side of [0,1])tube(Array.from({length:65},(_,j)=>{let t=end(side)+(.79-end(side))*j/64;return bag(t,seam12(t,side),s,2)}),2.65,dark,68)
tube(Array.from({length:46},(_,j)=>bag(end(j/45),seam12(end(j/45),j/45),s,3)),3,dark)
tube(Array.from({length:32},(_,j)=>bag(.79,seam12(.79,j/31),s,2)),2.8,dark)
let [x,y,z]=bag(.383,.151,s,6)




rod([x,y-8,z],[x-11,y+9,z],12,chrome);rod([x-11,y+9,z],[x-12,y+11,z],8,pipe);rod([x-12,y+11,z],[x-13,y+12,z],6,steel)
box([x-14,y+13,z],2,2,9,dark)
for(let [d,m,z] of [[6,black,0],[4.3,strip,3],[1.6,edgeRed,6]])tube(Array.from({length:36},(_,j)=>{let [x,y,w]=bag(.063+.287*j/35,.112,s);return [x-z*.64,y+z,w]}),d,m,44)

shell([[-785,769,s*301,0,0],[-785,789,s*301,108,113],[-785,800,s*301,109,111],[-785,803,s*301,100,103],[-785,803,s*301,0,0]],jade32,1,.95)
grille([-785,798,301*s],102,106,1)
for(let z of [239,359]){


box([-608,666,s*z],17,72,32,steel).rotation.z=.15
for(let i=-1;i<=1;i++){rod([-597-4*i,668+i*23,s*z-16],[-597-4*i,668+i*23,s*z+16],6,chrome)
for(let j of S)ball([-592-4*i,677+i*23,s*z+9*j],3,3,3,black)}
}}
let plate=label(real?[-1613.5,370,0]:[-1640,364,0],real?240:198,real?130:125,c=>{
c.fillStyle='#141416';c.fillRect(0,0,512,256);c.fillStyle='#f6f5f0';c.fillRect(6,6,500,244);c.fillStyle='#114392';c.fillRect(7,7,84,242);c.fillStyle='white';c.font='bold 51px Arial';c.fillText('RO',11,222)
for(let i=0;i<12;i++){c.fillStyle='#ffcd4a';c.fillRect(46+30*cos(i*pi/6),84+30*sin(i*pi/6),5,5)}
c.fillStyle='#151515';c.textAlign='center';c.font='bold 110px Arial';c.fillText('M1800r',298,121,371);c.font='bold 88px Arial';c.fillText('Bagger SE',298,221,382)
})
plate.rotation.order='YXZ';plate.rotation.y=-pi/2;plate.rotation.x=real?-1.03:-.89
let surround=real?box([-1611.7,367,0],245,135,5,black):box([-1634,356,0],204,132,11,black);surround.rotation.copy(plate.rotation)
box(real?[-1557,402,0]:[-1592,414,0],29,14,39,black).rotation.z=real?.54:.67
// Carenă sculptată pe secțiuni transversale
// Secțiuni laterale ale carenei. Coordonate x,y de la muchia V la returul interior.
function spline6(rows,t){
let n=rows.length-1,k=t*n,i=Math.floor(k),f=k-i,g=1-f
let at=j=>rows[Math.min(n,Math.max(0,i+j))]
let a=at(-1),b=at(0),d=at(1),e=at(2)
return a.map((q,j)=>(g*g*g*q+(4-6*f*f+3*f**3)*b[j]+(4-6*g*g+3*g**3)*d[j]+f**3*e[j])/6)}
function body6(rows,mat6){
let all=rows.slice(1).reverse().map(([z,...rest])=>[-z,...rest]).concat(rows)
function point(u,v){
let [z,...r]=spline6(all,u),p=[]
for(let j=0;j<r.length;j+=2)p.push([r[j],r[j+1]])
p.push(p[0],p[1],p[2])
let [x,y]=spline6(p,(1+v*(p.length-3))/(p.length-1))
if(rows[0].length===23){
let h=Math.max(0,Math.min(1,(y-892)/362)),a=Math.max(0,1-(z/415)**2)
x-=a*(16*h+18*sin(pi*h))*Math.max(0,Math.min(1,(x-394)/150))}
if(rows[0].length===23){
 y+=6*Math.exp(-((y-1198)**2)/7900)*Math.min(1,abs(z)/330)
 z*=1.01}
return [x+.115*(790-x),y,z]}




const outer=surface(160,104,point,mat6)
if(rows[0].length===23)coat30(outer,'kabuto',(u,v,x,y,z)=>[.5-z/958,1-(v*.70+.30*(y-924)/1210)/.289],160,104)
return point}
if(real)fairing36();else{
let wing6=body6([
// z   ridge      plane      plane      crown    top        rear deck   back       lower back  bottom    fold      bevel
[0, 791, 897, 782, 933, 687, 1102, 580, 1243, 514, 1262, 372, 1255, 276, 1242, 276, 1026, 456, 958, 691, 893, 775, 885],
[56, 790, 897, 780, 934, 678, 1100, 574, 1240, 510, 1261, 372, 1255, 276, 1242, 276, 1026, 456, 958, 691, 893, 775, 884],
[91, 780, 905, 766, 943, 665, 1105, 563, 1238, 495, 1259, 372, 1255, 276, 1242, 276, 1026, 456, 958, 671, 894, 763, 889],
[140, 749, 927, 732, 964, 625, 1114, 529, 1235, 475, 1256, 350, 1250, 274, 1231, 274, 1018, 425, 970, 642, 938, 720, 908],
[229, 669, 988, 649, 1026, 557, 1147, 462, 1233, 408, 1250, 317, 1243, 268, 1220, 267, 1018, 360, 981, 546, 975, 646, 966],
[318, 574, 1054, 544, 1099, 461, 1190, 370, 1239, 328, 1244, 288, 1238, 257, 1210, 255, 1040, 304, 1010, 437, 1022, 550, 1031],
[388, 498, 1116, 475, 1177, 402, 1215, 316, 1238, 275, 1239, 245, 1236, 229, 1216, 228, 1080, 271, 1065, 380, 1075, 471, 1090],
[425, 452, 1145, 435, 1196, 377, 1222, 299, 1235, 265, 1234, 237, 1230, 221, 1212, 220, 1095, 254, 1082, 363, 1088, 439, 1109],
[459, 396, 1163, 391, 1197, 352, 1219, 290, 1227, 263, 1226, 237, 1219, 217, 1194, 218, 1116, 245, 1097, 332, 1102, 392, 1124],
[479, 337, 1164, 335, 1190, 319, 1204, 288, 1208, 266, 1205, 248, 1199, 230, 1184, 231, 1130, 251, 1115, 309, 1118, 334, 1131],
[485, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161],
[485, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161, 276, 1161]
],paint)
let lip6=body6([
[0,789,886,781,905,670,927,436,977,410,915,612,884,738,875,778,875],
[60,788,885,779,904,673,930,418,982,400,918,615,884,742,875,779,873],
[85,786,878,773,906,649,926,400,985,387,909,596,865,741,858,779,860],
[97,784,864,767,905,634,919,381,990,352,889,557,807,722,804,774,831],
[110,782,854,764,902,610,905,341,990,323,847,536,775,691,774,754,808],
[142,771,849,750,897,579,896,324,977,301,823,488,760,649,767,723,797],
[193,747,856,719,885,506,897,305,959,302,843,452,771,585,770,689,811],
[262,647,868,621,900,450,907,297,960,295,873,386,793,489,796,582,833],
[317,526,883,507,921,396,934,298,963,291,912,339,847,420,847,497,863],
[340,421,919,411,940,356,953,298,966,301,941,338,910,372,902,411,907],
[343,320,943,320,943,320,943,320,943,320,943,320,943,320,943,320,943],
[343,320,943,320,943,320,943,320,943,320,943,320,943,320,943,320,943]
],trim31)
for(let s of S){
let hollow=[
[753,889,115,878,109,855,103],
[697,917,175,895,151,858,146],
[613,956,230,913,189,878,206],
[503,994,285,928,225,894,259],
[393,1026,322,952,251,917,308],
[364,1046,329,970,260,931,314],
[334,1064,299,987,245,925,264],
[323,1077,247,1007,225,934,216],
[321,1081,156,1005,153,931,154]]



surface(96,36,(u,v)=>{
let [x,a,k,b,l,c,m]=spline6(hollow,u)
let [y,z]=spline6([[a+49,k-64],[a+22,k],[a,k],[a*.69+b*.31,k*.85+l*.15],[b+6,l],[b-7,l],[c+14,m-4],[c+6,m],[c-9,m-2],[c-42,m-60]],v)
return [x+.115*(790-x),y,z*s*(1-.46*Math.exp(-52*u*u)-.14*Math.exp(-78*(1-u)**2))]},trim31)

// Difuzor oval încastrat și oglindă periferică
shell([[331,1019,s*246,0,0],[330,1032,s*246,21,79],[329,1117,s*246,26,124],[328,1194,s*246,22,93],[327,1210,s*246,0,0]],jade32,1,.92)
grille([309,1117,s*246],113,81,0)
function corner13(u,v,d){
 let [z,low,high,x]=spline6([[374,1114,1114,276],[374,1114,1114,276],[375,1055,1189,275],[382,1050,1192,273],[424,1060,1182,262],[454,1082,1171,258],[458,1123,1123,258],[458,1123,1123,258]],u)
 return [x+d+1.2*(v-.5)**2,low+(high-low)*v,s*z]}
surface(48,28,(u,v)=>corner13(u,v,0),chrome)
for(let v of [0,1])tube(Array.from({length:54},(_,i)=>corner13(i/53,v,0)),3.3,black,60)
function mirrorBack(u,j,t){
 let [x,y,z]=corner13(u,j,0),e=T.MathUtils.smoothstep(t,0,1)
 return [x+74*t,y+(1140-y)*.63*e,z-s*16*e]}
surface(48,12,(u,v)=>mirrorBack(u,v,1),black)
for(let j of [0,1])surface(48,18,(u,v)=>mirrorBack(u,j,v),black)
coat30(shell([[354,856,s*205,0,0],[355,889,s*220,27,65],[359,944,s*244,36,79],[355,1018,s*239,38,90],[359,1090,s*177,24,139],[361,1110,s*175,0,0]],paint,1,.75),'inlay',(u,v,x,y,z)=>[(abs(z)-125)/220,(1108-y)/258],36,64)






}
}
let shortScreen=[],tallScreen=[],lowScreen=[]
if(real)[shortScreen,tallScreen,lowScreen]=screens36();else{
function wind(u,v,tall=false){let a=2*v-1,w=tall?curve([[297],[299],[280],[235],[219],[205],[191],[178],[169]],u)[0]:291-56*u;return [539-(tall?141:85)*u-151*a*a*w/296,1249+u*(tall?316-16*a*a:195-33*a*a-60*a**10),a*w]}
let rim=mat(0x5d5145,.3,.2);rim.transparent=true;rim.opacity=.48
for(let tall of [true,false]){
let group=tall?tallScreen:shortScreen
group.push(surface(54,88,(u,v)=>wind(u,v,tall),glass))
for(let j of [0,1])group.push(tube(Array.from({length:40},(_,i)=>wind(i/39,j,tall)),1.6,rim))
group.push(tube(Array.from({length:55},(_,i)=>wind(1,i/54,tall)),1.5,rim,54))}
lowScreen.push(surface(48,64,(u,v)=>{let a=2*v-1;return [540-89*u-104*a*a,1249+u*(118-23*a*a-25*a**6),a*(254-77*u)]},mat(0x171d24,.42,.3)))
tube(Array.from({length:41},(_,i)=>wind(0,.086+.828*i/40)),18,black)
for(let i of [.13,.5,.87]){let [x,y,z]=wind(0,i);rod([x+8,y,z],[x+23,y,z],8,chrome);rod([x+23,y,z],[x+24,y,z],3,pipe,3,6)}
for(let s of S)for(let i=0;i<3;i++){let p=[];for(let [f,h] of [[0,-5],[.09,4],[.23,7],[.81,6],[1,-5],[.81,-6],[0,-5]]){let [x,y,z]=wind(0,.5+s*(.033+i*.115+.093*f));p.push([x+18,y+h,z])}tube(p,1.3,steel)}
}
for(let o of [...tallScreen,...lowScreen])o.visible=false
let dashStart=scene.children.length
// Consolă
if(!real)box([255,1127,0],86,190,300,panel32)
let displayUnit=box([176,1169,0],35,97,163,rubber);displayUnit.rotation.z=-.14
box([157,1172,0],6,88,150,mat(0x15191e,.32,.14)).rotation.z=-.14
box([187,1087,0],51,33,178,dark)
for(let j of [-1,0,1])box([159,1086+j*8,0],6,2,163,bezel32)
function textOn(c,txt,x,y,size,color='#e8f4ff',font='Arial'){
c.font='bold '+size+'px '+font;c.textAlign='center';c.fillStyle=color;c.fillText(txt,x,y)}
function fill(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function round(c,x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function needle(c,x,y,x1,y1,w,col){c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.moveTo(x,y);c.lineTo(x1,y1);c.stroke()}
function face(p,w,h,ang,draw){let o=label(p,w,h,draw);o.rotation.order='YXZ';o.rotation.y=-pi/2;o.rotation.x=ang;o.material.toneMapped=false;return o}
let lit=[],unlit=[];for(let on of [true,false]){let dial=face([169,1059,0],145,64,-.42,c=>{
c.beginPath();c.moveTo(6,23);c.quadraticCurveTo(256,-21,506,23);c.lineTo(498,151);c.lineTo(356,247);c.lineTo(156,247);c.lineTo(14,151);c.closePath();c.fillStyle='#24262b';c.fill()
round(c,45,34,422,108,22,'#20242c')
for(let i=0;i<100;i++){let x=61+i*3.94,y=35+.00081*(x-256)**2;fill(c,x,y,4.2,12,on?'#ff3b0a':i>82?'#da3322':'#abb888')}
for(let i=0;i<10;i++){let x=65+i*42;textOn(c,i,x,75+.00081*(x-256)**2,19,on?'#ff6745':'#eceff2')}
round(c,217,83,78,43,5,on?'#f2330c':'#87978a');textOn(c,'GEAR',174,117,14);textOn(c,'×1000 r/min',358,116,14)
for(let [i,t] of ['←','◉','N','FI','⛽','T','→'].entries()){let x=159+i*33;round(c,x-14,171,29,30,14,on&&i===2?'#00ff70':on&&i===4?'#ff2013':'#333844');textOn(c,t,x,192,15,i===2?'white':'#9199a3')}
for(let [x,y] of [[30,46],[482,46],[97,160],[415,160]]){round(c,x-11,y-11,22,22,11,'#c7c7c9');round(c,x-5,y-5,10,10,5,'#525357')}
})
let speeds=(real?[0,1]:[null]).map(k=>{let first=scene.children.length,speed=face(real?[111,1040.6,0]:[87,1018,0],real?150:145,real?96:83,real?-1.311:-1.207,c=>{
if(real){c.beginPath();for(let [i,[x,z]] of glass36.entries())c[i?'lineTo':'moveTo'](256+z*3.413,256-(x-63)*2.7);c.closePath();c.fillStyle='#10151d';c.fill();c.clip()}else round(c,0,0,512,256,58,'#10151d')
for(let i=0;i<=48;i++){let a=-1.24+i*2.48/48,l=i%4?8:17
needle(c,256+208*sin(a),219-161*cos(a),256+(208-l)*sin(a),219-(161-l)*cos(a),i%4?2:4,on?'#ff4a38':'#e1e9f4')
if(i%4===0)textOn(c,i*5,256+232*sin(a),225-186*cos(a),17,on?'#ff6751':'#e1e9f4')}
textOn(c,'km/h',256,143,17);needle(c,255,188,65,167,6,'#ef462d');round(c,243,176,26,26,13,'#232936')
for(let j of S){round(c,200+j*165,194,111,40,4,on?'#ff411e':'#9baca4');let x=256+j*36;round(c,x-15,210,30,27,6,'#3e424b');round(c,x-10,215,20,16,5,'#11161e');textOn(c,j<0?'SEL':'ADJ',x,204,11)}
})
if(!on&&!real){let bezel=box([91,1007,0],151,88,18,black);bezel.rotation.copy(speed.rotation)}
if(real){place36(first,k);speed.userData.tank=k}return speed})
let faceplate=face([151,1173,0],148,84,-.14,c=>{
let g=c.createLinearGradient(0,0,112,250);g.addColorStop(0,'#2b3341');g.addColorStop(.55,'#1c2026');g.addColorStop(1,'#0e1114');fill(c,0,0,512,256,g)
if(on){
let gr=c.createLinearGradient(0,0,490,240);gr.addColorStop(0,'#1b4755');gr.addColorStop(1,'#172034');fill(c,36,6,467,244,gr)
for(let j=0;j<21;j++)fill(c,64+j*7,154-29*cos(j*1.14),4,42+29*cos(j*1.14),'#55dcdd')
textOn(c,'M1800 R',339,127,45);textOn(c,'S U Z U K I',337,163,17,'#90cad6');fill(c,64,218,410,3,'#869ba4');fill(c,64,218,152,3,'#ecf6ff')}
c.save();c.translate(21,224);c.rotate(-pi/2);textOn(c,'CHIGEE',50,0,19,'#dad8cd');c.restore()})
let radio=face([154,1091,0],137,47,0,c=>{
if(!on){let g=c.createLinearGradient(0,0,0,256);for(let [f,col] of [[0,'#141920'],[.31,'#454e59'],[.4,'#171c20'],[.9,'#070909'],[1,'#424d58']])g.addColorStop(f,col);fill(c,0,0,512,256,g);return}
fill(c,0,0,512,256,'#15141a');round(c,118,32,317,140,8,'#3b1018')
textOn(c,'TITLE',276,98,63,'#ff4535','monospace');textOn(c,'USB    01    00:00',270,146,23,'#ff3928')
for(let i=0;i<10;i++)round(c,118+i*33,183,29,25,4,'#f52619')
for(let [r,col] of [[48,'#ec1c0b'],[43,'#242227'],[35,'#424249'],[31,'#131116']]){c.beginPath();c.ellipse(62,121,r,1.4*r,0,0,pi*2);c.fillStyle=col;c.fill()}
fill(c,461,54,23,110,'#ff3822');fill(c,63,224,370,6,'#ff3c18')})
for(let o of [radio,faceplate,dial,...speeds]){o.visible=on;(on?lit:unlit).push(o)}}
for(let s of S){
let z=s*106
box([202,1160,z],22,116,80,black)
for(let i=0;i<3;i++){let t=s*(88+i*20)
rod([198,1188,t],[184,1188,t],9,chrome)
rod([183,1188,t],[181,1188,t],7,black)
rod([181,1188,t],[166,1195,t],3,steel)
ball([166,1195,t],4,4,4,chrome)}
rod([194,1141,z],[175,1141,z],21,pipe);rod([175,1141,z],[172,1141,z],19,black)
face([170,1141,z],36,36,0,c=>{if(s<0){textOn(c,'12V',256,160,79,'#898d90')}else{textOn(c,'VOLTAGE',256,84,38);textOn(c,'8.8.8',256,157,72,'#b3c2c6','monospace');textOn(c,'DC',256,206,32)}})
}
rod([189,1091,-68],[189,1091,68],28,paint)
for(let z of [-75,75])rod([189,1091,z-8],[189,1091,z+8],30,rubber)
rod([161,1066,-62],[161,1066,62],2,steel)
if(real)dash36(dashStart);else for(let o of scene.children.slice(dashStart))if(o.position.y>1060.5){o.position.x+=132;o.position.y+=19}


// Jug superior și suportul dublu de ghidon
let tree16=new T.Shape()
tree16.moveTo(288,0)
tree16.bezierCurveTo(288,39,321,58,324,121)
tree16.bezierCurveTo(325,166,392,165,392,125)
tree16.lineTo(392,-125)
tree16.bezierCurveTo(392,-165,325,-166,324,-121)
tree16.bezierCurveTo(321,-58,288,-39,288,0)
if(!real){let deck16=cut(tree16,22,3,steel,[-49,915,0])
deck16.rotation.x=-pi/2
let verts16=deck16.geometry.attributes.position
for(let j=0;j<verts16.count;j++)verts16.setZ(j,verts16.getZ(j)+(verts16.getX(j)-288)*.26)
deck16.geometry.computeVertexNormals()}
function stud16(x,y,z,r,h,m,n=48){
 x-=49;y-=5;return rod([x,y,z],[x-.26*h,y+h,z],r,m,r,n)}
if(!real){stud16(310,947,0,17,4,pipe)
stud16(309,950,0,14,7,chrome,6)
stud16(307,957,0,8,1,steel)}
for(let s of S){
 let z=125*s,w=56*s
 if(!real){tube([[546,926,z],[463,922,z],[356,924,z],[314,941,z]],25,black)
 stud16(363,932,z,27,30,steel)
 stud16(355,962,z,22,3,chrome)
 stud16(354,965,z,14,3,steel,6)
 stud16(353,968,z,6,1,pipe,6)
 stud16(340,954,w,17,5,rubber)
 stud16(339,959,w,15,7,black,8)
 tube([[288,958,w],[281,978,w],[269,999,w],[249,1022,w],[234,1041,w],[219,1060,w]],13,paint,48)}
 if(real)continue
 rod([219,1060,74*s],[219,1060,81*s],20.5,black)
 rod([219,1060,w-14],[219,1060,w+14],25,black)
 for(let x of [201,237])rod([x,1073,w],[x,1083,w],5,steel,5,6)
 rod([219,1060,s*63],[219,1060,s*126],19.5,paint)
}
if(real)bars36();else rod([219,1060,-65],[219,1060,65],13,chrome)
let pod15=new T.Shape()
pod15.moveTo(-73,21);pod15.quadraticCurveTo(-75,29,-64,30)
pod15.quadraticCurveTo(0,39,64,30);pod15.quadraticCurveTo(75,29,73,21)
pod15.lineTo(71,-6);pod15.quadraticCurveTo(70,-12,58,-14)
pod15.lineTo(32,-22);pod15.lineTo(27,-32);pod15.lineTo(-27,-32);pod15.lineTo(-32,-22)
pod15.lineTo(-58,-14);pod15.quadraticCurveTo(-70,-12,-71,-6);pod15.closePath()
for(let [x,y,d,m] of [[195,1047,20,black],[174,1057,2,pipe]]){
 let p=cut(pod15,d,1.5,m,real?[x+34,y+66,0]:[x,y,0]);p.rotation.set(-.42,-pi/2,0,'YXZ')}

for(let s of S){

let P=real?(x,y,z)=>{let [a,b,c]=lift36(x,y,z);return [a,b,s*c]}:(x,y,z)=>[x,y+22*T.MathUtils.smoothstep(y,1120,1300),s*z]
// Montanți arcuiți, îmbinări la unghi, capetele coborâte ușor
let stem13=[P(219,1056,107),P(202,1116,108),P(172,1195,116),P(133,1264,135),P(90,1326,161)]
let grip13=t=>P(90-.266*(t-161),1326-.15*(t-161),t)
if(!real){tube(stem13,19.5,paint,56)
rod(grip13(146),grip13(320),19.5,paint)
rod(grip13(320),grip13(469),20.4,rubber)
for(let t of [326,336,459,464])rod(grip13(t),grip13(t+3),21.5,black)
rod(grip13(469),grip13(475),19,black,16)
rod(grip13(475),grip13(476),12,pipe)}
rod(grip13(266),grip13(280),27,steel)
rod(grip13(279),grip13(327),35,steel,32)
rod(grip13(327),grip13(332),25,black)
box(P(39,1310,304),36,44,43,steel).rotation.x=.15*s
box(P(18,1321,305),9,25,20,mat(0xc41323)).rotation.z=-.42
box(P(18,1292,304),12,12,24,black)
rod(P(44,1319,303),P(44,1291,303),22,pipe)
if(s<0)face(real?P(12,1320,305):[12,1342,-305],13,14,-.38,c=>textOn(c,'△',256,190,192))
let res13=box(P(95,1332,288),55,29,76,steel);res13.rotation.y=-.19*s
box(P(95,1348,288),56,5,77,chrome).rotation.y=-.19*s
for(let k of [-1,1])rod(P(94,1350,288+k*28),P(94,1353,288+k*28),4,pipe)
tube([P(102,1311,295),P(118,1306,345),P(91,1291,407),P(65,1280,460)],5.8,black)
ball(P(65,1280,460),7,7,7,black)
const back36=real?-42:0
tube([P(75,1331,302),P(79+.2*back36,1378,323),P(92+back36,1442,422)],8.3,chrome)
rod(P(79+.2*back36,1374,321),P(92+back36,1442,422),12,chrome,7)
const mirrorStart36=scene.children.length
shell([[96,1445,425*s,0,0],[95,1456,429*s,18,53],[98,1487,440*s,24,68],[96,1523,446*s,18,60],[94,1532,448*s,0,0]],chrome,1,.45)
shell([[73,1453,429*s,0,0],[73,1461,431*s,4,43],[72,1494,441*s,4,61],[74,1520,445*s,4,54],[75,1527,446*s,0,0]],steel,1,.46)
if(real){let [x,y]=lift36(96,1466,440);for(let o of scene.children.slice(mirrorStart36))o.position.add(V(x-96+back36,y-1488,6*s))}
for(let k=-2;k<=2;k++){let path=[P(106+back36,1416,420),P(119+back36,1449,432+11*k),P(122+back36,1471,443+21*k),P(114+back36,1499,448+22*k)]
tube(path,4.4,chrome,18);for(let i of [1,2,3])ball(path[i],5,5,5,chrome)}
tube([P(61,1312,301),P(89,1294,189),P(157,1217,139),P(216,1090,131),P(283,985,100),P(310,970,90),P(399,969,84)],4.5,rubber)




















if(!real){tube([P(669,742,0),P(671,740,92),P(659,755,174)],14,chrome)
for(let [y,z,d] of [[754,171,19],[684,192,31]]){rod(P(610,y,z),P(683,y,z),d,black);rod(P(683,y,z),P(686,y,z),d*.84,steel);ball(P(687,y,z),7,d*.72,d*.72,y>700?led:glass);ring(P(689,y,z),d*.88,2,chrome).rotation.y=pi/2}
rod(P(632,750,171),P(635,681,192),9,black)}
}

// Quad Lock, la stânga turometrului
let q13=mat(0x28282a,.17,.52),qEdge=mat(0x121314,.3,.45)
const quadStart36=scene.children.length
rod([227,1033,-109],[218,1064,-109],25,qEdge)
rod([218,1056,-110],[151,1095,-110],10,black)
rod([151,1095,-110],[151,1095,-85],12,pipe)
rod([151,1095,-85],[151,1095,-81],6,steel,6,6)
let qStart=scene.children.length
let disk13=(x,end,r,m,b=r,n=72)=>rod([x,0,0],[end,0,0],r,m,b,n)
disk13(27,18,17,black,22);disk13(18,13,22,qEdge,32)
disk13(13,2,32,q13,34);disk13(2,-1,34,black,33)
disk13(-1,-3,32,q13,31);disk13(-3,-4,23,qEdge);disk13(-4,-6,20,pipe)
for(let rad of [30,23,17])ring([-4,0,0],rad,.65,black).rotation.y=pi/2
for(let j=0;j<4;j++){
 let t=j*pi/2+.24
 surface(16,6,(u,v)=>{let b=t+u*1.03,r=14+v*5;return [-8,cos(b)*r,sin(b)*r]},qEdge)
 for(let r of [14,19])surface(16,3,(u,v)=>{let b=t+u*1.03;return [-5-3*v,cos(b)*r,sin(b)*r]},qEdge)}
disk13(-6,-7.2,6,steel,5.3);disk13(-7.2,-7.6,2.4,black,2.4,6)
box([6,-4,32],12,18,13,q13)
let tilt13=new T.Quaternion().setFromAxisAngle(V(0,0,1),-.27)
for(let o of scene.children.slice(qStart)){o.position.applyQuaternion(tilt13).add(V(130,1102,-112));o.quaternion.premultiply(tilt13)}
tube([[141,1072,-112],[161,1037,-123],[182,1031,-139],[212,1044,-135],[278,1005,-113],[321,982,-102],[393,976,-84]],2.5,rubber)
if(real)for(let o of scene.children.slice(quadStart36))o.position.add(V(32,64,-2))

let bearStart13=scene.children.length;let wood=mat(0x5b3821,.14,.36)

for(let i=0;i<7;i++)ball([33,1276-i*7,289],4,5,4,steel)
let tan7=mat(0x98633a,.05,.79),paw7=mat(0xbf9464,.04,.68)
ball([33,1210,289],29,29,30,wood)
ball([33,1170,289],12,16,12,wood)
ball([6,1203,289],8,7,8,tan7)
ball([-1,1205,289],3,3,4,paw7)
for(let i=0;i<14;i++){let a=-.75+i*.16
rod([33-29.5*cos(a),1210+29.5*sin(a),286],[33-29.5*cos(a),1210+29.5*sin(a),292],.6,paw7,.6,6)}
for(let i=0;i<18;i++)for(let y of [1180,1183,1186])ball([33+13*cos(i*pi/9),y,289+13*sin(i*pi/9)],1.9,1.9,1.9,chrome)
ball([19,1169,289],4,6,6,chrome)
for(let s of S){
ball([32,1231,289+s*24],7,8,8,wood);ball([26,1231,289+s*24],3,4,4,chrome)
ball([8,1210,289+s*13],3.7,3.7,3.7,black);ball([5,1211,289+s*13],1,1,1,chrome)
rod([32,1175,289+s*7],[31,1174,289+s*19],4,wood)
ball([31,1174,289+s*19],4,4,4,wood)
ball([31,1157,289+s*7],5,8,5,wood);ball([28,1154,289+s*7],4,4,4,tan7)}
for(let o of scene.children.slice(bearStart13))if(real)o.position.add(V(81,123,-8));else o.position.y+=22
let handStart13=scene.children.length
let guard8=new T.Shape([[287,1334],[329,1346],[424,1340],[470,1319],[478,1283],[454,1252],[380,1250],[304,1273]].map(([z,y])=>new T.Vector2(-z,y)))
for(let j of [-1,0,1])opening(guard8,43,3.3,-406,1296+j*13,.068,36)
let hand8=cut(guard8,5,2,black,[0,0,0]);hand8.rotation.y=pi/2
let hg=hand8.geometry.attributes.position
for(let j=0;j<hg.count;j++){let t=-hg.getX(j);hg.setZ(j,hg.getZ(j)+138-.0026*(t-350)**2)}
hand8.geometry.computeVertexNormals()
for(let j of [-1,0,1])tube([364,381,420,444].map(t=>[144-.0026*(t-350)**2,1299+j*13-(t-365)*.068,t]),1.2,steel)
box([144,1305,328],6,22,65,pipe).rotation.x=.12
for(let z of [304,349])rod([130,1305,z],[151,1305,z],5,chrome,5,6)
rod([95,1317,301],[134,1305,304],7,black)





for(let o of scene.children.slice(handStart13))if(real)o.position.add(V(4,82,0));else o.position.y+=22
const switchStart36=scene.children.length
box([45,1335,-259],32,48,26,black)
for(let y of [1324,1345]){
 box([27,y,-259],7,18,24,pipe)
 face([22,y,-259],18,14,0,c=>{c.strokeStyle='#eee';c.lineWidth=16;c.beginPath();c.arc(240,130,73,0,2*pi);c.stroke();for(let j of [-1,0,1])fill(c,320,117+46*j,120,14,'white')})}
box([52,1297,-301],31,38,53,pipe)
box([44,1283,-301],35,23,70,black)
for(let i=0;i<3;i++){box([25,1283,-322+i*21],8,17,17,pipe);ball([20,1283,-322+i*21],2,3,3,steel)}
rod([73,1328,235],[73,1373,235],9,black)
rod([90,1377,235],[51,1377,235],14,black);ball([50,1377,235],4,10,10,pipe)
if(real)for(let o of scene.children.slice(switchStart36)){let {x,y,z}=o.position;o.position.set(...lift36(x,y-22,z))}








const lampStart36=scene.children.length
let outlineLamp=[[0,895],[49,892],[80,881],[89,862],[81,833],[62,801],[41,781],[20,775],[0,774]]
function beam(t,k,x){let [z,y]=curve(outlineLamp,t<=.5?t*2:2-2*t);return [x,836+(y-836)*k,(t>.5?-1:1)*z*k]}
for(let [m,k,x,d] of [[paint,real?1.07:1.23,693,34],[black,real?1.03:1.12,723,8],[steel,1.035,730,4],[dark,1,734,5]]){
surface(100,16,(u,v)=>{let [q,f]=curve([[0,-1],[.89,-1],[.98,-.8],[1,-.3],[.978,0],[.9,.05],[0,0]],v);return beam(u,k*q,x+d*f)},m)}
function band4(k,x,d,m){tube(Array.from({length:97},(_,i)=>beam(i/96,k,x)),d,m,112)}
band4(real?1.02:1.09,728,3.2,black);band4(.985,736,2,chrome);band4(.864,740,6,steel)
let lens=mat(0x30363c,.44,.12,.65)
for(let [z,y,r] of [[0,815,26],[46,856,17],[-46,856,17]]){
rod([735,y,z],[743,y,z],r+2,black)
ring([744,y,z],r,2.1,chrome).rotation.y=pi/2
ball([744,y,z],7,r-2,r-2,z?chrome:lens)
if(z){ring([750,y,z],8,1.7,steel).rotation.y=pi/2;ball([752,y,z],2,5,5,led)}
else{ball([749,y,0],8,21,21,glass);ball([755,824,-7],2,2,4,steel)}}
for(let j=-1;j<=1;j++){
box([745,862,j*19],10,40,13,steel)
box([751,862,j*19],5,37,8,lens)
box([754,862,j*19],2,32,3.4,led)}
band4(.858,743,4,pipe)
tube(Array.from({length:85},(_,i)=>beam(.165+.67*i/84,.858,744)),4.65,led,100)
for(let j=0;j<154;j++){rod(beam(j/154,.818,748),beam(j/154,.894,748),.38,steel,.38,6)}
surface(112,22,(u,v)=>beam(u,v*(real?1:1.038),734+28*(1-v*v)),glass)
if(real)lamp36(lampStart36)

if(!real)for(let s of S){
shell([[681,739,108*s,0,0],[681,746,107*s,22,44],[675,771,119*s,27,42],[669,790,133*s,16,24],[666,796,133*s,0,0]],chrome,1)
rod([685,751,123*s],[704,751,123*s],6,pipe,6,6)}

let shields=real?winter36():[]
for(let s of S){
if(!real){
let shape=new T.Shape([[165,172],[294,184],[334,259],[350,411],[338,517],[195,585],[164,522]].map(([x,y])=>new T.Vector2(-s*x,y)))
let panel=mesh(new T.ExtrudeGeometry(shape,{depth:6,bevelSegments:3,bevelSize:4,bevelThickness:3}),rubber,[255,0,0]);panel.rotation.order='ZYX';panel.rotation.y=pi/2;panel.rotation.z=-.31;shields.push(panel)
for(let [z,y] of [[212,245],[298,256],[230,402],[312,398],[214,511]])shields.push(ball([267+.32*y,y,z*s],5,5,5,steel))
}
const pegStart36=scene.children.length


// Platforme pilot: u spre călcâi, v spre exterior
let metal18=mat(0xc8c6bf,.83,.26), tread18=mat(0x303033,.08,.72)
let point18=(u,v,h=0)=>[262-u,262-u*.095+h,s*(311+v)]
function plate18(poly,y,d,b,m,holes=[]){
 let path=arr=>arr.map(([u,v])=>new T.Vector2(-u,-s*v))
 let form=new T.Shape(path(poly))
 for(let hole of holes)form.holes.push(new T.Path(path(hole)))
 let o=cut(form,d,b,m,[262,262+y,s*311]);o.rotation.x=-pi/2
 let pos=o.geometry.attributes.position
 for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+.095*pos.getX(i))
 o.geometry.computeVertexNormals()
}
let rim18=[[1,2],[0,20],[1,48],[4,53],[22,68],[40,81],[54,89],[59,90],[111,78],[160,64],[163,60],[165,33],[164,2],[160,0],[6,0]]
let holes18=[[[59,82],[99,72],[84,62]],[[112,68],[155,57],[156,15],[100,53]]]
plate18(rim18,-11,10,1.3,chrome,holes18)
plate18(rim18,-1,1.4,.51,metal18,holes18)
let pad18=[[6,7],[6,46],[9,50],[30,67],[48,79],[53,79],[85,54],[114,32],[155,7]]
plate18(pad18,.5,1.7,.58,rubber)
for(let v=8.5;v<79;v+=2.35){
 let xs=[]
 for(let j=0;j<pad18.length;j++){
 let [x1,y1]=pad18[j],[x2,y2]=pad18[(j+1)%pad18.length]
 if((y1>v)!=(y2>v))xs.push(x1+(x2-x1)*(v-y1)/(y2-y1))}
 if(xs.length==2)rod(point18(Math.min(...xs)+.6,v,2.1),point18(Math.max(...xs)-.6,v,2.1),.83,tread18,.83,10)}
let arc18=t=>[10+118*t,5+82*t-20*t*t]
let band18=Array.from({length:32},(_,i)=>arc18(i/31))
plate18(band18.map(([x,y])=>[x,y-4]).concat(band18.slice().reverse().map(([x,y])=>[x,y+4])),.3,2.8,.65,metal18)
tube(band18.slice(1,-1).map(([x,y])=>point18(x,y,3.55)),.85,pipe,42)
plate18([[153,6],[159,10],[57,86],[51,81]],-2,2.9,.45,steel)
// Console de prindere și articulații
let p18=(x,y,z)=>[x,y,s*z]
rod(p18(237,219,168),p18(223,237,268),16,black)
box(p18(222,239,265),38,29,25,black)
for(let x of [205,237])box(p18(x,242,282),8,21,35,pipe)
rod(p18(197,242,287),p18(246,242,287),5,steel)
rod(p18(197,242,287),p18(202,242,287),8,steel,8,6)
rod(p18(221,242,297),p18(221,250,321),10,chrome)
for(let x of [211,231])box(p18(x,243,294),5,17,22,steel)
tube(Array.from({length:97},(_,i)=>p18(214+i*14/96,242+9*sin(i*pi/12),287+9*cos(i*pi/12))),1.65,steel,112)
rod(p18(228,248,206),p18(228,248,243),14,pipe)
rod(p18(228,248,242),p18(228,248,248),8,chrome,8,6)
if(real){
 // Pe motocicleta reală scărița stă mai sus și mai în spate, înclinată spre călcâi
 const m=new T.Matrix4().makeTranslation(205,350,0).multiply(new T.Matrix4().makeRotationZ(17.4*pi/180)).multiply(new T.Matrix4().makeTranslation(-262,-262,0))
 for(const o of scene.children.slice(pegStart36))o.applyMatrix4(m)
 if(s>0)brake36();else stand36()
}else if(s>0){
 tube([[228,248,238],[251,279,246],[289,307,292],[302,320,305],[314,339,306]],7,chrome)
 rod([316,342,298],[316,342,371],11,metal18,11,48)
 for(let sign of S)for(let k=0;k<16;k++)tube(Array.from({length:35},(_,i)=>{
 let t=i/34,f=2*pi*k/16+sign*t*5.8
 return [316+11*cos(f),342+11*sin(f),299+71*t]}),.33,steel,35)
}else{
 tube([[228,248,-239],[233,265,-245],[307,321,-287],[317,337,-288]],5,pipe)
 tube([[228,248,-238],[203,214,-240],[67,203,-242],[46,209,-232],[39,217,-198]],5,black)
 rod([317,337,-285],[317,337,-348],7.8,steel)
 for(let i=0;i<10;i++)rod([317,337,-290-i*5.5],[317,337,-294.5-i*5.5],11,rubber)
 for(let z of [286,345])rod([317,337,-z],[317,337,-z-3],9.5,chrome)
}





if(!real){
rod([-373,350,162*s],[-405,380,312*s],13,steel)
box([-410,386,303*s],83,14,49,chrome)
box([-410,395,303*s],75,6,40,rubber)
}
}


shell(real?[[520,690,0,0,0],[522,716,0,46,84],[528,754,0,58,88],[518,812,0,64,88],[504,858,0,0,0]]:[[556,686,0,0,0],[558,716,0,72,148],[570,754,0,103,156],[561,810,0,115,157],[544,851,0,0,0]],black,1)
if(!real)ball([144,640,0],262,105,129,black)
if(!real)for(let s of S){
tube([[102,717,139*s],[215,680,148*s],[324,682,137*s],[411,702,97*s]],17,black)
tube([[101,677,131*s],[107,579,146*s],[135,487,140*s],[154,367,145*s]],12,black)
tube([[-546,687,141*s],[-512,605,149*s],[-455,486,149*s],[-411,217,139*s]],18,black)

}
// Carterul stâng
if(!real){
shell([[-420,307,-132,0,0],[-381,301,-156,92,46],[-254,304,-158,96,55],[-155,306,-162,94,58],[-60,313,-168,95,58],[71,320,-155,113,62],[160,322,-148,119,65],[231,323,-137,81,48],[244,326,-125,0,0]],chrome,0,.49)
shell([[-389,339,-177,0,0],[-343,342,-184,61,42],[-241,339,-187,68,47],[-172,340,-195,72,49],[-112,338,-202,67,48],[-79,339,-203,34,32],[-78,341,-199,0,0]],chrome,0,.73)
tube([[-216,405,-196],[-216,395,-227],[-211,371,-235],[-209,335,-237],[-213,302,-233],[-204,278,-224],[-191,251,-214],[-182,221,-207],[-181,210,-190]],3.5,black)
for(let [x,y] of [[-321,245],[-152,246],[-69,375],[-254,392],[-43,273],[198,376],[2,407],[-106,395]]){rod([x,y,-193],[x,y,-225],10,chrome);rod([x,y,-225],[x,y,-229],6,pipe,6,6)}

for(let [z,r,m,d] of [[-170,116,chrome,114],[-214,115,chrome,101],[-232,101,steel,93],[-239,96,chrome,92],[-258,87,chrome,76],[-268,73,black,69],[-276,60,pipe,59],[-279,52,black,51],[-282,16,chrome,13],[-285,8,dark,8]]){
rod([128,316,z],[128,316,z-(z===-170?44:z===-214?19:z===-239?21:z===-258?12:z===-268?9:z===-279?3:6)],r,m,d,60)}
for(let [r,z,w] of [[112,-210,6],[92,-246,5],[74,-269,4],[51,-281,1.5],[21,-283,2]])ring([128,316,z],r,w,chrome)
for(let j=0;j<10;j++){let a=j*pi/5;for(let [r,z] of [[106,-225],[61,-277]]){let x=128+r*cos(a),y=316+r*sin(a);rod([x,y,z+13],[x,y,z-4],r>80?6:4,steel,undefined,6);rod([x,y,z-4],[x,y,z-5],2.2,black,2.2,6)}}

let service=label([-295,342,-236],100,49,c=>{c.fillStyle='#babcb9';c.fillRect(0,0,512,256);c.fillStyle='#151519';c.font='bold 54px Arial';c.fillText('SKR SUPERBIKES',12,72,490);c.fillRect(16,87,480,8);c.fillStyle='#f0cb2d';c.fillRect(110,146,265,54);c.fillStyle='black';c.font='bold 38px Arial';c.fillText('HYPERPRO',125,188)})
service.rotation.y=pi
}

for(let s of S){
{let stamp=label([634,535,s*149],86,21,c=>{c.fillStyle='#3a2369';c.fillRect(0,0,512,256);c.fillStyle='#fadb43';c.font='italic 900 152px Arial';c.fillText('HYPERPRO',6,186,501)})
if(real){wrap35(stamp,s);continue}
stamp.userData.fork=true;stamp.position.x=738;stamp.rotation.order='YXZ';stamp.rotation.y=s>0?0:pi;stamp.rotation.z=s*2.027
}
}
rod([71,1321,-211],[71,1362,-211],8,black);ball([71,1361,-211],12,12,12,pipe)











// Furca reală: tije drepte la 31,25°, cu axul de direcție la 60 mm în spatele lor (trail 124 mm).
// at35(t,d,z): t urcă pe tijă de la axul roții, d iese perpendicular spre față.
function at35(t,d,z){
 const q=31.25*pi/180
 return [ax-t*sin(q)+d*cos(q),ay+t*cos(q)+d*sin(q),z]
}
// Eticheta Hyperpro se înfășoară pe tubul superior, cu scrisul spre ghidon
function wrap35(mark,s){
 const g=new T.PlaneGeometry(86,21,1,8),pos=g.attributes.position
 for(let i=0;i<pos.count;i++){
  const f=pos.getY(i)/28.2
  pos.setXYZ(i,...at35(352+pos.getX(i),-s*28.2*sin(f),s*(133+28.2*cos(f))))
 }
 g.computeVertexNormals();mark.geometry=g;mark.position.set(0,0,0);mark.userData.fork=true
}
if(real){
 const satin=mat(0x17171a,.42,.44),low=510,high=745,start=scene.children.length
 const onFork=(o,t,d)=>{o.rotation.z=31.25*pi/180;o.position.set(...at35(t,d,0));return o}
 for(const s of S){
  const z=133*s,leg=(a,b,r,m,e=r,n=40)=>rod(at35(a,0,z),at35(b,0,z),r,m,e,n)
  // Picior cu axul roții, tijă cromată de 46 mm, manșon, tub superior
  leg(6,127,25.5,black,27);ball(at35(4,0,z),27,27,27,black)
  rod([ax,ay,z-26*s],[ax,ay,z+32*s],32,black);rod([ax,ay,z+32*s],[ax,ay,z+36*s],24,satin)
  rod([ax,ay,z+36*s],[ax,ay,z+43*s],14.5,steel,14.5,6);rod([ax,ay,z+43*s],[ax,ay,z+44*s],7.5,dark)
  leg(125,252,23,chrome)
  leg(249,253,31.4,black);leg(253,286,31,satin,29.6);leg(286,290,29.6,black,28)
  leg(290,high+23,27.8,satin);leg(high+23,high+28,27.8,steel,25);leg(high+28,high+35,18,steel,18,6);leg(high+35,high+36,8,pipe,8,6)
  // Jug inferior: capac cromat pe fiecare tijă și braț îngustat spre mijloc
  onFork(loft([[0,0,81*s,0,0],[0,0,81.5*s,27,15],[0,0,87*s,33,18.6],[0,0,149*s,33,18.6],[0,0,154.5*s,27,15],[0,0,155*s,0,0]],chrome,.42,2),low,14)
  onFork(loft([[0,0,84*s,0,0],[0,0,83*s,13,15],[3,0,60*s,11,11.5],[7,0,34*s,9,7.4],[9,0,14*s,7,5],[9,0,9*s,0,0]],chrome,.5,2),low,30)
  // Semnalizare cu inel LED și proiector suspendat sub ea
  const zs=201*s,zl=227*s
  rod(at35(low,8,152*s),[636,772,zs-13*s],8,black)
  rod([626,773,zs],[651,773,zs],14,black,18.6);ring([652,773,zs],17.4,1.9,black).rotation.y=pi/2
  ball([650,773,zs],5,11.5,11.5,steel);ring([653.5,773,zs],14,2.7,led).rotation.y=pi/2;ball([652,773,zs],5,11,11,glass)
  tube([at35(low-16,-6,140*s),[622,744,176*s],[632,740,206*s],[637,738,zl]],6,black,28)
  rod([637,741,zl],[637,714,zl],6.5,black)
  box([634,711,zl],20,5,46,black);for(const j of S)box([634,699,zl+j*22],20,28,4,black)
  rod([600,682,zl],[618,682,zl],25,black,32);rod([618,682,zl],[641,682,zl],32.5,black);for(const x of [606,613])ring([x,682,zl],x-576,1.7,pipe).rotation.y=pi/2
  rod([641,682,zl],[642,682,zl],30,dark);ring([642,682,zl],31.3,2.2,black).rotation.y=pi/2
  for(const [y,r] of [[695,11],[669,12]]){ring([643,y,zl],r,1.5,chrome).rotation.y=pi/2;ball([642,y,zl],6,r-1,r-1,lens)}
  for(const j of S)for(const y of [676,682,688])box([643,y,zl+j*21],2,4,6,steel)
  ball([642,682,zl],8,30,30,glass)
  tube([at35(600,-34,z-14*s),at35(430,-37,z-8*s),at35(230,-35,z-16*s),at35(120,-40,z-26*s),[ax-131,ay+68,z-24*s]],4.2,rubber,44)
  for(const j of S)rod([ax-111+18*j,ay+41+38*j,z-37*s],[ax-111+18*j,ay+41+38*j,z-12*s],9,steel,9,6)
 }
 onFork(loft([[0,0,-152,0,0],[0,0,-150,27,14],[0,0,-133,33,16],[-4,0,-92,30,15],[-18,0,-42,38,15],[-24,0,0,47,15.5],[-18,0,42,38,15],[-4,0,92,30,15],[0,0,133,33,16],[0,0,150,27,14],[0,0,152,0,0]],black,.5,2),low,-12)
 for(const o of scene.children.slice(start))o.userData.fork=true
 // Coloana de direcție și jugul superior
 const stem=(a,b,r,m,n=40)=>rod(at35(a,-60,0),at35(b,-60,0),r,m,r,n)
 stem(low+18,low+26,40,satin);stem(low+26,high-24,34,black,48);stem(high-24,high-15,40,satin)
 stem(high+12,high+17,22,pipe);stem(high+17,high+27,17,chrome,6);stem(high+27,high+28,9,steel)
 const yoke=new T.Shape()
 yoke.moveTo(-18,0);yoke.bezierCurveTo(-18,50,0,72,20,98);yoke.bezierCurveTo(42,120,42,173,0,173);yoke.bezierCurveTo(-36,173,-44,142,-40,118);yoke.bezierCurveTo(-48,84,-98,64,-98,0)
 yoke.bezierCurveTo(-98,-64,-48,-84,-40,-118);yoke.bezierCurveTo(-44,-142,-36,-173,0,-173);yoke.bezierCurveTo(42,-173,42,-120,20,-98);yoke.bezierCurveTo(0,-72,-18,-50,-18,0)
 const plate=cut(yoke,18,3,steel,at35(high-9,0,0));plate.rotation.order='ZYX';plate.rotation.x=-pi/2;plate.rotation.z=31.25*pi/180
 // Distanțierele pleacă din jug și aduc ghidonul spre pilot
 for(const s of S){
  const w=56*s
  rod(at35(high+12,-34,w),at35(high+22,-34,w),21,black)
  tube([at35(high+14,-34,w),at35(high+50,-34,w),[430,1004,w],[372,1034,w],[312,1058,w],[252,1080,w]],14,paint,64)
 }
}
// Grupare după material
scene.updateMatrixWorld()
batch27(undefined);batch27(undefined,true);batch27(0)
if(real)for(const k of [0,1])batch27(undefined,false,k)
function batch27(wheel,fork=false,tank){
 const letters=new Set(glyphs.values())
 for(let m of new Set(scene.children.filter(o=>o.isMesh&&!!o.userData.fork===fork&&o.userData.wheel===wheel&&o.userData.tank===tank&&(!o.material.transparent||letters.has(o.material))).map(o=>o.material))){
 let arr=scene.children.filter(o=>!o.userData.livery&&!!o.userData.fork===fork&&o.userData.wheel===wheel&&o.userData.tank===tank&&o.material===m&&!backParts.includes(o)&&!shields.includes(o)&&!lit.includes(o)&&!unlit.includes(o)&&(!m.map||letters.has(m)))
 if(arr.length<2)continue
 let nv=0,ni=0
 for(let o of arr){let g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
 let uv=m.map?new Float32Array(2*nv):null;let pos=new Float32Array(3*nv),norm=new Float32Array(3*nv),idx=new Uint32Array(ni),i=0,j=0
 for(let o of arr){let g=o.geometry;g.applyMatrix4(o.matrixWorld);pos.set(g.attributes.position.array,i*3);norm.set(g.attributes.normal.array,i*3);if(uv)uv.set(g.attributes.uv.array,i*2)
 for(let k=0;k<(g.index?g.index.count:g.attributes.position.count);k++)idx[j++]=i+(g.index?g.index.array[k]:k)
 i+=g.attributes.position.count;scene.remove(o);g.dispose()}
 let g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(norm,3));g.setIndex(new T.BufferAttribute(idx,1));if(uv)g.setAttribute("uv",new T.BufferAttribute(uv,2));Object.assign(mesh(g,m).userData,{wheel,fork,tank})
 }
}
for(let o of scene.children)if(o.isMesh&&!o.material.transparent){o.castShadow=true;o.receiveShadow=true}

covers.length=0
return {real,buildWheel27,buildFender27,batch27,backParts,shields,lit,unlit,screens:[shortScreen,tallScreen,lowScreen],made:new Set([0]),
 tanks:real?[0,1].map(k=>scene.children.slice(first35).filter(o=>o.userData.tank===k)):[],
 poses:scene.children.slice(first35).map(o=>[o,o.position.clone(),o.quaternion.clone()]),
 axle:V(ax,ay,0),pivot:real?V(...at35(716,0,0)):V(546,926,0),rear:V(-840,333,0),rearRadius:rearR}
}
const bikes35=[]
let bike35=bikes35[0]=build35(true)
let shadow=texture(256,256,c=>{let g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'black');g.addColorStop(.55,'rgba(0,0,0,.4)');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,256,256)})
for(let [x,w,h,o] of [[-282,3870,1430,.32],[-680,2620,950,.31],[0,1940,650,.38],[-840,728,436,.85],[840,613,261,.87]])mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadow,opacity:o,transparent:true,depthWrite:false}),[x,0,0]).rotation.x=-pi/2
const $=s=>document.getElementById(s),buttons=[...document.querySelectorAll('[data-pose]')].sort((a,b)=>a.dataset.pose-b.dataset.pose)
// Ce este montat pe motocicleta din scenă. Pe cea reală deflectoarele stau scoase, ca în filmări, iar proiectul le are montate.
const worn35={pad:true,guard:[false,true],tank:0}
let ignition=true
function wear36(){
 const {real,backParts,shields,lit,unlit,tanks}=bike35,guard=worn35.guard[Number(!real)]
 for(const o of tanks.flat())o.visible=o.userData.tank===worn35.tank
 for(const o of backParts)o.visible=worn35.pad
 for(const o of shields)o.visible=guard
 for(const [list,on] of [[lit,ignition],[unlit,!ignition]])for(const o of list)o.visible=on&&(o.userData.tank??worn35.tank)===worn35.tank
 for(const [id,on] of [['pad',worn35.pad],['guard',guard],['dash',ignition]])$(id).setAttribute('aria-pressed',String(on))
 // Ieșirea evacuării motocicletei reale nu se vede în filmări, deci nu are buton
 $('tankset36').hidden=!real;document.querySelector('[data-detail="16"]').hidden=real
 picks36.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===worn35.tank)))
 shadowMap21=null;key.shadow.needsUpdate=true;dirty=true
}
const picks36=[...$('tanks36').children]
picks36.forEach((el,i)=>el.onclick=()=>{worn35.tank=i;wear36()})
$('pad').onclick=()=>{worn35.pad=!worn35.pad;wear36()}
$('guard').onclick=()=>{const own=Number(!bike35.real);worn35.guard[own]=!worn35.guard[own];wear36()}
$('dash').onclick=()=>{ignition=!ignition;wear36()}
{let active=true
$('lamp').onclick=()=>{active=!active;$('lamp').setAttribute('aria-pressed',String(active))
led.color.set(active?0xf0faff:0x55575a);strip.color.set(active?0xff2610:0x4d1014);edgeRed.color.set(active?0xff9473:0x78101a)
shadowMap21=null;key.shadow.needsUpdate=true;dirty=true}}
let wi=0
const winds20=[...$('winds').children];function setWind(i){wi=i;bike35.screens.forEach((group,j)=>group.forEach(o=>o.visible=j===wi));winds20.forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.w===wi)));shadowMap21=null;key.shadow.needsUpdate=true;dirty=true}
$('bat').onclick=()=>{go(.86,.119,5);stop();goal.set(498,1040,0);Z=innerWidth<980?1.12:1.04}
let details7=[[-1.57,.14,220,1170,0,2,.81],[-1.97,.31,82,1081,-114,4,2.45],[.76,.17,415,337,0,3,1.08],[.12,.12,819,374,0,3,.85],[-2.15,.22,-675,905,0,4,1.21],

[-1.57,1.055,38,870,0,3,.74],[-.15,.22,60,828,0,3,.72],
[.61,.62,-505,713,0,3,.84],
[-1.89,.83,-1205,512,0,2,.88],
[-1.71,.16,220,1128,-250,4,1.04],
[-1.39,.12,33,1201,289,4,2.1],
[-.46,.17,163,548,212,4,1.01],
[2.71,.19,80,532,-196,4,1.01],
[3.29,.135,17,142,-325,4,.93],
[-1.57,.72,-1650,366,0,4,1.48],[-.24,-.536,-875,233,268,5,.75],[-.48,-.29,-1650,193,172,5,.8],[-.17,1.05,208,284,337,5,.71],[3.32,1.05,208,284,-337,5,.71]]
// Piesele care stau în alt loc pe motocicleta reală
const details36={1:[-1.97,.31,114,1145,-116,4,2.45],9:[-1.71,.16,255,1150,-300,4,1.04],10:[-1.39,.12,114,1302,281,4,2.1],12:[2.71,.19,125,545,-205,4,1.01],15:[-.36,.06,-560,345,285,4,.86],17:[-.17,1.05,147,355,337,5,.71],18:[3.32,1.05,147,355,-337,5,.71]}
function detail20(i){
let [aa,bb,x,y,w,f,k]=bike35.real&&details36[i]||details7[i];go(aa,bb);goal.set(x,y,w);Z=k;F=f;}
let sunny=true,place19=0
let center=V(-333,730,0),goal=center.clone(),focus=0,F=0
let a=.72,b=.125,z=1,A=a,B=b,Z=z,auto=true,points=new Map,pan=0,px=0,dirty=true,last=0

let index10=0
const axis28=V(0,0,1)
const front28=bike35.axle.clone()
const contact28=scene.children.find(o=>o.material?.map===shadow&&o.position.x===840)
function spec28(){
 const cfg=wheels10[index10],en=document.documentElement.lang==='en'
 const num=x=>String(x).replace('.',en?'.':',')
 const delta=Math.round((cfg.radius-wheels10[0].radius)*20)/10
 const rake=bike35.real?num(31.25+cfg.rake)+'°':cfg.rake?'+3°':en?'Stock':'Standard'
 $('spec10').textContent=cfg.inch+' × '+num(cfg.width)+'″  ·  '+cfg.size+'  ·  Ø '+num((cfg.radius*2).toFixed(1))+' mm'
 $('avon29').hidden=!cfg.avon
 $('compare28').textContent=(en?'vs. stock':'față de standard')+'  '+(delta>0?'+':'')+num(delta)+' mm   ·   Rake '+rake
}

function choose10(i){
 const {poses,made,axle:axle28,pivot:pivot28,rear:rear28,rearRadius}=bike35
 if(!made.has(i)){
  bike35.buildWheel27(wheels10[i]);bike35.buildFender27(wheels10[i]);scene.updateMatrixWorld(true);bike35.batch27(i)
  for(const o of scene.children)if(o.userData.wheel===i){
   o.castShadow=o.receiveShadow=!o.material.transparent
   poses.push([o,o.position.clone(),o.quaternion.clone()])
  }
  made.add(i)
 }
 // Rotate the rigid front assembly about the top of the fork, then solve
 // chassis pitch about the rear axle with both nominal tyres on y = 0.
 const cfg=wheels10[i],rake=new T.Quaternion().setFromAxisAngle(axis28,cfg.rake*pi/180)
 const span=axle28.clone().sub(pivot28).applyQuaternion(rake).add(pivot28).sub(rear28)
 const pitch=Math.asin((cfg.radius-rearRadius)/span.length())-Math.atan2(span.y,span.x)
 const turn=new T.Quaternion().setFromAxisAngle(axis28,pitch)
 index10=i
 const ground=V(rear28.x,rearRadius,0)
 for(const [o,p,q] of poses){
  const wheel=o.userData.wheel!==undefined
  if(wheel)o.visible=o.userData.wheel===i
  o.position.copy(p);o.quaternion.copy(q)
  if(o.userData.fork||wheel){
   o.position.sub(pivot28).applyQuaternion(rake).add(pivot28)
   o.quaternion.premultiply(rake)
  }
  o.position.sub(rear28).applyQuaternion(turn).add(ground)
  o.quaternion.premultiply(turn)
 }
 front28.copy(span).applyQuaternion(turn).add(ground)
 contact28.position.x=front28.x;contact28.scale.y=cfg.mm/130
 if(F===2&&goal.z===0&&goal.x>800)goal.copy(front28)
;[...$('wheels').children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))



 spec28()
 shadowMap21=null;key.shadow.needsUpdate=true
 if(r.invalidate)r.invalidate()
 dirty=true
}
;[...$('wheels').children].forEach((el,i)=>el.onclick=()=>choose10(i))
choose10(0)

function stop(){if(auto){A=a;B=b;dirty=true}flight22=null;auto=false;syncPlay();highlight(null)}
function go(x,y,i){stop(i);A=a+Math.atan2(sin(x-a),cos(x-a));B=y;Z=i===0||i===2?1.085:i===9?1.08:i===5?1.24:i===7?1.32:1;F=i===8?4:i>=9?2:i===5?1:i===6?2:i===7?3:0;goal.set(...(i===8?[742,826,0]:i===9?front28.toArray():i===10?[0,445,-165]:i===11?[-370,322,225]:F===3?[123,1093,0]:F===1?[211,1160,0]:F===2?[86,457,145]:[-333,730,0]));pan=px=0;dirty=true;flight22=calm22?null:{a,b,z,focus,c:center.clone(),time:0,length:Math.min(3.2,.72+Math.max(abs(a-A),abs(b-B))*.88)};if(calm22){a=A;b=B;focus=F;z=Z;center.copy(goal)}}
buttons.forEach((el,i)=>el.onclick=()=>go([pi/2,0,-pi/2,pi,0,-pi/2,.27,-pi/2,pi/2,.25,pi-.16,-.16][i],[.075,.012,.53,.012,1.56,.285,.13,.43,.025,.11,.11,.14][i],i))
$('reset').onclick=()=>{setPanel(null);go(.72,.125)};$('play').onclick=()=>{setPanel(null);if(auto)return stop();go(a,b);if(focus<.01){flight22=null;B=b;Z=z}auto=true;syncPlay()}
function zoom(k){flight22=null;Z=Math.min(5,Math.max(.7,Z*k));dirty=true;if(Z<=1)pan=px=0}
$('plus').onclick=()=>zoom(1.23);$('minus').onclick=()=>zoom(1/1.23)
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014))}
canvas.ondblclick=$('reset').onclick;canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);stop();points.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>{points.delete(e.pointerId);dirty=true}
canvas.onpointermove=e=>{let old=points.get(e.pointerId);if(!old)return;let dx=e.clientX-old.clientX,dy=e.clientY-old.clientY
if(points.size===2||e.buttons===2||e.shiftKey){if(points.size===2){let p=[...points.values()].find(p=>p.pointerId!==e.pointerId),d=v=>Math.hypot(p.clientX-v.clientX,p.clientY-v.clientY);zoom((d(e)+1)/(d(old)+1));dx/=2;dy/=2}
let f=cam.position.distanceTo(center)*.46/(canvas.clientHeight*z);pan+=dy*f;px-=dx*f}
else{A-=dx*.0046;B=Math.min(1.56,Math.max(-.57,B+dy*.0042))}points.set(e.pointerId,e);dirty=true}
function resize(){let st=$('stage');let w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;viewH27=h;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();dirty=true}
onresize=resize;resize()
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost27=true})
canvas.addEventListener('webglcontextrestored',()=>{lost27=false;key.shadow.needsUpdate=true;dirty=true;resize()})
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true;samples27=total27=0})
canvas.onpointercancel=canvas.onlostpointercapture
let spin22=0,flight22=null,moving22=false,baseRatio22=Math.min(2,devicePixelRatio)
const calm22=matchMedia('(prefers-reduced-motion: reduce)').matches
function frame(t){requestAnimationFrame(frame);if(document.hidden||lost27)return;let dt=Math.max(.001,Math.min(.066,(t-last)*.001));last=t
 if(auto){spin22+=((calm22?.072:.122)-spin22)*(1-Math.exp(-dt*2.7));A+=dt*spin22}
 else spin22=0

if(!dirty&&!moving22&&!prevMove27&&!flight22&&!auto&&abs(a-A)+abs(b-B)+abs(z-Z)+abs(focus-F)+center.distanceTo(goal)<.00015)return;dirty=false
let k=1-Math.exp(-dt*(points.size?17:10))
if(flight22){
 let p=flight22,u=Math.min(1,(p.time+=dt)/p.length),v=u*u*u*(10+u*(6*u-15))
 a=p.a+(A-p.a)*v;b=p.b+(B-p.b)*v;z=p.z+(Z-p.z)*v
 center.lerpVectors(p.c,goal,v);focus=p.focus+(F-p.focus)*v
 if(u===1)flight22=null
}else{a+=(A-a)*k;b+=(B-b)*k;z+=(Z-z)*k
center.lerp(goal,k);focus+=(F-focus)*k}
let D=0,ca=cos(a),sa=sin(a),cb=cos(b),sb=sin(b)
for(let i=0;i<orbit27.length;i+=3){let x=orbit27[i],y=orbit27[i+1],w=orbit27[i+2]
let side=x*ca-w*sa,along=x*sa+w*ca,up=y*cb-along*sb,depth=along*cb+y*sb
D=Math.max(D,depth+4.34*Math.max(abs(side)/(.87*cam.aspect),abs(up)/(innerHeight<500?.65:innerWidth<980?.66:.72)))
}
D=Math.max(4900,D)
if(place19)D=Math.max(5570,330+4.34*1680/((cam.aspect<.75?.932:.87)*cam.aspect))
let detail=Math.max(innerWidth<980?3420:2850,3370/cam.aspect)
D=T.MathUtils.lerp(D,detail,Math.min(1,focus));D=T.MathUtils.lerp(D,Math.max(innerWidth<980?1830:1600,1360/cam.aspect),T.MathUtils.clamp(focus-2,0,1));D=T.MathUtils.lerp(D,Math.max(980,1290/cam.aspect),T.MathUtils.clamp(focus-3,0,1))
D=T.MathUtils.lerp(D,470,Math.max(0,focus-4));let target=center.clone().add(V(px*ca-pan*sa*sb,pan*cb,-px*sa-pan*ca*sb))
cam.zoom=z*T.MathUtils.lerp(1,Math.min(1,cam.aspect/.95),Math.max(0,focus-4))*(1+Math.min(1,focus)*.16);if(place19){
 let dist=Math.min(D,3650)
 target.y=Math.max(55,Math.min(2250,target.y))
 let radial=Math.hypot(target.x+333,target.z)
 if(radial>2140){target.x=(target.x+333)*2140/radial-333;target.z*=2140/radial}
 if(sb>0&&place19===2)dist=Math.min(dist,(4440-target.y)/sb)
 
 cam.zoom*=dist/D*(1-.056*Math.max(0,1-focus));D=dist
}
cam.near=place19===2?36:40;cam.far=place19===1?80000:Math.max(16500,D+4000);cam.updateProjectionMatrix();cam.position.copy(target).addScaledVector(V(sin(a)*cos(b),sin(b),cos(a)*cos(b)),D);if(place19)cam.position.y=Math.max(68,cam.position.y);cam.lookAt(target)
moving22=!!(auto||flight22||abs(a-A)+abs(b-B)+abs(z-Z)+abs(focus-F)+center.distanceTo(goal)>.001)
if(r.shadowMap){
 const limit=Math.min(baseRatio22,Math.sqrt((small27?2150000:4800000)/Math.max(1,cam.aspect*viewH27**2)))
 let desired=limit
 if(moving22){
  if(!prevMove27){samples27=total27=0;scale27=Math.min(limit,small27?1.5:1.75)}
  if(dt>.003&&samples27++>=5)total27+=dt
  if(samples27>=40){
   const ms=total27*1000/(samples27-5)
   if(ms>25)scale27=Math.max(.85,scale27*.84)
   else if(ms<17.8)scale27=Math.min(limit,scale27+.125)
   samples27=total27=0
  }
  desired=Math.min(limit,scale27)
 }
 prevMove27=moving22
 if(Math.abs(r.getPixelRatio()-desired)>.025)r.setPixelRatio(desired)
}
draw21(moving22)
r.render(scene,cam)}
// Volumul motocicletelor construite până acum, pentru distanța camerei și lumina care face umbre
let bins=new Map,bounds=[],orbit27
function fit35(){
scene.updateMatrixWorld()
for(const [o] of bike35.poses){
let pos=o.geometry.attributes.position
for(let i=0;i<pos.count;i+=Math.max(1,Math.floor(pos.count/14000))){
let p=V().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld)
let x=p.x+333,y=p.y-730,w=p.z,ix=Math.round(x/100)*100000+Math.round(y/100)*100+Math.round(w/100)
let bin=bins.get(ix)
if(!bin){bin=[x,y,w,x,y,w];bins.set(ix,bin)}
bin[0]=Math.min(bin[0],x);bin[1]=Math.min(bin[1],y);bin[2]=Math.min(bin[2],w);bin[3]=Math.max(bin[3],x);bin[4]=Math.max(bin[4],y);bin[5]=Math.max(bin[5],w)}}
bounds=[]
for(let bin of bins.values())for(let j of [0,3])for(let k of [1,4])for(let l of [2,5])bounds.push([bin[j],bin[k],bin[l]])
orbit27=new Float32Array(bounds.flat())
}
fit35()
let hemi19=scene.children.find(o=>o.isHemisphereLight)
let accent19=new T.DirectionalLight(0xffaa52,0);accent19.position.set(-2100,1400,-1200);scene.add(accent19)
let shadow19
if(r.shadowMap){
 shadow19=new T.Mesh(new T.PlaneGeometry(9000,9000),new T.ShadowMaterial({opacity:.45,depthWrite:false}))
 shadow19.renderOrder=-2;shadow19.rotation.x=-pi/2;shadow19.position.y=-3;shadow19.receiveShadow=true;scene.add(shadow19)
}
let maps19=[]
// Coordinates in mm. Same view and projection matrices for the motorcycle and environment.
const layer21=$('world21'),ctx21=layer21.getContext('2d',{alpha:false})
const places21=[null,{radius:5260,height:1115,horizon:.5,offset:.5,ceiling:1e6},{radius:6450,height:1260,horizon:.5,offset:.5,ceiling:4560}]
let raster21
function lightShadow21(){
 // Project solid bike geometry once per setup for devices without WebGL
 scene.updateMatrixWorld()
 let mask=new Uint8Array(768*512)
 for(let o of scene.children){
  if(!o.isMesh||!o.visible||o.material.transparent)continue
  let g=o.geometry,at=g.attributes.position,ind=g.index,m=o.matrixWorld.elements,xy=new Float32Array(at.count*2)
  let dx=key.position.x/key.position.y,dz=key.position.z/key.position.y
  for(let i=0;i<at.count;i++){
   let x=at.getX(i),y=at.getY(i),z=at.getZ(i),Y=m[1]*x+m[5]*y+m[9]*z+m[13]
   xy[i*2]=(m[0]*x+m[4]*y+m[8]*z+m[12]-dx*Y)/6+420
   xy[i*2+1]=(m[2]*x+m[6]*y+m[10]*z+m[14]-dz*Y)/6+300
  }
  for(let i=0,n=ind?ind.count:at.count;i<n;i+=3){
   let a=2*(ind?ind.getX(i):i),b=2*(ind?ind.getX(i+1):i+1),c=2*(ind?ind.getX(i+2):i+2)
   let x=xy[a],y=xy[a+1],x1=xy[b],y1=xy[b+1],x2=xy[c],y2=xy[c+1]
   let t=Math.ceil(Math.min(y,y1,y2)),bt=Math.floor(Math.max(y,y1,y2)),l=Math.ceil(Math.min(x,x1,x2)),rt=Math.floor(Math.max(x,x1,x2))
   let A=x1-x,B=y1-y,C=x2-x,D=y2-y,det=A*D-B*C
   if(!det)continue
   for(let Y=t;Y<=bt;Y++)for(let X=l;X<=rt;X++){
    let u=((X-x)*D-(Y-y)*C)/det,v=((Y-y)*A-(X-x)*B)/det
    if(X>=0&&X<768&&Y>=0&&Y<512&&u>=0&&v>=0&&u+v<=1)mask[768*Y+X]=255
   }
  }
 }
 for(let step of [1,768,1,768]){
  let tmp=mask.slice()
  for(let j=step;j<mask.length-step;j++)mask[j]=(tmp[j-step]+2*tmp[j]+tmp[j+step])/4
 }
 return mask
}
const sets22=[null,new T.Group(),new T.Group()],assets22={},ready22=[true,false,false]
const angle22=.72
function art22(w,h,draw){
 let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return c
}
function panel22(group,im,pos,W,H,yaw=0,tilt=0,cut=false){
 let m=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false})
 if(typeof im==='number')m.color.setHex(im)
 else{
  let tx=im.tex22
  if(!tx){tx=im.tex22=new T.CanvasTexture(im);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=small27?4:8}
  m.map=tx;if(cut){m.alphaTest=.42;m.alphaToCoverage=true}
 }
 let obj=new T.Mesh(new T.PlaneGeometry(W,H),m)
 obj.position.set(...pos);obj.rotation.set(tilt,yaw,0,'YXZ')
 obj.userData.im=im;group.add(obj);return obj
}
function block22(G,x,y,z,w,h,d,c,side=0x252326,top=0x383436){
 panel22(G,c,[x,y,z+d/2],w,h)
 panel22(G,side,[x,y,z-d/2],w,h,pi)
 for(let s of [-1,1])panel22(G,side,[x+s*w/2,y,z],d,h,s*pi/2)
 panel22(G,top,[x,y+h/2,z],w,d,0,-pi/2)
 panel22(G,side,[x,y-h/2,z],w,d,0,pi/2)
}
function sign22(g){
 g.translate(6,5)
 g.beginPath();g.moveTo(24,62);g.lineTo(86,3);g.quadraticCurveTo(174,35,250,3);g.quadraticCurveTo(332,36,410,3);g.lineTo(475,62);g.bezierCurveTo(384,194,595,311,381,420);g.quadraticCurveTo(276,443,250,480);g.quadraticCurveTo(205,441,120,420);g.bezierCurveTo(-84,318,114,208,24,62)
 g.closePath();g.fillStyle='#fffae6';g.fill();g.strokeStyle='#231e19';g.lineWidth=11;g.stroke()
 g.textAlign='center';g.fillStyle='#201b18';g.font='900 83px sans-serif';g.fillText('US',250,105);g.fillRect(72,119,350,8)
 g.font='bold 73px sans-serif';g.fillText('ROUTE',250,207)
 g.font='900 230px sans-serif';g.fillText('66',250,395)
}
function pump22(g){
 function rect(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 let grad=g.createLinearGradient(0,0,400,0)
 for(let [t,c] of [[0,'#65110c'],[.11,'#cc2011'],[.16,'#ff5535'],[.22,'#cd2514'],[.83,'#b41708'],[1,'#4c1515']])grad.addColorStop(t,c)
 rect(32,0,336,1024,65,grad);rect(14,942,373,82,13,'#591e18')
 rect(12,905,375,49,6,'#b92b17');rect(45,434,311,14,6,'#d49160')
 rect(75,95,250,256,26,'#d2c8a9');rect(82,104,235,239,23,'#262021');rect(92,114,215,217,20,'#fff1c9')
 g.textAlign='center';g.fillStyle='#161316';g.font='bold 27px sans-serif';g.fillText('GALLONS',200,156)
 for(let j=0;j<2;j++){g.fillStyle='#2d211f';g.fillRect(112,172+j*83,175,48);g.fillStyle='white';g.font='bold 36px monospace';g.fillText(j?'00.00':'10.52',200,209+j*83)}
 g.save();g.translate(86,514);g.scale(.44,.44);sign22(g);g.restore()
}
function setup22(i){
 let G=sets22[i],a=assets22
 G.position.x=-333;G.rotation.y=i===2?.335:angle22
 if(i===2){
  let L=5850,H=4600
  for(let [img,rot] of [[a.wallA,0],[a.wallB,pi/2],[a.wallC,pi],[a.wallD,-pi/2]]){
   panel22(G,img,[-L*sin(rot),H/2,-L*cos(rot)],2*L+8,H+12,rot)
  }
  panel22(G,a.concrete,[0,-6,0],11710,11710,0,-pi/2)
  let roof=art22(1200,1200,g=>{
   g.fillStyle='#211e21';g.fillRect(0,0,1200,1200)
   for(let j=0;j<1200;j+=15){g.fillStyle='#131317';g.fillRect(j,0,5,1200);g.fillStyle='#3c3430';g.fillRect(j+5,0,2,1200)}
   for(let j of [170,455,745,1030])for(let x of [300,900]){
    let glow=g.createRadialGradient(x,j,5,x,j,225);glow.addColorStop(0,'#efa56a66');glow.addColorStop(1,'#efa56a00');g.fillStyle=glow;g.fillRect(x-225,j-225,450,450)
   }
  })
  panel22(G,roof,[0,4600,0],11720,11720,0,pi/2)
  for(let x of [-5700,5700])for(let z of [-5700,5700])block22(G,x,2260,z,205,4520,205,0x302a25,0x171719)
  for(let z of [-4200,-1400,1400,4200]){
   block22(G,0,4450,z,11600,240,115,0x36302a,0x151416)
   for(let x of [-2900,2900]){
    block22(G,x,4270,z,2160,124,236,0x383536)
    panel22(G,0xffeed3,[x,4204,z],2070,202,0,pi/2)
   }
  }
  // Tubular columns with contrasting yellow footing in front of the work bays
  for(let x of [-4850,4850])for(let z of [-3900,3900]){
   block22(G,x,2200,z,142,4400,142,0x474037,0x232424)
   block22(G,x,250,z,176,500,174,0xb97128,0x835126)
   block22(G,x,52,z,278,104,275,0x292728)
  }
 }else{
    let scrub=art22(240,160,g=>{
   let seed=873,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   for(let j=0;j<380;j++){
    let t=(rand()-.5)*pi*.86,h=rand()*110+12,x=120+sin(t)*h,y=157-cos(t)*h
    g.strokeStyle=['#694323','#806331','#544b23','#574c2c','#a27c38'][j%5];g.lineWidth=2;g.beginPath();g.moveTo(120,159);g.lineTo(x,y);g.stroke()
    for(let i=0;i<9;i++){
     g.fillStyle=['#7b723c','#504824','#8d7837','#997945','#bc9953'][i%5]
     g.fillRect(x+rand()*19-10,y+rand()*24-12,rand()*6+2,rand()*6+2)
    }
   }
  })
  let seed=232,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  let sand=art22(768,768,g=>{
   g.drawImage(a.desert,0,622,2172,95,0,0,768,768)
   g.fillStyle='#bc8b6399';g.fillRect(0,0,768,768)
  })
  for(let j=0;j<4;j++){
   let rot=pi/2*j
   panel22(G,sand,[-30550*sin(rot),-16,-30550*cos(rot)],j%2?30000:92100,31100,rot,-pi/2)
   for(let k=0;k<36;k++){
    let x=rand()*35400-17700,z=-15300-rand()*4000,w=rand()*1800+500
    if(j%2===0&&x>4800&&x<15400)continue
    panel22(G,scrub,[x*cos(rot)+z*sin(rot),w/3-64,-x*sin(rot)+z*cos(rot)],w,w*.7,rot,0,true)
   }
  }
  let wires=art22(1700,256,g=>{
   for(let x of [30,110]){
    g.strokeStyle='#312720';g.lineWidth=3.2;g.beginPath();g.moveTo(0,x);g.quadraticCurveTo(850,x+175,1700,x);g.stroke()
   }
  })
  for(let z=-33000;z<33000;z+=11000)panel22(G,wires,[14370,5030,z+5500],11000,910,pi/2,0,true)
  let sky=art22(1024,1024,g=>{let l=g.createLinearGradient(0,0,0,1024);l.addColorStop(0,'#1867a8');l.addColorStop(1,'#a2d5ee');g.fillStyle=l;g.fillRect(0,0,1024,1024)})
  for(let j=0;j<4;j++){
   let rot=pi/2*j
   let far=art22(2172,860,g=>{
    g.fillStyle="#174788";g.fillRect(0,0,2172,860)
    g.save();if(j%2){g.translate(2172,0);g.scale(-1,1)}
    g.drawImage(a.desert,0,119,2172,724);g.restore()
    let haze=g.createLinearGradient(0,119,0,280);haze.addColorStop(0,'#1c5fa6');haze.addColorStop(1,'#1c5fa600');g.fillStyle=haze;g.fillRect(0,119,2172,161)
    let l=g.createLinearGradient(0,0,0,465);l.addColorStop(0,'#174788');l.addColorStop(.26,'#1c5fa6');l.addColorStop(.49,'#246ebaac');l.addColorStop(.75,'#2976bf33');l.addColorStop(1,'#2976bf00');g.fillStyle=l;g.fillRect(0,0,2172,465)
   })
   panel22(G,far,[-46000*sin(rot),9050,-46000*cos(rot)],92010,35700,rot)
  }
  panel22(G,0x174788,[0,26750,0],92100,92100,0,pi/2)
  panel22(G,0xb3855b,[0,-24,0],92100,92100,0,-pi/2)
  let lot=art22(a.asphalt.width,a.asphalt.height,g=>{
   let f=a.asphalt.width/30200
   g.drawImage(a.asphalt,0,0);g.translate(a.asphalt.width/2,a.asphalt.height/2);g.scale(f,f)
   g.fillStyle='rgba(39,27,24,.54)'
   function shade(x,z,w,h){
    g.beginPath();g.moveTo(x,z);g.lineTo(x+w,z);g.lineTo(x+w-h*.71,z-h*.17);g.lineTo(x-h*.71,z-h*.17);g.fill()
   }
   shade(-10450,-12500,14350,3600);shade(-4450,-7910,5190,112);shade(-4450,-7910,620,1130)
   for(let x of [-3620,-130])shade(x-250,-8180,510,1900)
   shade(3927,-7170,66,2010);shade(1900,-7490,1100,1000)
   for(let z of [-11000,0,11000])shade(14380,z,112,5720)
   g.fillStyle='#2e292533';g.fillRect(-10450,-12630,14650,410)
  })
  a.asphalt=lot
  panel22(G,a.asphalt,[0,-6,0],30200,30200,0,-pi/2)
  let face=art22(2172,724,g=>{
   g.drawImage(a.station,0,0)
   let p=g.getImageData(0,0,2172,724)
   for(let x=0;x<2172;x++)for(let y=0;y<328;y++){
    let j=(y*2172+x)*4,d=p.data
    if(d[j+2]>d[j]+21&&d[j+2]>d[j+1]+7||x<12||x>2150)d[j+3]=0
    else if(y>25)break
   }
   g.putImageData(p,0,0)
  })
  panel22(G,face,[-2990,2450,-12600],15500,5120,0,0,true)
  let pump=art22(400,1024,pump22)
  let globe=art22(310,310,g=>{g.fillStyle='#ffecc7';g.beginPath();g.arc(155,155,150,0,2*pi);g.fill();g.lineWidth=9;g.strokeStyle='#a51e12';g.stroke();g.font='bold 114px sans-serif';g.fillStyle='#bd2317';g.textAlign='center';g.fillText('GAS',155,194)})
  block22(G,-1840,70,-8350,5320,140,1100,0x9e4735,0xa34b37,0xe3c4a4)
  for(let x of [-3620,-130]){
   block22(G,x,887,-8380,478,1490,425,0x871d10,0x9c2012,0xd0311c)
   panel22(G,pump,[x,940,-8160],648,1600,0,0,true)
   panel22(G,globe,[x,1910,-8350],386,386,0,0,true)
   let hose=art22(170,680,g=>{g.beginPath();g.moveTo(2,30);g.bezierCurveTo(198,-119,206,885,19,584);g.lineTo(10,250);g.lineWidth=16;g.strokeStyle='#241e17';g.stroke()})
   panel22(G,hose,[x+403,889,-8340],292,1180,0,0,true)
  }
  block22(G,3960,1390,-7170,66,2780,68,0x544e42,0x302e2a)
  panel22(G,art22(512,500,sign22),[3960,2440,-7100],1360,1330,0,0,true)
  for(let z=-33000;z<=33000;z+=11000){
   block22(G,14380,2860,z,122,5720,124,0x624536,0x644631)
   block22(G,14380,5100,z,2340,100,95,0x503b28)
  }
 }
 if(r.shadowMap){
  const groups=new Map()
  for(const o of G.children){
   const m=o.material,k=m.map?m.map.uuid:m.color.getHex()
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(o)
  }
  for(const group of groups.values()){
   if(group.length<2)continue
   const pos=[],uv=[],indices=[]
   for(const o of group){
    o.updateMatrix()
    const g=o.geometry.applyMatrix4(o.matrix),offset=pos.length/3
    pos.push(...g.attributes.position.array);uv.push(...g.attributes.uv.array)
    for(const n of g.index.array)indices.push(offset+n)
    G.remove(o);g.dispose()
   }
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices)
   geo.computeVertexNormals()
   G.add(new T.Mesh(geo,group[0].material))
  }
 }
 scene.add(G);G.updateMatrixWorld(true);ready22[i]=true;G.visible=place19===i&&!!r.shadowMap
 dirty=true
}
let depth22
function draw21(moving){
 if(r.shadowMap||!place19||!ready22[place19])return
 cam.updateMatrixWorld()
 let W=canvas.width,H=canvas.height,factor=Math.min(moving?1:1.55,(moving?840:2200)/Math.max(W,H))
 W=Math.round(W*factor);H=Math.round(H*factor)
 if(!W||!H)return
 if(layer21.width!==W||layer21.height!==H||!raster21){
  layer21.width=W;layer21.height=H;raster21=ctx21.createImageData(W,H);depth22=new Float32Array(W*H)
 }
 let f=H*cam.projectionMatrix.elements[5]/2,out=raster21.data,G=sets22[place19],M=cam.matrixWorld.elements
 if(!shadowMap21)shadowMap21=lightShadow21()
 let strength=place19===1?(sunny?.64:.29):.3
 depth22.fill(0);out.fill(0)
 for(let o of G.children){
  let mat=new T.Matrix4().multiplyMatrices(cam.matrixWorldInverse,o.matrixWorld)
  let {width:w,height:h}=o.geometry.parameters
  let corners=[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>{
   let p=V((u-.5)*w,(.5-v)*h,0).applyMatrix4(mat)
   return [p.x,p.y,-p.z,u,v]
  })
  let poly=[]
  for(let i=0;i<4;i++){
   let p=corners[i],q=corners[(i+1)%4]
   if(p[2]>=1)poly.push(p)
   if((p[2]>=1)!==(q[2]>=1))poly.push(p.map((v,k)=>v+(q[k]-v)*(1-p[2])/(q[2]-p[2])))
  }
  if(poly.length<3)continue
  let top=H,bot=0,left=W,right=0
  for(let p of poly){
   let d=1/p[2];p[0]=W/2+p[0]*f*d;p[1]=H/2-p[1]*f*d;p[2]=d;p[3]*=d;p[4]*=d
   top=Math.min(top,p[1]);bot=Math.max(bot,p[1]);left=Math.min(left,p[0]);right=Math.max(right,p[0])
  }
  if(top>=H||bot<0||left>=W||right<0)continue
  let im=o.userData.im,solid=typeof im==='number',floor=im===assets22.concrete||im===assets22.asphalt,tw=im.width||1,th=im.height||1
  if(!solid&&!im.pixels22){
   let c=im.getContext?im:art22(tw,th,g=>g.drawImage(im,0,0))
   im.pixels22=c.getContext('2d').getImageData(0,0,tw,th).data
  }
  let P=im.pixels22
  for(let y=Math.max(0,Math.ceil(top));y<Math.min(H,bot);y++){
   let L=Infinity,R=-Infinity,iz,iu,iv,rz,ru,rv
   for(let i=0;i<poly.length;i++){
    let p=poly[i],q=poly[(i+1)%poly.length]
    if((p[1]>y)===(q[1]>y))continue
    let t=(y-p[1])/(q[1]-p[1]),x=p[0]+t*(q[0]-p[0]),z=p[2]+t*(q[2]-p[2]),u=p[3]+t*(q[3]-p[3]),v=p[4]+t*(q[4]-p[4])
    if(x<L){L=x;iz=z;iu=u;iv=v}if(x>R){R=x;rz=z;ru=u;rv=v}
   }
   if(L>=R)continue
   let x=Math.max(0,Math.ceil(L)),dz=(rz-iz)/(R-L),du=(ru-iu)/(R-L),dv=(rv-iv)/(R-L)
   iz+=dz*(x-L);iu+=du*(x-L);iv+=dv*(x-L)
   let ground=-(M[13]+6)/((H/2-y)*M[5]/f-M[9])
   let xm=ground*M[0]/f/6,zm=ground*M[2]/f/6
   let x0=420+(M[12]+ground*((H/2-y)/f*M[4]-M[8]))/6-W/2*xm,z0=300+(M[14]+ground*((H/2-y)/f*M[6]-M[10]))/6-W/2*zm
   for(let end=Math.min(W,R);x<end;x++,iz+=dz,iu+=du,iv+=dv){
    let idx=y*W+x,k=idx*4
    if(iz<=depth22[idx])continue
    if(solid){out[k]=im>>16;out[k+1]=im>>8&255;out[k+2]=im&255}
    else{
     let u=iu/iz*(tw-1.001),v=iv/iz*(th-1.001),U=u|0,VV=v|0,j=(VV*tw+U)*4
     if(P[j+3]<120)continue
     let s=u-U,t=v-VV,shade=1
     if(floor&&ground<11500){
      let xx=x0+x*xm,zz=z0+x*zm
      if(xx>=0&&xx<767&&zz>=0&&zz<511){
       const i=(zz|0)*768+(xx|0),fx=xx-(xx|0),fz=zz-(zz|0),a=shadowMap21
       shade-=strength*((1-fz)*((1-fx)*a[i]+fx*a[i+1])+fz*((1-fx)*a[i+768]+fx*a[i+769]))/255
      }
     }
     let a=shade*(1-s)*(1-t),b=shade*s*(1-t),c=shade*(1-s)*t,d=shade*s*t,j2=j+tw*4
     for(let l=0;l<3;l++,j++,j2++)out[k+l]=P[j]*a+P[j+4]*b+P[j2]*c+P[j2+4]*d
    }
    out[k+3]=255;depth22[idx]=iz
   }
  }
 }
 ctx21.putImageData(raster21,0,0)
}
let locations19=[...$('location').children]
function apply19(i){
 place19=i;layer21.hidden=!i||!!r.shadowMap
 for(let j of [1,2])sets22[j].visible=i===j&&!!r.shadowMap
 document.body.dataset.place=i
 locations19.forEach((v,j)=>v.setAttribute('aria-pressed',String(i===j)))
 $('sun').setAttribute('aria-pressed',String(sunny))
 let road=i===1,shop=i===2
 if(r.shadowMap){scene.environment=maps19[i]||null;shadow19.visible=!!i;shadow19.material.opacity=road&&sunny?.53:.27}
 paint.color.set(sunny?(road?0x292622:shop?0x202126:0x181a1e):0x1d1c19)
 paint.envMapIntensity=sunny?[1.55,1.6,1.4][i]:1.04;syncTrim31()
 key.intensity=sunny?[4.7,9.5,4.6][i]:1.55
 key.color.set(sunny?(shop?0xffedda:road?0xffbf4f:0xffe6c1):0xfff6eb)
 key.position.set(...(road?[2800,4340,-1470]:shop?[2200,3100,1600]:sunny?[600,3700,-2500]:[1450,3750,2000]))
 if(r.shadowMap){
  // Fit the static light frustum to all bike and wheel variants, independent of orbit.
  const c=key.shadow.camera,extent=new T.Box3(),p=V()
  c.position.copy(key.position);c.lookAt(0,0,0);c.updateMatrixWorld()
  for(const [x,y,z] of bounds)extent.expandByPoint(p.set(x-333,y+730,z).applyMatrix4(c.matrixWorldInverse))
  const {min,max}=extent
  Object.assign(c,{left:min.x-95,right:max.x+95,bottom:min.y-95,top:max.y+95,near:Math.max(1,-max.z-150),far:-min.z+2000})
  c.updateProjectionMatrix()
 }
 hemi19.intensity=[.32,1.24,.84][i];hemi19.color.set(road?0xfff0cc:shop?0xb7d8ff:0xf7fbff)
 accent19.intensity=[0,1.1,3.7][i];accent19.color.set(shop?0xff953e:0xfff0d7)
 r.toneMappingExposure=[1.05,1.13,1.09][i]
 shadowMap21=null;key.shadow.needsUpdate=true;dirty=true
}
locations19.forEach((v,i)=>v.onclick=()=>apply19(i))
$('sun').onclick=()=>{sunny=!sunny;apply19(place19)}
place19=2
const picks35=[...$('bikes35').children]
let request35=0
async function ride35(i){
 const id=++request35,info=$('status35')
 picks35.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 if(!bikes35[i]){
  info.textContent=tr24('Se construiește…')
  await new Promise(ok=>setTimeout(ok,60))
  if(id!==request35)return
 }
 info.textContent=''
 if(bikes35[i]===bike35)return
 scene.remove(...bike35.poses.map(([o])=>o))
 if(bikes35[i]){bike35=bikes35[i];scene.add(...bike35.poses.map(([o])=>o))}
 else{bike35=bikes35[i]=build35(!i);choose10(index10);fit35()}
 // Echiparea aleasă trece pe noua motocicletă
 setWind(wi);choose10(index10);wear36()
 apply19(place19)
}
picks35.forEach((el,i)=>el.onclick=()=>ride35(i))
const tabs20={views:'Vederi',parts:'Detalii',config:'Echipare',lighting:'Lumini',guide:'Cum folosesc modelul?'}
let menu20=null,chosen20=null
function tab20(k){return $(k==='guide'?'help':'tab-'+k)}
function decor20(open){$('location').hidden=!open;$('decor').setAttribute('aria-expanded',String(open))}
function setPanel(k,focus=false){
 let prev=menu20
 menu20=k;decor20(false)
 if(k==="parts"){$("find20").value="";$("find20").oninput()}
 for(let name in tabs20){
   tab20(name).setAttribute('aria-expanded',String(name===k))
   $(name).hidden=name!==k
 }
 $('panel').hidden=!k
 document.body.classList.toggle('open',!!k)
 $('heading').textContent=tr24(tabs20[k]||'')
 $('list').scrollTop=0
 if(focus&&k)$('close').focus({preventScroll:true})
 if(!k&&prev&&focus)tab20(prev).focus({preventScroll:true})
}
for(let k in tabs20)tab20(k).onclick=e=>setPanel(menu20===k?null:k,e.detail===0)
$('help').setAttribute('aria-controls','guide')
$('close').onclick=()=>setPanel(null,true)
$('decor').onclick=()=>{let open=$('location').hidden;if(open)setPanel(null);decor20(open)}
locations19.forEach((v,i)=>v.onclick=()=>{open27(i);decor20(false);$('decor').focus()})
winds20.forEach(el=>el.onclick=()=>setWind(+el.dataset.w));setWind(0);wear36()
function syncPlay(){
 let el=$('play')
 el.setAttribute('aria-pressed',String(auto));el.querySelector('span').textContent=tr24(auto?'Pauză':'Rotire 360°')
 el.querySelector('path').setAttribute('d',auto?'M7 5h3v14H7zM14 5h3v14h-3z':'M8 5l11 7-11 7z')
}
function highlight(el){
 if(chosen20){chosen20.classList.remove('current');chosen20.removeAttribute('aria-current')}
 chosen20=el
 if(el){el.classList.add('current');el.setAttribute('aria-current','true')}
}
for(let el of [...buttons,$('bat'),...document.querySelectorAll('[data-detail]')]){
 let act=el.onclick||(()=>detail20(+el.dataset.detail))
 el.onclick=()=>{setPanel(null,true);act();highlight(el)}
}
if(matchMedia('(pointer:coarse)').matches)$('hint').firstElementChild.textContent='Trage pentru rotire · Două degete pentru zoom'
document.addEventListener('pointerdown',e=>{
 $('hint').hidden=true
 if(!e.target.closest('#location,#decor'))decor20(false)
})
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 $('hint').hidden=true
 if(e.key==='Escape'){if(!$('location').hidden){decor20(false);$('decor').focus()}else setPanel(null,true);return}
 if(e.target===$('find20'))return
 if(e.key==='0')$('reset').click()
 else if(['+','=','-'].includes(e.key))zoom(e.key==='-'?1/1.23:1.23)
 else if(e.key.startsWith('Arrow')&&!$('panel').contains(e.target)){
   stop();A+=.09*((e.key==='ArrowLeft')-(e.key==='ArrowRight'));B=Math.max(-.57,Math.min(1.56,B+.06*((e.key==='ArrowUp')-(e.key==='ArrowDown'))));dirty=true
 }else return
 e.preventDefault()
})
const clean20=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
$('find20').oninput=()=>{
 let q=clean20($('find20').value),count=0,group
 for(let el of $('parts').children){
  if(el.tagName==='H3'){group=el;el.hidden=true}
  if(el.tagName==='BUTTON'){
   el.hidden=!clean20(el.dataset.names24).includes(q)
   if(!el.hidden){count++;group.hidden=false}
  }
 }
 $('none20').hidden=!!count;$('list').scrollTop=0
}
let tap20,down20
canvas.addEventListener('pointerdown',e=>{down20=e.pointerType==='touch'&&points.size===1?e:null;if(!down20)tap20=null})
canvas.addEventListener('pointerup',e=>{
 if(!down20||Math.hypot(e.clientX-down20.clientX,e.clientY-down20.clientY)>9)return
 if(tap20&&e.timeStamp-tap20.timeStamp<330&&Math.hypot(e.clientX-tap20.clientX,e.clientY-tap20.clientY)<24){$('reset').click();tap20=null}
 else tap20=e
})

const loads27=new Map()
let request27=0,started27=false,lost27=false
function loadPic27(url){
 return new Promise((ok,no)=>{
  const pic=new Image()
  pic.decoding='async'
  pic.onload=()=>ok(pic)
  pic.onerror=()=>no(Error(url))
  pic.src=url
 })
}
async function sceneAssets27(i){
 const names=[[],['station','desert','asphalt'],['wallA','wallB','wallC','wallD','concrete']][i]
 const raw=await Promise.all(names.map(n=>loadPic27(n+(small27&&!['station','desert'].includes(n)?'-m':'')+'.webp')).concat(
 r.shadowMap?loadPic27('light'+i+(small27?'-m':'')+'.jpg'):i?loadPic27('cpu'+i+'.jpg'):null))
 const photo=raw.pop()
 if(photo){
  const w=photo.width,h=photo.height,c=art22(w,h,g=>g.drawImage(photo,0,0))
  const p=c.getContext('2d').getImageData(0,0,w,h).data
  if(r.shadowMap){
   const lut=Uint16Array.from({length:256},(_,j)=>T.DataUtils.toHalfFloat(Math.max(0,2**(j/12-13)-2**-13)))
   const buf=new Uint16Array(p.length)
   for(let j=0;j<p.length;j+=4){
    buf[j]=lut[p[j]];buf[j+1]=lut[p[j+1]];buf[j+2]=lut[p[j+2]];buf[j+3]=15360
   }
   const map=new T.DataTexture(buf,w,h,T.RGBAFormat,T.HalfFloatType)
   map.mapping=T.EquirectangularReflectionMapping;map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
   maps19[i]=map
  }else Object.assign(places21[i],{w,h,p})
  c.width=c.height=1
 }
 names.forEach((name,j)=>assets22[name]=raw[j])
 if(i)setup22(i)
}
async function open27(i){
 const id=++request27
 $('decor').setAttribute('aria-busy','true')
 try{
  if(!loads27.has(i))loads27.set(i,sceneAssets27(i))
  await loads27.get(i)
  if(id!==request27)return
  apply19(i)
  $('decor').querySelector('strong').textContent=locations19[i].textContent
 }catch(err){
  loads27.delete(i)
  if(id!==request27)return
  if(!started27)apply19(0)
  $('decor').querySelector('strong').textContent=tr24('Decor')+' ↻'
  console.warn('Scene unavailable',err)
 }finally{
  if(id===request27){
   $('decor').setAttribute('aria-busy','false')
   if(!started27){
    started27=true
    requestAnimationFrame(t=>{last=t;frame(t);document.body.classList.remove('loading22')})
   }
  }
 }
}
let group24=''
for(let el of $('parts').children){
 if(el.tagName==='H3')group24=el.textContent+' '+dict24[el.textContent]
 if(el.tagName==='BUTTON')el.dataset.names24=el.textContent+' '+dict24[el.textContent]+' '+group24
}
const strings24=[]
const walker24=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
while(walker24.nextNode()){
 const n=walker24.currentNode,src=n.data.trim()
 if(n.parentElement.closest('script,#play,#spec10,#decor strong,#heading'))continue
 if(Object.hasOwn(dict24,src))strings24.push(en=>n.data=en?dict24[src]:src)
}
for(const attr of ['aria-label','placeholder','title']){
 for(const el of document.querySelectorAll('['+attr+']')){
  const src=el.getAttribute(attr)
  if(Object.hasOwn(dict24,src))strings24.push(en=>el.setAttribute(attr,en?dict24[src]:src))
 }
}
function language24(lang,save=true){
 let en=lang==='en'
 document.documentElement.lang=en?'en':'ro'
 strings24.forEach(set=>set(en))
 for(let el of $('lang24').children)el.setAttribute('aria-pressed',String(el.lang===lang))
 $('decor').querySelector('strong').textContent=locations19[place19].textContent
 $('heading').textContent=tr24(tabs20[menu20]||'')
 spec28()
 syncPlay()
 if(menu20==='parts')$('find20').oninput()
 if(save)try{localStorage.setItem('intruder.ui.lang',lang)}catch{}
}
for(let el of $('lang24').children)el.onclick=()=>language24(el.lang)
$('boss33').onclick=()=>finish30(4)
$('jade32').onclick=()=>finish30(3)
$('candy31').onclick=()=>finish30(2)
$('black30').onclick=()=>finish30(false)
$('gold35').onclick=()=>finish30(5)
$('irezumi30').onclick=()=>finish30(true)
language24(document.documentElement.lang,false)

open27(2)
