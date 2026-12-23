---
name: "offset-web"
description: "Use for personal sites, portfolios and landing pages told as a scroll: black and white, a few true sentences set enormous, words that fill as you scroll, real photos, dots and physics."
---

# offset web

How to design, write and build a website that belongs to one person. By alex gjinji, part of offset.

The idea in one line: **a few true sentences set enormous, real images living inside them, and motion that makes the reading feel alive.** No template would produce it, and nothing is there just to fill space.

This is a way of deciding, not a skin. When the project is for someone or something else, keep the principles and find that subject's own signature. Giving a photographer and a barber shop the same page is a failure of this skill.

## Work in this order

1. **Get real material first.** Ask for facts, photos and opinions, or read what is already there. Bad source images make bad sites, so say early if they are too small, and ask for better ones.
2. **Research, then extract principles.** Look at how good sites solved the same layout problem. When someone sends references, take the reason each one works (spacing, grid, hierarchy), not its look. Never mash them together.
3. **Decide the hierarchy before the look.** What is noticed first, what must not compete with it, what the visitor should leave remembering.
4. **Choose one signature idea**, and at most two supporting ones. Several effects competing is overboard, and none at all is forgettable.
5. **Build it, look at it on a phone and a laptop, then delete.** For each element ask what is lost without it. If the answer is nothing, remove it rather than making it subtler.
6. **Show something early.** A reaction to a real screen is worth more than a long plan.
7. **Ask before anything goes live.** Say what will change and wait for a yes. This applies to pushes, link previews and domains.

## The look

| thing | default |
|---|---|
| colour | pure `#fff` and `#000`. Sections alternate between them and the whole page flips together, including the header |
| accent | none, or one word in one colour that belongs to the subject (a shop in its own yellow, say) |
| type | one family, self-hosted, chosen for the job. Set the real headline in ten or more faces, look, and pick the one that belongs to the subject. Geist everywhere looks generic. Small print goes in the same family |
| statement size | `clamp(34px, 6.4vw, 120px)`, line-height `1.05`, letter-spacing `-.045em` |
| small text | 15 to 16px, and very little of it. No sizes in between: the gap is the drama |
| edges | `clamp(18px, 2.8vw, 48px)` side padding, text aligned left, sitting straight on the page with no box around it |
| header | name on the left, two or three plain words on the right, no bar, no button |
| case | follow the voice of the person or brand. Lowercase only when they write that way themselves |
| photos | at their true aspect ratio, whole, big. Never squashed, never cropped to fit a layout |
| cutouts | clean transparent PNGs, scaled so they sit with the text and do not bury it |

Space and scale do the work that cards, borders and labels usually do. If a border is propping up weak hierarchy, fix the hierarchy.

## Signature moves

Pick what suits the content. Each has a job, which is the reason it is allowed.

- **Words that fill as you scroll.** The anchor. It sets reading pace, so use it for sentences worth reading slowly.
- **Diving into a photo.** A small image sits inside the sentence like a word, then the page travels through the text into it at full size. This is the "wow", so use it for the strongest images only.
- **Lines that move like they read.** A line about speed rushes in sideways; a line about collecting drops from above. The movement has to mean the sentence.
- **Things that fall and pile up.** Real physics on real objects, different every visit, and you can pick them up and throw them.
- **Dots.** Ordered dither for photos arriving, charts and textures. A good ingredient, a tiring theme.
- **A joke in the small print.** For example, "a random walk, not my actual returns" under a chart.

A long scroll is fine and can be part of the magic, so do not shorten a page only because it is long. Do remove any stretch where the screen is blank.

## Code to start from

These run together as written once you add an `@font-face` for the chosen typeface, swap its name in for Geist in the CSS, and load matter.js before the script. Dragging the fallen objects is not included. Adapt freely.

```html
<header><a href="#top">name</a><nav aria-label="sections"><a href="#work">work</a><a href="#contact">contact</a></nav></header>
<main id="top">
  <section class="beat" data-tone="0"><div class="stage">
    <h1 class="line">a true sentence with <span class="slot" style="--r:3/2"></span> a photo living inside it.</h1>
    <figure class="pic" style="--r:3/2"><img src="photo.jpg" alt="what is in the photo" width="1800" height="1200"></figure>
  </div></section>
  <section class="beat fall" data-tone="1"><div class="stage">
    <p class="line">a sentence about the things that land underneath it.</p>
    <img class="item" src="cutout.png" alt="the object">
  </div></section>
</main>
```

