// Cena 3D: símbolos de código em balão. Poses por cena: [x, y, tamanho, giro] em frações da tela.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const q=(s,r=document)=>[...r.querySelectorAll(s)],cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=t=>(t=cl(t))*t*(3-2*t);
let lenis;
if(!calm&&self.Lenis){lenis=new Lenis({lerp:.09,anchors:true})}

// ordem: <  /  >  {  }  ;
const OUT=[[-1.6,1.4,.3,0],[0,1.9,.3,0],[1.6,1.4,.3,0],[-1.7,-1.2,.4,0],[1.7,-1.2,.4,0],[0,-1.9,.3,0]];
const POSE={
 hero:{bg:[0,0,0],l:[[.2,.42,.3,.12],[.5,.47,.3,-.05],[.8,.42,.3,-.1],[-.93,-1.35,.4,.4],[1.2,-.2,.34,-.4],[-.2,1.35,.2,.3]],p:[[-.56,.42,.42,.12],[0,.47,.42,-.05],[.56,.4,.42,-.1],[-1.5,-.3,.4,.4],[1.5,-.1,.4,-.4],[-.1,1.3,.3,.3]]},
 manifesto:{bg:[23,51,255],l:[[-.86,.74,.34,.5],[.9,-.78,.34,.4],[.72,.84,.3,-.4],[-1.3,-.9,.5,.3],[1.4,.2,.5,-.3],[-.3,-1.2,.3,.2]],l2:[[-.5,1.3,.5,1],[.6,-1.35,.4,1],[1.2,.7,.5,-1],[-.9,-.86,.36,.5],[.92,.72,.36,-.5],[.05,-.8,.2,-.3]],
  p:[[-.7,.78,.42,.5],[.75,-.78,.42,.4],[.75,.8,.36,-.4],[-1.5,-.8,.5,.3],[1.7,.2,.5,-.3],[-.3,-1.3,.4,.2]],p2:[[-.5,1.4,.5,1],[.6,-1.4,.4,1],[1.7,.7,.5,-1],[-.68,-.8,.42,.5],[.7,.78,.42,-.5],[.1,-.82,.3,-.3]]},
 processo:{bg:[0,0,0],l:[[.3,0,.35,.1],[.56,0,.35,-.02],[.82,0,.35,-.1],OUT[3],OUT[4],OUT[5]],l2:[[.3,.1,.38,.2],[.56,.16,.38,-.1],[.82,.1,.38,-.2],OUT[3],OUT[4],OUT[5]],
  p:[[-.56,.52,.4,.1],[0,.52,.4,-.02],[.56,.52,.4,-.1],OUT[3],OUT[4],OUT[5]],p2:[[-.56,.5,.45,.2],[0,.56,.45,-.1],[.56,.5,.45,-.2],OUT[3],OUT[4],OUT[5]]},
 sobre:{bg:[0,0,0],l:[OUT[0],OUT[1],OUT[2],[-1.06,.55,.36,.3],[1.08,-.6,.34,-.3],OUT[5]],l2:[OUT[0],OUT[1],OUT[2],[-1.06,-.5,.36,-.3],[1.08,.7,.34,.3],OUT[5]],p:[...OUT],p2:[...OUT]},
 contato:{bg:[217,42,24],l:[[-.52,.5,.26,.35],[0,.54,.3,-.2],[.52,.5,.26,-.35],[-.26,.52,.3,.12],[.26,.52,.3,-.12],[.76,.46,.24,.2]],p:[[-.78,.72,.26,.35],[0,.52,.38,-.2],[.78,.74,.26,-.35],[-.46,.46,.4,.12],[.46,.46,.4,-.12],[.1,.93,.18,.2]]}
};
const secs=q('[data-scene]').map(el=>({el,k:el.dataset.scene}));
const $=s=>document.querySelector(s),stage=$('#stage');
// ch: altura do palco 3D, que não muda quando a barra do navegador some no celular
let vw,vh,ch,port,tight,zone={};
// espaço livre (em px) onde os balões de cada cena cabem sem cobrir texto nem menu
const zones=()=>{
 const hero=$('#inicio').getBoundingClientRect().top,nav=$('nav').offsetHeight,[s1,s2]=q('h1 span').map(e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect()});
 const lead=$('.lead').getBoundingClientRect().top-hero,left=getComputedStyle(q('h1 span')[1]).textAlign!=='right';
 const h1=$('h1').getBoundingClientRect().top-hero;
 zone.hero=port?[0,nav,vw,h1]:left?[Math.max(s1.right,s2.right)+12,nav,vw-8,lead]:[s1.right+12,nav,vw-8,s2.top-hero+s2.height*.12];
 const box=$('#processo>div').getBoundingClientRect(),h=$('#processo h2').getBoundingClientRect(),ol=$('#processo ol').getBoundingClientRect();
 zone.processo=port?[0,20,vw,h.top-box.top]:[ol.right+20,20,vw-8,vh-20];
 zone.contato=[0,14,vw,$('#contato h2').getBoundingClientRect().top-$('#contato').getBoundingClientRect().top];
};
const measure=()=>{vw=innerWidth;vh=innerHeight;ch=stage.clientHeight||vh;port=vw/vh<.9;tight=vw<1400;zones();for(const s of secs){s.a=s.el.getBoundingClientRect().top+scrollY;s.b=Math.max(s.a+1,s.a+s.el.offsetHeight-vh)}};
measure();

