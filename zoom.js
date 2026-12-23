// the film sits in the middle. 62 sheets of paper are thrown around it at different depths. scrolling moves the camera back.
{
const root=document.documentElement,zone=$('.zoom'),stage=$('.stage'),box=$('.film'),cv=$('canvas'),over=$('.over'),tip=$('.tip'),about=$('.about'),v=film(box,over);
const gl=!still&&cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
$('.names').innerHTML=P.map((p,i)=>`<button type="button" data-i="${i}">${esc(p.t)}</button>`).join('');
if(!gl){root.classList.add('flat');const w=$('.flatwall');w.innerHTML=mixed.map(p=>card(p)).join('');box.style.aspectRatio='16/9';const f=()=>rows(w,mixed,innerWidth<700?innerWidth/3:innerWidth/6,6);ready(f)}
else{
const VS=`#version 300 es
in vec2 q;uniform vec4 P;uniform vec3 R;uniform vec2 S,C;uniform float D,A,B,L;out vec2 u;out float s;
void main(){u=q;vec2 c=(q-.5)*S*(1.+L*.10);float b=(q.x-.5)*2.;vec3 p=vec3(c.x,-c.y,B*b*b*S.x);s=B*b;
float a=cos(R.x),e=sin(R.x);p=vec3(p.x,p.y*a-p.z*e,p.y*e+p.z*a);a=cos(R.y);e=sin(R.y);p=vec3(p.x*a+p.z*e,p.y,-p.x*e+p.z*a);a=cos(R.z);e=sin(R.z);p=vec3(p.x*a-p.y*e,p.x*e+p.y*a,p.z);
p+=P.xyz;a=cos(P.w);e=sin(P.w);vec2 r=p.xy-C;r=vec2(r.x*a-r.y*e,r.x*e+r.y*a);float w=D-p.z;gl_Position=vec4(r.x*2./A,r.y*2.,0.,w);}`;
const FS=`#version 300 es
precision highp float;in vec2 u;in float s;uniform sampler2D T;uniform float O,F,L;out vec4 o;
void main(){if(L>0.){vec2 d=min(u,1.-u)*vec2(1.);vec2 k=smoothstep(vec2(0.),vec2(.10),d);float a=k.x*k.y*.30*O;o=vec4(0.,0.,0.,a);return;}
vec2 d=min(u,1.-u)/fwidth(u);float a=clamp(min(d.x,d.y)+.25,0.,1.)*O;vec3 c=texture(T,u,-.7).rgb;c*=1.-.22*abs(s)*sign(s+.0001)*.9;c=mix(c,vec3(1.),F);o=vec4(c*a,a);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.log(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(pr,0,'q');gl.linkProgram(pr);gl.useProgram(pr);
const U={};for(const k of 'PRSCDABLOF')U[k]=gl.getUniformLocation(pr,k);
const N=10,g=[];for(let i=0;i<=N;i++)g.push(i/N,0,i/N,1);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
const an=gl.getExtension('EXT_texture_filter_anisotropic');
const load=(src,done)=>{const m=new Image;m.onload=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4);done(t)};m.src=src};
let seed=11;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const K=mixed.map((p,i)=>({p,i,n:P.indexOf(p),tex:0,hi:0,al:0,hov:0,op:0,px:0,py:0,a:rnd(),b:rnd(),c:rnd(),d:rnd(),e:rnd(),f:rnd()}));
K.forEach(k=>load('t/'+k.p.s+'.jpg',t=>k.tex=t));
let W,H,A,d0,d1,Rw,Rh,dpr,B,len;
// throw them, then let them shove each other until every joke can be read
const scatter=()=>{seed=5;const as=clamp(A,.46,2.3);Rw=Math.sqrt(10.9*as);Rh=Rw/as;const hb=.262;
  K.forEach((k,i)=>{const r=k.p.r;k.h=hb*(r>2?.80:r>1?.98:1.2)*mix(.8,1.24,k.a);k.w=k.h*r;k.rz=(k.b-.5)*.50*(r>2?.62:1);k.rx=(k.c-.5)*.30;k.ry=(k.d-.5)*.42;k.z=mix(-.62,.26,k.e);const an=i*2.39996+.6,q=Math.sqrt((i+4)/(K.length+4));k.x=Math.cos(an)*q*Rw*.5;k.y=Math.sin(an)*q*Rh*.5;const c=Math.cos(k.rz),s=Math.abs(Math.sin(k.rz));k.bw=k.w*c+k.h*s;k.bh=k.h*c+k.w*s});
  for(let n=0;n<900;n++){const f=n<700?.45:.3;for(let i=0;i<K.length;i++){const a=K[i];
      for(let j=i+1;j<K.length;j++){const b=K[j],dx=b.x-a.x,dy=b.y-a.y,ox=(a.bw+b.bw)*.5*.93-Math.abs(dx),oy=(a.bh+b.bh)*.5*.90-Math.abs(dy);if(ox>0&&oy>0){if(ox<oy){const m=ox*f*.5*Math.sign(dx||1);a.x-=m;b.x+=m}else{const m=oy*f*.5*Math.sign(dy||1);a.y-=m;b.y+=m}}}
      const ox=(a.bw+1.07)*.5-Math.abs(a.x),oy=(a.bh+.63)*.5-Math.abs(a.y);if(ox>0&&oy>0){if(ox/1<oy)a.x+=ox*Math.sign(a.x||1);else a.y+=oy*Math.sign(a.y||1)}
      const lx=Math.max(0,Rw/2-a.bw*.44),ly=Math.max(0,Rh/2-a.bh*.44);a.x=clamp(a.x,-lx,lx);a.y=clamp(a.y,-ly,ly)}}
  d1=Math.max(Rh,Rw/A)*1.035;d0=Math.max(1/A,.5625)*1.0;K.forEach(k=>{const f=(d1-k.z)/d1;k.X=k.x*f;k.Y=k.y*f;k.ang=Math.atan2(k.y,k.x);k.far=Math.hypot(k.x/Rw,k.y/Rh)})};
const size=()=>{W=stage.clientWidth;H=stage.clientHeight;A=W/H;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);scatter();B=H/d0;box.style.width=B+'px';box.style.height=B*.5625+'px';len=zone.offsetHeight-H;order=[...K].sort((a,b)=>a.z-b.z)};
let order=K,cur=-1,vel=0,mx=0,my=0,tx=0,ty=0,ptr=null,hot=null,open=null,seen=true;
const at=()=>clamp((scrollY-zone.offsetTop)/len);
// where a sheet is right now. everything else reads from here
const S=[0,0,0,0,0,0,0,0];const pose=(k,z,p,t,d,cx,cy)=>{const e=ease(clamp((z+.10-.16*k.f)/.72)),out=1+(1-e)*.42,fl=Math.max(0,p-.80-.055*k.f)/.145,q=fl*fl,far=1-e;
  let x=k.X*out+Math.sin(t*.42+k.a*40)*.012+k.px,y=k.Y*out+Math.cos(t*.36+k.b*40)*.012+k.py-q*2.3*d1*.8+fl*.16*(k.c),zz=k.z*(1+far*.5)+k.hov*.22,rz=k.rz*(1+far*2.2)+Math.sin(t*.3+k.c*30)*.02+q*(k.d-.5)*4.6,rx=k.rx*(1-k.hov)+far*(k.c-.5)*1.6+q*(k.e-.5)*3,ry=k.ry*(1-k.hov)+far*(k.d-.5)*1.8,s=1+k.hov*.13;rz*=1-k.hov*.85;
  if(k.op>0){const o=ease(k.op),D=d*.5,h=Math.min(.70*D,.90*D*A/k.p.r);x=mix(x,cx,o);y=mix(y,cy+D*.045,o);zz=mix(zz,d-D,o);rz*=1-o;rx*=1-o;ry*=1-o;s=mix(s,h/k.h,o)}
  S[0]=x;S[1]=y;S[2]=zz;S[3]=rx;S[4]=ry;S[5]=rz;S[6]=s;S[7]=e;return S};
let last=0,t=0,cam={x:0,y:0,d:1,r:0,z:0,p:0};
const draw=n=>{const dt=Math.min(.05,(n-(last||n))/1000);last=n;if(!seen||!len)return;t+=dt;const goal=at();if(cur<0)cur=goal;const was=cur;cur+=(goal-cur)*(1-Math.exp(-dt*7.5));if(Math.abs(goal-cur)<1e-5)cur=goal;vel+=((cur-was)/Math.max(dt,.004)-vel)*(1-Math.exp(-dt*9));
  tx+=(mx-tx)*(1-Math.exp(-dt*4));ty+=(my-ty)*(1-Math.exp(-dt*4));
  const p=cur,z=ease(clamp(p/.62)),d=d0*Math.pow(d1/d0,z)*(1+.05*clamp((p-.62)/.18)),r=Math.sin(Math.PI*clamp(z*1.02))*-.075,cx=tx*.11*z,cy=ty*.08*z;cam={x:cx,y:cy,d,r,z,p};
  const px=H/d,c=Math.cos(r),s=Math.sin(r),fx=(-cx*c+cy*s)*px,fy=-(-cx*s-cy*c)*px,k=d0/d;box.style.transform=`translate(${fx}px,${fy}px) rotate(${-r}rad) scale(${k}) translate(-50%,-50%)`;
  const any=K.reduce((m,q)=>Math.max(m,q.op),0);box.style.opacity=1-.92*any;
  over.style.opacity=1-clamp((z-.02)/.1);over.style.visibility=z>.12?'hidden':'visible';tip.style.opacity=p>.5&&p<.82&&!open&&!any?1:0;
  hot=ptr&&!open&&p>.12&&p<.83?hit(ptr[0],ptr[1]):null;stage.style.cursor=hot||open?'pointer':'';
  if(open&&(p<.3||p>.84))shut();
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(U.D,d);gl.uniform1f(U.A,A);gl.uniform2f(U.C,cx,cy);gl.uniform1i(U.T,0);
  const bend=clamp(vel*.55,-.34,.34);
  K.forEach(k=>{const e=1-Math.exp(-dt*9);k.hov+=((k===hot?1:0)-k.hov)*e;k.op+=((k===open?1:0)-k.op)*(1-Math.exp(-dt*6.5));if(k.op<.0008&&k!==open)k.op=0;if(k.tex)k.al=Math.min(1,k.al+dt*2.4);let ax=0,ay=0;const m=hot||open;if(m&&m!==k){const dx=k.X-m.X,dy=k.Y-m.Y,q=Math.hypot(dx,dy)||1,f=(open?.16:.075)*Math.exp(-q*q*(open?.5:3.2));ax=dx/q*f;ay=dy/q*f}k.px+=(ax-k.px)*e*.7;k.py+=(ay-k.py)*e*.7});
  const list=hot||any?[...order].sort((a,b)=>(a.op*9+a.hov*(a===hot?2:.5)+a.z)-(b.op*9+b.hov*(b===hot?2:.5)+b.z)):order;
  for(const k of list){if(!k.tex)continue;const q=pose(k,z,p,t,d,cx,cy),w=d-q[2],vis=clamp((w-.10)/.22);if(vis<=0||q[1]<-d*1.6)continue;const al=k.al*vis*clamp(q[7]*3),fog=clamp((w-d)*.16,0,.16)+any*.86*(1-k.op)*(k.op>0?1-k.op:1);if(al<=.003)continue;
    gl.uniform3f(U.R,q[3],q[4],q[5]);gl.uniform2f(U.S,k.w*q[6],k.h*q[6]);const lift=.012+.03*k.hov+.02*k.op+.018*Math.max(0,k.z+.3);
    gl.uniform4f(U.P,q[0]+lift*.35,q[1]-lift,q[2]-.004,r);gl.uniform1f(U.B,bend*(k.b>.5?1:.7));gl.uniform1f(U.L,1);gl.uniform1f(U.O,al*(1-any*.8*(1-k.op)));gl.drawArrays(gl.TRIANGLE_STRIP,0,g.length/2);
    gl.uniform4f(U.P,q[0],q[1],q[2],r);gl.uniform1f(U.L,0);gl.uniform1f(U.O,al);gl.uniform1f(U.F,clamp(fog));gl.bindTexture(gl.TEXTURE_2D,k.hi||k.tex);gl.drawArrays(gl.TRIANGLE_STRIP,0,g.length/2)}
};
const hit=(X,Y)=>{const {x:cx,y:cy,d,r,z,p}=cam,l=[...order].reverse();for(const k of l){const q=pose(k,z,p,t,d,cx,cy),w=d-q[2];if(w<.2||q[7]<.5)continue;const c=Math.cos(r),s=Math.sin(r),dx=q[0]-cx,dy=q[1]-cy,sx=W/2+(dx*c-dy*s)*H/w,sy=H/2-(dx*s+dy*c)*H/w,a=q[5]+r,ux=X-sx,uy=-(Y-sy),lx=ux*Math.cos(a)+uy*Math.sin(a),ly=-ux*Math.sin(a)+uy*Math.cos(a);if(Math.abs(lx)<k.w*q[6]*H/w/2&&Math.abs(ly)<k.h*q[6]*H/w/2)return k}return null};
const shut=()=>{open=null;about.classList.remove('on')};
const show=k=>{open=k;about.innerHTML=`${esc(k.p.a)}. <span class="grey">${esc(k.p.c)}. <a style="pointer-events:auto" href="posters/${k.p.s}.jpg" target="_blank">full size</a></span>`;about.classList.add('on');if(!k.hi)load('posters/'+k.p.s+'.jpg',x=>k.hi=x)};
const xy=e=>{const b=stage.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;ptr=xy(e);mx=ptr[0]/W*2-1;my=1-ptr[1]/H*2});stage.addEventListener('pointerleave',()=>{ptr=null;mx=my=0});
cv.addEventListener('click',e=>{const q=xy(e);if(open){shut();return}const k=cam.p>.12&&cam.p<.83?hit(q[0],q[1]):null;if(k)show(k);else{const h=H/cam.d;if(Math.abs(q[0]-W/2)<h/2&&Math.abs(q[1]-H/2)<h*.5625/2)v.onclick()}});
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
$$('.names button').forEach(b=>{b.onclick=()=>{const k=K.find(q=>q.n===+b.dataset.i);scrollTo({top:zone.offsetTop+len*.7});cur=.7;show(k)}});
new IntersectionObserver(([e])=>{seen=e.isIntersecting}).observe(stage);ready(size);loop(draw);
}}