```css
:root{--pad:clamp(18px,2.8vw,48px);--bg:#fff;--ink:#000;--vh:1vh}
@supports(height:1svh){:root{--vh:1svh}}
*{box-sizing:border-box;margin:0;min-width:0}
body{background:var(--bg);color:var(--ink);font:500 16px/1.4 Geist,"Helvetica Neue",Arial,sans-serif;overflow-x:clip}
a{color:inherit}:focus-visible{outline:3px solid currentColor;outline-offset:4px}
header{position:fixed;inset:0 0 auto;z-index:9;height:60px;display:flex;justify-content:space-between;align-items:center;padding:0 var(--pad)}
header a{padding:12px 0;text-decoration:none}nav{display:flex;gap:22px}
.line{font-size:clamp(34px,6.4vw,120px);line-height:1.05;letter-spacing:-.045em;font-weight:500}
.w{opacity:calc(.13 + .87*var(--on,1))}
/* no motion: the sentence, then its photo, plainly */
.beat{padding:calc(var(--vh)*14) var(--pad)}.slot{display:none}
.pic{aspect-ratio:var(--r);margin:48px auto 0;width:min(100%,calc(var(--vh)*84*(var(--r))))}
.pic img{display:block;width:100%;height:100%}.item{width:min(40vw,320px);margin-top:32px}
/* motion: added by the script only when the visitor allows it */
.flow .beat{padding:0;height:calc(var(--vh)*340)}
.flow .stage{position:sticky;top:0;height:calc(var(--vh)*100);overflow:hidden;display:flex;align-items:center;padding:60px var(--pad) 32px}
.flow .fall .stage{align-items:flex-start;padding-top:84px}
.flow .slot{display:inline-block;height:.84em;aspect-ratio:var(--r);vertical-align:-.1em;margin:0 .06em}
.flow .pic{position:absolute;left:0;top:0;margin:0;width:auto;aspect-ratio:auto;transform-origin:0 0;will-change:transform}
.flow .item{position:absolute;left:0;top:0;margin:0;width:clamp(120px,20vw,300px);visibility:hidden;touch-action:pan-y;user-select:none}
```

```js
const flow=!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(flow)document.documentElement.classList.add('flow');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);

// wrap words without flattening links or emphasis
const split=el=>{const out=[];(function walk(n){[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(t=>{
    if(!t.trim()){if(t)f.append(' ');return}
    const s=document.createElement('span');s.className='w';s.textContent=t;out.push(s);f.append(s)});c.replaceWith(f)}
  else if(c.nodeType===1&&!c.matches('.slot'))walk(c)})})(el);return out};

const beats=[...document.querySelectorAll('.beat')].map(el=>({el,stage:el.querySelector('.stage'),line:el.querySelector('.line'),
  words:flow?split(el.querySelector('.line')):[],slot:el.querySelector('.slot'),pic:el.querySelector('.pic'),items:[...el.querySelectorAll('.item')]}));

// measure once per resize, never per frame
const measure=()=>beats.forEach(b=>{b.line.style.transform='';b.top=b.el.offsetTop;b.len=b.el.offsetHeight-b.stage.offsetHeight;
  b.W=b.stage.clientWidth;b.H=b.stage.clientHeight;if(!b.pic)return;
  const s=b.stage.getBoundingClientRect(),q=b.slot.getBoundingClientRect(),l=b.line.getBoundingClientRect(),i=b.pic.querySelector('img'),r=i.getAttribute('width')/i.getAttribute('height');
  b.from={x:q.left-s.left,y:q.top-s.top,w:q.width};b.line.style.transformOrigin=`${q.left-l.left}px ${q.top-l.top}px`;
  const w=Math.min(b.W,(b.H-120)*r),h=w/r;b.to={x:(b.W-w)/2,y:(b.H-h)/2+10,w};
  b.pic.style.width=w+'px';b.pic.style.height=h+'px'});

const frame=()=>{const y=scrollY;let tone=beats[0].el.dataset.tone;beats.forEach(b=>{
  const p=clamp((y-b.top)/b.len);if(y>=b.top-b.H*.5)tone=b.el.dataset.tone;
  if(y<b.top-b.H||y>b.top+b.len+b.H)return;                       // off screen: do nothing
  const at=clamp(p/(b.pic||b.items.length?.42:.8))*(b.words.length+4);
  b.words.forEach((w,i)=>{const v=clamp((at-i)/4).toFixed(2);if(w._v!==v){w._v=v;w.style.setProperty('--on',v)}});
  if(b.pic){const e=ease(clamp((p-.48)/.36)),k=b.from.w/b.to.w,s=k*Math.pow(1/k,e);          // even zoom speed, not even pixels
    const f=(s-k)/(1-k),x=mix(b.from.x,b.to.x,f),t=mix(b.from.y,b.to.y,f);
    b.pic.style.transform=`translate(${x}px,${t}px) scale(${s})`;
    b.line.style.transform=e?`translate(${x-b.from.x}px,${t-b.from.y}px) scale(${s/k})`:'';b.line.style.opacity=1-clamp((e-.55)/.3)}
  if(b.items.length)fall(b,p)});
  const r=document.documentElement.style;r.setProperty('--bg',tone==='1'?'#000':'#fff');r.setProperty('--ink',tone==='1'?'#fff':'#000');
  requestAnimationFrame(frame)};

// real bodies that tumble and pile. needs matter.js. scrolling back up resets them, so they land differently next time
const fall=(b,p)=>{if(!window.Matter)return;const M=Matter;
  if(p<.3){if(b.eng){M.Engine.clear(b.eng);b.eng=null;b.items.forEach(e=>e.style.visibility='hidden')}return}
  if(!b.eng){b.eng=M.Engine.create({enableSleeping:true});b.eng.gravity.y=1.5;const o={isStatic:true,friction:.6};
    M.Composite.add(b.eng.world,[M.Bodies.rectangle(b.W/2,b.H+200,b.W*3,400,o),M.Bodies.rectangle(-200,0,400,b.H*8,o),M.Bodies.rectangle(b.W+200,0,400,b.H*8,o)]);
    b.bodies=b.items.map((e,i)=>{const w=e.offsetWidth,h=e.offsetHeight,x=clamp((i+.2+Math.random()*.6)/b.items.length*b.W,w/2,b.W-w/2),
      d=M.Bodies.rectangle(x,-h*(1+i*.8),w*.94,h*.9,{restitution:.34,friction:.55,angle:Math.random()*2-1});M.Composite.add(b.eng.world,d);return{e,d,w,h}})}
  const now=performance.now();b.acc=Math.min((b.acc||0)+now-(b.last||now),50);b.last=now;   // same speed on 60 and 120 Hz screens
  while(b.acc>=1000/60){M.Engine.update(b.eng,1000/60);b.acc-=1000/60}
  b.bodies.forEach(({e,d,w,h})=>{e.style.transform=`translate(${d.position.x-w/2}px,${d.position.y-h/2}px) rotate(${d.angle}rad)`;e.style.visibility='visible'})};

// ordered dots: draw any image or canvas into `out` at one dot per pixel, then show it with image-rendering:pixelated
const dots=(src,out,cols=220)=>{const r=(src.naturalHeight||src.height)/(src.naturalWidth||src.width);out.width=cols;out.height=Math.round(cols*r);
  const g=out.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,out.width,out.height);const m=g.getImageData(0,0,out.width,out.height),d=m.data;
  const b2=(x,y)=>(x/2+y*y*.75)%1,b8=(x,y)=>b2(x>>2,y>>2)*.0625+b2(x>>1,y>>1)*.25+b2(x&1,y&1);
  for(let y=0,i=0;y<out.height;y++)for(let x=0;x<out.width;x++,i+=4){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,v=l>b8(x&7,y&7)?255:0;d[i]=d[i+1]=d[i+2]=v}
  g.putImageData(m,0,0)};

if(flow){Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode().catch(()=>{}))]).then(()=>{measure();addEventListener('resize',measure);frame()})}
```