// ---------- 3D ----------
let R,scene,cam,B=[];
try{
 R=new THREE.WebGLRenderer({canvas:stage,antialias:true,alpha:true});
 R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(35,1,.1,60);cam.position.z=10;
 // estúdio de luz refletido no vinil
 const st=new THREE.Scene();st.background=new THREE.Color(.035,.04,.055);
 const soft=(x,y,z,w,h,i,c=0xffffff)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);st.add(m)};
 soft(0,7,2,7,3,9);soft(-7,2,4,1.4,8,8);soft(7,0,3,1,7,6,0xcfdcff);soft(2,-6,3,6,1.2,2.2,0xffd9cc);soft(0,1,-7,9,5,1.4);
 scene.environment=new THREE.PMREMGenerator(R).fromScene(st,.02).texture;
 const key=new THREE.DirectionalLight(0xffffff,1.3);key.position.set(-3,5,6);scene.add(key);

 const N=110,M=30;
 // tubo com corte elíptico: vazio é chato e amassado, cheio é redondo
 const balloon=(pts,r,color,opt={})=>{
  const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],0)),false,'centripetal'),len=c.getLength()+0,sp=c.getSpacedPoints(N);
  const g=new THREE.BufferGeometry(),pos=new Float32Array((N+1)*M*3),ix=[];
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*M+j,b=i*M+(j+1)%M;ix.push(a,b,a+M,b,b+M,a+M)}
  g.setIndex(ix);g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const fr=sp.map((p,i)=>{const t=i/N,s=t*len,e=Math.min(s,len-s),tan=c.getTangentAt(t),cap=e<r?Math.sqrt(Math.max(0,1-((r-e)/r)**2)):1;return{p,nx:-tan.y,ny:tan.x,t,q:cap*(opt.taper?mix(1,.3,t):1)}});
  const mesh=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color,roughness:.2,metalness:0,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.15}));
  mesh.frustumCulled=false;
  mesh.userData.fill=k=>{let o=0;for(const f of fr){const cr=1+(1-k)*.16*Math.sin(f.t*61)*Math.sin(f.t*23+1);
   for(let j=0;j<M;j++){const a=j/M*Math.PI*2,w=r*f.q*(1.3-.3*k)*Math.cos(a)*cr,z=r*f.q*(.05+.95*k)*Math.sin(a)*(1+(1-k)*.5*Math.sin(f.t*37+a*2));
    pos[o++]=f.p.x+f.nx*w;pos[o++]=f.p.y+f.ny*w;pos[o++]=z}}
   g.attributes.position.needsUpdate=true;g.computeVertexNormals()};
  mesh.userData.fill(1);return mesh};
 const RED=0xe0200f,BLUE=0x1b3cff,ICE=0xf1f4fa;
 const br=[[.7,1.5],[.22,1.36],[.04,.85],[-.02,.38],[-.5,0],[-.02,-.38],[.04,-.85],[.22,-1.36],[.7,-1.5]];
 const add=(...m)=>{const o=new THREE.Group();o.add(...m);scene.add(o);B.push({o,m,v:{x:0,y:0},c:null})};
 add(balloon([[.8,1.12],[-.62,.14],[-.78,0],[-.62,-.14],[.8,-1.12]],.44,RED));
 add(balloon([[.52,1.42],[0,0],[-.52,-1.42]],.44,ICE,{metal:1}));
 add(balloon([[-.8,1.12],[.62,.14],[.78,0],[.62,-.14],[-.8,-1.12]],.44,RED));
 add(balloon(br,.34,BLUE));add(balloon(br.map(p=>[-p[0],p[1]]),.34,BLUE));
 add(balloon([[0,1.25],[0,.2]],.5,ICE,{metal:1}),balloon([[.12,-.35],[.12,-.8],[-.3,-1.3]],.44,ICE,{metal:1,taper:1}));
}catch(e){R=null;console.warn('Sem WebGL, seguindo sem 3D',e)}
const size=()=>{measure();if(!R)return;R.setPixelRatio(Math.min(devicePixelRatio,port?1.75:2));R.setSize(vw,ch,false);cam.aspect=vw/ch;cam.updateProjectionMatrix()};
size();let lastW=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lastW||matchMedia('(pointer:fine)').matches){lastW=innerWidth;size()}});
addEventListener('load',measure);document.fonts?.ready.then(measure);new ResizeObserver(measure).observe(document.body);

