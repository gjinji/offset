const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,G='https://github.com/gjinji/offset';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const by=s=>P.find(p=>p.s===s),esc=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const pic=(p,big,lazy=1)=>`<img src="${big?'posters':'t'}/${p.s}.jpg" width="${Math.round(440*p.r)}" height="440" ${lazy?'loading="lazy"':''} alt="poster: ${esc(p.a)}">`;
const card=(p,big,st='')=>`<a href="posters/${p.s}.jpg" target="_blank" style="${st}">${pic(p,big)}</a>`;
// one from each set in turn, so colour, night and snow keep taking over from each other
const mixed=(()=>{const q=['canary','london','alps','metro'].map(g=>P.filter(p=>p.g===g)),o=[];while(o.length<P.length){const a=q.map((l,i)=>[l.length/[22,20,10,10][i],i]).sort((a,b)=>b[0]-a[0])[0][1];o.push(q[a].shift())}return o})();
// the film: silent by itself, sound when asked
function film(box,controls){box.innerHTML='<video autoplay muted loop playsinline preload="auto" aria-label="the offset film. someone asks for a poster for canary wharf, a black dot works through every step, and sixty two posters appear."><source src="film-small.mp4" type="video/mp4" media="(max-width:700px)"><source src="film.mp4" type="video/mp4"></video>';
  const v=$('video',box);controls.innerHTML='<button type="button">play it with sound.</button><button type="button" class="grey">pause</button>';const [s,p]=controls.children;
  const label=()=>{s.textContent=v.muted?'play it with sound.':'sound off.';p.textContent=v.paused?'play':'pause'};
  const loud=()=>{if(v.muted){v.currentTime=0;v.muted=false;v.play().catch(()=>{v.muted=true;label()})}else v.muted=true;label()};
  s.onclick=loud;v.onclick=loud;p.onclick=()=>v.paused?v.play():v.pause();v.onplay=v.onpause=v.onvolumechange=label;if(still){v.autoplay=false;v.pause();v.poster='film.jpg'}return v}
// jump to a moment. some servers can't send the middle of a file, so then the whole film is fetched once and played from memory
let whole;const seek=async(v,t)=>{v.currentTime=t;v.play().catch(()=>{});await new Promise(r=>setTimeout(r,350));if(Math.abs(v.currentTime-t)<1.5||whole)return;
  whole=fetch(v.currentSrc,{cache:'no-store'}).then(r=>r.blob()).then(URL.createObjectURL);try{const u=await whole;v.src=u;v.addEventListener('loadedmetadata',()=>{v.currentTime=t;v.play().catch(()=>{})},{once:true})}catch{whole=0}};
const copies=()=>{const r=document.createElement('p');r.className='said';r.setAttribute('role','status');document.body.append(r);$$('.cmd').forEach(b=>b.onclick=async()=>{const t=b.dataset.t||(b.dataset.t=b.textContent);try{await navigator.clipboard.writeText(t);b.textContent='copied.';r.textContent='copied'}catch{getSelection().selectAllChildren(b);return}setTimeout(()=>b.textContent=t,1100)})};
const split=el=>{const out=[];(function walk(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(t=>{if(!t.trim()){if(t)f.append(' ');return}const s=document.createElement('span');s.className='w';s.textContent=t;out.push(s);f.append(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})})(el);return out};
const fill=(ws,p)=>{const at=p*(ws.length+4);ws.forEach((w,i)=>{const o=clamp((at-i)/4).toFixed(2);if(w._o!==o){w._o=o;w.style.setProperty('--on',o)}})};
// rows that always run edge to edge
const rows=(el,list,want,g)=>{const W=el.clientWidth,n=list.length,best=[0],cut=[0],c=[...el.children];el.style.cssText+=`;display:flex;flex-wrap:wrap;gap:${g}px`;
  for(let j=1;j<=n;j++){best[j]=1/0;let s=0;for(let i=j;i>0;i--){s+=list[i-1].r;const h=(W-g*(j-i))/s,k=best[i-1]+((h-want)/want)**2;if(k<best[j]){best[j]=k;cut[j]=i-1}if(h<want*.3)break}}
  for(let j=n;j>0;j=cut[j]){const i=cut[j],s=list.slice(i,j).reduce((a,p)=>a+p.r,0),h=(W-g*(j-i-1))/s;for(let k=i;k<j;k++){c[k].style.flex=`0 0 ${h*list[k].r-.02}px`;c[k].style.height=h+'px';const m=c[k].firstElementChild;m.style.width='100%';m.style.height='100%';m.style.objectFit='cover'}}};
const T={intro:'three design skills for claude.',
 skills:[['offset-posters.','for posters, flyers, event artwork and collages.'],['offset-web.','for personal sites and portfolios, told as a scroll.'],['offset-design.','for shops, menus, app screens and event pages.']],
 install:'<p>install it in claude code.</p><button class="cmd" type="button">/plugin marketplace add gjinji/offset</button><button class="cmd" type="button">/plugin install offset@gjinji</button><p style="margin-top:.8em">or in any other coding agent.</p><button class="cmd" type="button">npx skills add gjinji/offset</button><p style="margin-top:.8em">or <a href="'+G+'/tree/main/downloads">download a zip</a> and upload it to the claude app as a skill.</p>',
 licence:'the skills are mit licensed, so use them for anything. the posters aren’t, because the photos belong to other people.',
 links:'<a href="'+G+'">github</a> <a href="'+G+'/blob/main/PROCESS.md">process</a> <a href="credits.html">credits</a> <a href="'+G+'/blob/main/LICENSE">licence</a>'};
const ready=f=>document.fonts.ready.then(()=>{f();let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(f,60)})});
const loop=f=>{const r=n=>{f(n);requestAnimationFrame(r)};requestAnimationFrame(r)};