Lenis is a good match for smoothing the scroll. Keep native scrolling as the fallback and never hijack it.

## Words

- Write like the person talks, then tidy it. Short, true, specific.
- Warm and confident. It should read as professional without going stiff, and never as childish. Leave out cute taglines like "my little corner of the internet".
- No invented claims, numbers, clients or awards. If a line cannot be backed up, reword it until it is true. If someone wants something kept general, keep it general rather than naming it.
- Name real things: actual streets, artists, objects, lenses. Specifics are what make it theirs.
- Jokes stay deadpan and small. They work because everything around them is serious.
- End on something the visitor will remember, not "get in touch".
- Check the spelling of every name, especially when the brief was dictated.

## Leave out unless the project gives a real reason

Gradients and gradient blobs, glass, glow, floating particles, rounded cards, three-column feature grids, icon tiles, pill badges, small caps labels above headings, numbered section markers, fake metrics, testimonials or "trusted by" logos, stock photos passed off as their own, startup copy, emoji as decoration, custom cursors, and motion whose only point is showing that things can move.

## When someone says

| they say | so |
|---|---|
| "not overboard" | one strong idea with room around it, not five effects |
| "it's not special" | it went too safe. The signature idea is missing, so add that rather than decoration |
| the images look janky | an aspect ratio was forced or the source was too small. Check both first |
| "make the items smaller" | cutouts are fighting the sentence. Text wins |
| "this is dreadful" | start that part again from a different idea, do not tweak it |

When asked for a review, be straight: what works, what does not, and why. Real disagreement helps more than hype.

## Build quality

- **Smooth on every device.** Animate `transform` and `opacity`. Measure on resize, not per frame. Skip work for anything off screen. If frames get slow, lower the detail automatically instead of dropping frames.
- **Phones first in testing.** Use `svh` so browser bars do not cause jumps, 44px touch targets, and no sideways overflow at 320 to 430px wide. Anything draggable must still let the page scroll.
- **Photos always arrive.** `srcset`, explicit width and height, lazy loading below the first screen, and a retry if a phone drops the request.
- **Works without motion.** With reduced motion or no script, it is the sentence followed by the photo, complete and readable. Hover never hides anything important.
- **Readable for everyone.** Real text in the page, useful alt text, visible focus, one `h1`. Faint unread words are fine only because they finish at full contrast.
- **Finished edges.** Favicon, link preview image and description, credits for any photo that is not theirs, no leftover notes in the page code.

## Before showing it

Look at real screenshots at 390 and 1440 wide, at several scroll positions, and check:

1. Would someone remember one thing about this tomorrow? What is it?
2. Could this page belong to anybody else? If so, it is not finished.
3. Is anything on screen that would not be missed?
4. Is any screen blank, clipped, overlapping or squashed?
5. Is every sentence true, and does it sound like the person?

Then send it with a short note: what it is, the one thing to look at first, and anything still weak.