// ---------- texto e telas ----------
const mp=document.querySelector('#manifesto p');
if(!calm)mp.innerHTML=mp.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const words=q('span',mp),steps=q('#processo li'),shots=q('.shot img').map(i=>({i,s:i.closest('.proj')}));
const proj=document.getElementById('projetos'),chal=document.getElementById('desafios');
const ptr={x:9,y:9,sx:0,sy:0};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr.x=e.clientX/vw*2-1;ptr.y=1-e.clientY/vh*2}});
const t0=performance.now();let kNow=-1,lastBg='',lastY=0;const nav=document.querySelector('nav');

const frame=now=>{
 lenis?.raf(now);
 const y=scrollY,T=calm?0:now/1000;
 nav.classList.toggle('solid',y>vh*.3);
 if(Math.abs(y-lastY)>6){nav.classList.toggle('off',y>lastY&&y>vh*.5);lastY=y}
 // cena atual e transição
 let i=0;while(i<secs.length-1&&y>=secs[i+1].a)i++;
 const A=secs[i],C=secs[i+1],inT=cl((y-A.a)/(A.b-A.a)),tr=C?cl((y-A.b)/(C.a-A.b)):0;
 const pa=POSE[A.k],pc=C&&POSE[C.k],L=port?'p':'l',a1=pa[L],a2=pa[L+'2']||a1,c1=pc?pc[L]:a1;
 // cor do palco
 const bt=ss((tr-.35)/.35),bg=pa.bg.map((v,j)=>Math.round(mix(v,pc?pc.bg[j]:v,bt))),bs=`rgb(${bg})`;
 if(bs!==lastBg)document.body.style.background=lastBg=bs;
 // ar dentro dos balões
 let k=1;if(!calm){if(A.k==='hero'){const u=cl((now-t0-250)/1700);k=u>=1?1:cl(1-Math.pow(2,-9*u)*Math.cos(u*9),0,1.12)}
  if(A.k==='processo')k=mix(mix(.04,1,ss(inT*1.12)),1,tr);if(C&&C.k==='processo')k=mix(1,.04,ss((tr-.8)*5))}
 // textos
 if(!calm){
  if(A.k==='manifesto'||(C&&C.k==='manifesto')){const u=A.k==='manifesto'?inT*1.25:0;words.forEach((w,j)=>{w.style.opacity=mix(.16,1,cl(u*words.length-j+1))})}
  const on=A.k==='processo'?Math.min(3,Math.floor(inT*4)):(A.k==='sobre'||A.k==='contato'?3:0);steps.forEach((s,j)=>s.classList.toggle('on',j===on));
  for(const{i,s}of shots){const r=s.getBoundingClientRect();if(r.top<vh&&r.bottom>0){const u=ss(1-r.top/vh);i.style.transform=`rotateX(${mix(48,0,u)}deg) translateY(${mix(12,0,u)}%) scale(${mix(.78,1,u)})`}}
 }
 if(R){
  const hid=proj.getBoundingClientRect().top<=0&&chal.getBoundingClientRect().bottom>=vh;
  if(!hid){
   if(Math.abs(k-kNow)>.002){kNow=k;for(const b of B)for(const m of b.m)m.userData.fill(k)}
   const hh=Math.tan(17.5*Math.PI/180)*10,hw=hh*vw/ch,u=Math.min(hh,hw),px1=2*hh/ch;
   // pose em unidades da cena 3D, já encaixada no espaço livre
   const at=(key,ps,j)=>{
    let[x,y0,s,r]=ps[j];const z=zone[key];
    if(tight&&j>2&&(key==='hero'||key==='sobre'))x*=1.3;
    let X=x*hw,Y=y0*hh,Z=s*u;
    if(z&&(j<3||key==='contato')){
     const zw=Math.max(60,z[2]-z[0]),zh=Math.max(60,z[3]-z[1]),cx=((z[0]+z[2])/vw-1)*hw,cy=(1-(z[1]+z[3])/ch)*hh;
     if(key==='contato'){const m=Math.min(1,zh*px1/4/((port?.4:.3)*u));X*=m;Z*=m;Y=cy+(Y-(port?.48:.51)*hh)*m+(y-secs[secs.length-1].a)*px1}
     else{Z=Math.min(zw/(port?4.9:5.3),zh/4.1,port?1e9:.4*u/px1)*px1*(key==='processo'?s/ps[1][2]:1);X=cx+(j-1)*1.34*Z;Y=cy+(y0-ps[1][1])*Z}
    }
    return[X,Y,Z,r]};
   ptr.sx+=((ptr.x>5?0:ptr.x)-ptr.sx)*.06;ptr.sy+=((ptr.y>5?0:ptr.y)-ptr.sy)*.06;
   const e=ss(tr);
   B.forEach((b,j)=>{
    const p1=at(A.k,a1,j),p2=at(A.k,a2,j),p3=C?at(C.k,c1,j):p1,f=n=>mix(mix(p1[n],p2[n],inT),p3[n],e),d=1+j*.13;
    const tx=f(0),ty=f(1),s=f(2);
    // o mouse empurra o balão, que volta devagar
    let px=0,py=0;if(ptr.x<5&&!calm){const dx=tx-ptr.x*hw,dy=ty-ptr.y*hh,dd=Math.hypot(dx,dy)||1,p=cl(1-dd/(s*2.4))*s*.7;px=dx/dd*p;py=dy/dd*p}
    b.v.x+=(px-b.v.x)*.07;b.v.y+=(py-b.v.y)*.07;
    b.o.position.set(tx+b.v.x+ptr.sx*.12*d,ty+b.v.y+Math.sin(T*.8*d+j*2)*.09*s*k+ptr.sy*.08*d,j===1?.3:0);
    b.o.scale.setScalar(s);
    b.o.rotation.set(Math.sin(T*.6+j)*.14-ptr.sy*.25,Math.sin(T*.5*d+j*1.7)*.32+ptr.sx*.4+e*(1-e)*5*(j%2?1:-1),f(3)+Math.sin(T*.45+j)*.05+b.v.x*.2);
   });
   R.render(scene,cam);
  }
 }
 if(!calm)requestAnimationFrame(frame)};
if(calm){const go=()=>frame(1e6);go();addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go)}else requestAnimationFrame(frame);
}
