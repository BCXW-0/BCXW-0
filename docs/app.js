const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const gh=ghRoot
const icons={
 contents:'<path d="M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11"/>',
 bookmark:'<path d="M6 3h12a1 1 0 011 1v17l-7-5-7 5V4a1 1 0 011-1Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 close:'<path d="m6 6 12 12m0-12L6 18"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.63 22.4c.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.27-1.68-1.27-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.95.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.3 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.48 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.42.36.78 1.06.78 2.14v3.18c0 .31.2.66.79.55A11.5 11.5 0 0 0 12 .8"/>',
 pen:'<path d="M3 21 16 8m-10 10 1-8 7-7a5 5 0 0 1 7 7l-4 4h-4l2 2-3 2z"/>',
 repo:'<path d="M3 7V5q0-2 2-2h5l2 3h7q2 0 2 2v11q0 2-2 2H5q-2 0-2-2V7Zm0 2h18"/>',
 disc:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.8"/><path d="M6 12a6 6 0 0 1 6-6m0 12a6 6 0 0 0 6-6"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M8 4.5l9 5"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m3 17 5-4 4 3 5-6 4 5"/>',
 focus:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/><circle cx="12" cy="12" r="4"/>',
 keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.2M9 9h.2M13 9h.2M17 9h.2M5 12h.2M9 12h.2M13 12h.2M17 12h.2M8 15h8"/>',
 music:'<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="17" rx="3" ry="2.5"/><ellipse cx="17" cy="15" rx="3" ry="2.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
}
function icon(k,n=22){return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`}
$$('[data-i]').forEach(n=>n.innerHTML=icon(n.dataset.i))
const main=$('#view'),dialog=$('dialog'),input=$('#q')
const ext=(url,body,cls='')=>`<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${body}</a>`
const heading=(key,title,en,more='',url='')=>`<div class="head"><h2>${icon(key,25)}${title}</h2><span class="hand">${en}</span>${more?`<a href="#/${url}">${more}</a>`:''}</div>`
const autograph=`<div class="name"><h1>小虾丸的窗边</h1><svg class="flourish" viewBox="0 0 120 95" aria-hidden="true"><g fill="#ffcc89"><path d="M43 8Q43 39 67 42Q43 45 40 74Q38 46 15 44Q41 41 43 8M79 0Q80 15 93 17Q79 19 78 35Q77 19 64 18Q77 15 79 0M87 52Q88 62 96 63Q88 64 87 75Q86 65 78 64Q86 63 87 52"/></g></svg><svg class="underline" viewBox="0 0 420 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 23Q135 -7 387 9Q416 14 387 16Q272 14 195 25" fill="none" stroke="#ffb578" stroke-width="3" stroke-linecap="round"/></svg></div>`
const heroMarkup=`<section class="hero"><div class="air" aria-hidden="true"></div><button id="hairpin" aria-label="点亮小虾丸发夹上的猫咪星座" aria-pressed="false" title="点亮猫咪星座"></button><canvas class="glass" aria-hidden="true"></canvas><div class="wrap heroCopy">
${autograph}
<p>你好，我是 <b>xiawan</b>。<br>写舞萌插件，研究情感识别，<span style="white-space:nowrap">也给小虾丸写曲子。</span></p>
</div></section>
`
function meta(p){return `<div class="meta"><span>${p.category}</span><span>${icon('clock',15)}${p.minutes} 分钟</span></div>`}
function symbol(p){return `<span class="sym ${p[4]}">${icon(p[4],25)}</span>`}
function projectSmall(p){return ext(gh+p[0],symbol(p)+`<div><h3>${p[1]}</h3><span>${p[3]}</span></div>`,'compact')}
function pageHead(title,en){return `<div class="pageTitle"><h1>${title}</h1><i class="hand">${en}</i></div>`}
const findNote=slug=>posts.find(p=>p.slug===slug),findWork=slug=>pieces.find(p=>p.slug===slug)
const homeTeasers=['mv','eyes','maimai','gif']
function home(){
 return heroMarkup+`<section class="miniGallery">${heading('image','作品选','Works','看全部作品','works')}${tiles()}</section>
 <section class="feed">${heading('pen','窗边手记','Notes','全部手记','notes')}${resumeCard()}${homeTeasers.map(slug=>postRow(findNote(slug))).join('')}</section>`
}
$('#shelfProjects').innerHTML=`${heading('repo','开源项目','Projects','全部项目','projects')}${[0,1,2,4].map(i=>projectSmall(projects[i])).join('')}
 <div class="playShelf"><strong>窗边小玩具</strong><a href="#/play/letter">画一张回信 →</a><a href="#/play/rating">试算舞萌涨分 →</a></div>
 <a class="listening" href="#/works/piano">${art('score.svg','')}<div><span>小虾丸的角色印象曲</span><strong>A Bashful Crescendo</strong><small>Piano.ver · xiaaaaaaawan</small></div></a>`
function postRow(p){return `<a class="postRow" href="#/post/${p.slug}">${art(p.art,'','pic-'+p.slug,true)}<div>${meta(p)}<h3>${p.title}</h3><p>${p.summary}</p></div></a>`}
function tiles(active='',detail=false){
 return `<div class="tiles ${detail?'wideTiles':''}">${pieces.filter(w=>w.slug!==active).map(w=>`<a href="#/works/${w.slug}" class="tile item-${w.slug}"><div class="tileImage">${art(w.img,'')}<i aria-hidden="true">↗</i></div><div class="tileText"><small>${w.kind}</small><h3>${w.slug==='piano'?w.title:w.line}</h3>${detail?`<p>${w.intro}</p>`:''}</div></a>`).join('')}</div>`
}
function allWorks(){
 return `<section class="worksIndex pageSpace">${pageHead('作品集','Works')}<p class="pageLead">小虾丸的壁纸、表情、模型和音乐。</p>${tiles('',true)}</section>`
}
function albumPage(w){
 return `<section class="workView pageSpace recordPage">
 <a class="back" href="#/works">作品集</a>
 <div class="viewgrid recordGrid">
  <div class="exhibit"><div class="albumPic">${art(w.img,w.alt)}</div></div>
  <div class="walltext"><span class="credit">写给小虾丸的角色印象曲</span>
  <h1>${w.title}</h1><div class="composer">作曲 <span class="hand">xiaaaaaaawan</span></div>
  ${playerFig()}</div>
 </div>
 <div class="also">${heading('image','其他作品','Works')}${tiles(w.slug)}</div></section>`
}
function workPage(w){
 if(w.slug==='piano')return albumPage(w)
 const p=findNote(w.post)
 const stage={winter:()=>clip('letter'),live:()=>clip('smile'),turn:angles}[w.slug]()
 const more=w.slug==='winter'?fig(`<div class="pad"><canvas class="glass" aria-label="划过玻璃，画一颗心"></canvas></div>`,'','signaturePad'):w.slug==='live'?eyeStudy():''
 return `<section class="workView pageSpace"><a class="back" href="#/works">← 作品集</a><div class="viewgrid">
 <div class="exhibit">${stage}</div><div class="walltext"><span class="credit">${w.kind} 　/　 ${w.medium}</span><h1>${w.title}</h1><p class="bigIntro">${w.intro}</p><p>${w.story}</p>${w.url?ext(w.url,w.label+' ↗','outLink'):''}
 <a class="readAlso" href="#/post/${w.post}"><small>${p.category}</small><strong>${p.title}</strong></a></div></div>
 ${more?`<div class="workInset"><h2>${w.slug==='live'?'半睁眼的星瞳':'写在玻璃上的回信'}</h2>${more}${w.slug==='winter'?'<a class="outLink" href="#/play/letter">画一张明信片</a>':''}</div>`:''}
 <div class="also">${heading('image','其他作品','Works')}${tiles(w.slug)}</div></section>`
}
function notePage(){
 return `<section class="wrap narrow">${pageHead('窗边手记','Notes')}${resumeCard()}<div class="filter" role="group" aria-label="按主题选择手记">${['全部','创作手记','开发手记','研究笔记'].map((k,i)=>`<button type="button" aria-pressed="${!i}">${k}</button>`).join('')}</div><div id="list">${posts.map(postRow).join('')}</div></section>`
}
function gallery(){
 return `<section class="wrap narrow catalog">${pageHead('开源项目','Projects')}
 ${Array.from(new Set(projects.map(p=>p[6]))).map(g=>`<h2 class="chapter">${g}</h2>${projects.filter(p=>p[6]===g).map(p=>`<article class="project">${symbol(p)}<div><h3>${p[1]}</h3><span>${p[3]}</span><p>${p[2]}</p><div class="links">${ext(gh+p[0],icon('github',17)+' 源码 ↗')}${p[5]?`<a href="#/post/${p[5]}">${findNote(p[5]).title}</a>`:''}</div></div></article>`).join('')}`).join('')}</section>`
}
function about(){
 return `<section class="pageSpace aboutPage"><div class="aboutIntro"><div>${pageHead('你好，我是 xiawan','')}<p>GitHub 上的名字是 <a href="${gh.slice(0,-1)}" target="_blank" rel="noopener">BCXW-0 ↗</a>。我写代码，做多模态情感识别实验，也给自己的角色写曲子。</p>
 <p>这位是小虾丸。最容易认出她的地方是眼睛。琥珀色里那两颗金星就是瞳孔。再往上找找，刘海上还有一枚虾寿司。</p>
 <p>我给小虾丸写的角色印象曲是 <a href="#/works/piano">A Bashful Crescendo - Piano.ver</a>。</p>
 <p>在我做的圣诞壁纸里，她站在窗里，用手指在起雾的玻璃上写字。你在另一边挪动鼠标，能给她画一颗心。这就是我把博客也安在窗边的原因。</p>
 <a class="outLink" href="#/works/winter">看她收到的那颗心 →</a></div>
 <a href="#/works/live" class="portrait">${art('live.webp','小虾丸的橘色猫耳、星瞳和红白虾寿司发夹')}<span class="hand">Xiawan</span></a></div>
 <div class="aboutLinks"><h2>从这里开始读</h2>
 ${[['maimai','打舞萌时，我想知道下一把能涨几分。'],['emotion','同一批录音，两个模型，完全不同的错法。'],['mv','做音乐视频时，怎么让星星跟得上琴声？']].map(([slug,t])=>`<a href="#/post/${slug}">${art(findNote(slug).art,'')}<span>${t}<strong>${findNote(slug).title}</strong></span></a>`).join('')}</div></section>`
}

function listing(block){
 const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 return `<figure class="sourceBlock"><figcaption>${safe(block[0])}</figcaption><pre tabindex="0"><code>${safe(block[1])}</code></pre></figure>`
}
function paragraph(t){
 const words=/(_filter_by_target|bedrock_server\.exe|runtime-install\.json|server\.properties|level-name|\.staging|image\/gif|-ValidateOnly|server\/worlds)/g
 return '<p>'+t.replace(words,'<code>$1</code>')+'</p>'
}
function read(p){
 const w=findWork(p.work),next=findNote(p.related)
 const hero=fig(art(p.art,w?w.alt:p.coverCaption,'paperImg pic-'+p.slug),p.coverCaption,'leadImage')
 return `<div class="paperWrap"><article class="wrap prose paper" data-post="${p.slug}">
 ${paperTools(p)}${meta(p)}<h1>${p.title}</h1><p class="deck">${p.lead}</p>
 ${hero}
 ${p.sections.map((s,i)=>`<section class="passage" id="para${i}"><h2 tabindex="-1">${s.heading}</h2>${s.paragraphs.map(paragraph).join('')}${s.listing?listing(s.listing):''}${figures(s.figure)}</section>`).join('')}
 ${w?`<a class="relatedWork" href="#/works/${w.slug}">${art(w.img,'')}<span><small>在作品集里${({turn:'换个角度',winter:'看《回信》片段',live:'看表情对照',piano:'听钢琴曲'})[w.slug]}</small><strong>${w.title}</strong></span></a>`:''}
 ${p.sources.length?`<div class="sources">${p.sources.map(s=>ext(s.url,s.label+' ↗')).join('')}</div>`:''}
 ${['maimai','window'].includes(p.slug)?`<a class="toyInvite" href="#/play/${p.slug==='maimai'?'rating':'letter'}">${p.slug==='maimai'?'用自己的成绩试算一次':'在玻璃上画一张回信'} →</a>`:''}
 <a class="next" href="#/post/${next.slug}">接着读<strong>${next.title}</strong></a></article>
 <aside class="outline"><strong>这一篇</strong>${p.sections.map((s,i)=>`<button data-go="para${i}">${s.heading}</button>`).join('')}<button data-go="top">回到开头 ↑</button></aside>${phoneRail(p)}</div>`
}
function setupOutline(){
 const buttons=$$('.outline [data-go]')
 if(!buttons.length)return
 const blocks=$$('.passage')
 function update(){
  let n=blocks.reduce((n,s,i)=>s.getBoundingClientRect().top<window.innerHeight*.45?i:n,-1)
  buttons.forEach((b,i)=>b.classList.toggle('active',i===n))
 }
 buttons.forEach(b=>b.onclick=()=>{
  const target=b.dataset.go==='top'?$('.paper h1'):$('#'+b.dataset.go+' h2')
  target.setAttribute('tabindex','-1')
  target.focus({preventScroll:true})
  window.scrollTo({top:b.dataset.go==='top'?0:target.getBoundingClientRect().top+scrollY-52,behavior:reduceMotion()?'instant':'smooth'})
 })
 window.addEventListener('scroll',update,{passive:true})
 update()
 const dispose=cancel
 cancel=()=>{window.removeEventListener('scroll',update);dispose()}
}
let cancel=()=>{}

function glass(canvas){
 const ctx=canvas.getContext('2d'),reduce=reduceMotion
 let w,h,last=null,run=0,points=[],drawing=false
 function resize(){const d=Math.min(devicePixelRatio,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);last=null}
 const obs=new ResizeObserver(resize);obs.observe(canvas);resize()
 function frame(now){ctx.clearRect(0,0,w,h);points=points.filter(p=>now-p.t<1400)
 for(const p of points){let f=Math.max(0,1-(now-p.t)/1400);ctx.globalAlpha=f;ctx.fillStyle=p.c;ctx.shadowBlur=8;ctx.shadowColor=p.c;const s=p.size*(reduce()?1:f),x=p.x,y=p.y+(reduce()?0:8*(1-f))
 ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x+1,y-1,x+s*.75,y);ctx.quadraticCurveTo(x+1,y+1,x,y+s);ctx.quadraticCurveTo(x-1,y+1,x-s*.75,y);ctx.quadraticCurveTo(x-1,y-1,x,y-s);ctx.fill()}
 run=points.length?requestAnimationFrame(frame):0}
 function mark(e){if(!drawing&&(e.pointerType!=='mouse'||reduce()||!canvas.closest('.hero')))return
 const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
 if(x<0||x>w||y<0||y>h){last=null;return}
 const dist=last?Math.hypot(last.x-x,last.y-y):0
 if(last&&dist<6)return
 const steps=dist>100?1:Math.max(1,Math.floor(dist/6)),t=performance.now()
 for(let i=1;i<=steps;i++){const f=i/steps;points.push({x:last?last.x*(1-f)+x*f:x,y:last?last.y*(1-f)+y*f:y,t,size:2+Math.random()*5,c:Math.random()<.5?'#ffcf89':'#e5f1ff'})}
 last={x,y};if(points.length>210)points=points.slice(-210);if(!run)run=requestAnimationFrame(frame)}
 canvas.onpointerdown=e=>{drawing=true;last=null;mark(e)};canvas.onpointermove=mark
 canvas.onpointerleave=canvas.onpointerup=canvas.onpointercancel=()=>{last=null;drawing=false}
 cancel=()=>{obs.disconnect();cancelAnimationFrame(run)}
}
const past=new Map()
let entry,routeName='',jumpTo='',pendingArt,fromList=false,navSerial=0
if('scrollRestoration' in history)history.scrollRestoration='manual'
function transitionArt(previous){
 if(!previous||reduceMotion()||previous.rect.width<2||innerWidth<700||scrollY>5)return
 const target=$('.paperImg')||$('.albumPic img')
 if(!target||target.getAttribute('src')!==previous.src)return
 const home=target.getBoundingClientRect(),from=previous.rect
 if(home.bottom<0||from.top>innerHeight||home.width<4)return
 const pic=target.cloneNode()
 pic.className='transportImg';pic.alt='';pic.setAttribute('aria-hidden','true')
 Object.assign(pic.style,{width:home.width+'px',height:home.height+'px',left:home.left+'px',top:home.top+'px',objectPosition:getComputedStyle(target).objectPosition})
 document.body.appendChild(pic)
 pic.animate([
  {transform:`translate(${from.left-home.left}px,${from.top-home.top}px) scale(${from.width/home.width},${from.height/home.height})`,opacity:.96},
  {transform:'none',opacity:1,offset:.8},{transform:'none',opacity:0}
 ],{duration:335,easing:'cubic-bezier(.2,.69,.31,1)'}).finished.catch(()=>{}).finally(()=>pic.remove())
}
function selectFilter(f){
 if(!$('#list'))return
 $$('.filter button').forEach(n=>n.setAttribute('aria-pressed',n.textContent===f))
 $('#list').innerHTML=posts.filter(p=>f==='全部'||p.category===f).map(postRow).join('')
}
function recordRoute(){
 if(!entry)return
 clearTimeout(readingTimer)
 rememberReading()
 const rec={y:scrollY,filter:$('.filter [aria-pressed="true"]')?.textContent,from:fromList,
  focus:document.activeElement?.closest?.('a')?.hash,
  angle:$('.turns [aria-pressed="true"]')?.dataset.choice,eye:$('#openness')?.value,grin:$('#grin')?.getAttribute('aria-pressed')==='true',goal:$('#rating')?.value}
 past.set(entry,rec)
 if(past.size>70)past.delete(past.keys().next().value)
}
function render(){
 const before=$('nav a[aria-current]')?.getBoundingClientRect()
 const id=++navSerial
 const previous=routeName,remember=jumpTo
 recordRoute()
 cancel();cancel=()=>{};dialog.close();$('#sheet').close()
 if(location.hash.split('?')[0]==='#/post/piano')history.replaceState(history.state,'','#/works/piano')
 const [,page,slug]=location.hash.split('/'),p=findNote(slug),w=findWork(slug),t=toys.find(n=>n.slug===slug)
 const current=page==='post'&&p?'notes':(['projects','about','notes','works','saved','play'].includes(page)?page:'')
 const route=location.hash||'#/'
 let key=history.state?.xiawanPage
 let restored=key?past.get(key):null
 if(!key||key===entry){
  key=performance.timeOrigin+'-'+id
  try{history.replaceState({...(history.state||{}),xiawanPage:key},'')}catch{}
  restored=null
 }
 entry=key;routeName=route
 fromList=restored?restored.from:(page==='post'&&['#/notes','#/saved'].includes(previous)?previous:false)
 $$('nav a').forEach(a=>a.hash==='#/'+current?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 $('#bookmarks').classList.toggle('current',current==='saved')
 $('#main').classList.toggle('isHome',!current)
 document.body.classList.toggle('isReading',page==='post'&&!!p)
 document.body.dataset.route=page||'home'
 main.innerHTML=page==='post'&&p?read(p):current==='notes'?notePage():current==='projects'?gallery():current==='works'?(w?workPage(w):allWorks()):current==='saved'?bookshelf():current==='play'?(t?labPage(t):labIndex()):current==='about'?about():home()
 if($('.paper')&&fromList==='#/saved'){$('.paperTools .back').textContent='← 我的书签';$('.paperTools .back').href='#/saved'}
 document.title=(current?$('main h1').textContent+' · ':'')+'小虾丸的窗边'
 if($('.glass'))glass($('.glass'))
 if($('#list')){
  if(restored?.filter)selectFilter(restored.filter)
  $$('.filter button').forEach(b=>b.onclick=()=>{
   selectFilter(b.textContent)
   if(!reduceMotion())$('#list').animate([{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],{duration:180})
  })
 }
 setupDemos()
 wirePhotos()
 if($('#chartDs'))setupRating()
 if($('#inkCanvas'))setupCard()
 if(restored){
  if(restored.angle!=null)$('.turns [data-choice="'+restored.angle+'"]')?.click()
  if(restored.goal&&$('#rating')){$('#rating').value=restored.goal;$('#rating').oninput()}
  if(restored.eye&&$('#openness')){$('#openness').value=restored.eye;$('#openness').oninput();if(restored.grin)$('#grin').click()}
 }
 if(id>1)$('#main').focus({preventScroll:true})
 window.scrollTo(0,restored?.y||0)
 if(remember==='reading')returnTo(reader.last)
 else if(remember)document.querySelector('.passage .'+remember)?.scrollIntoView({block:'center'})
 setupOutline()
 if(before&&!reduceMotion()&&current!=='saved'){
  const active=$('nav a[aria-current]')
  if(active){
   const box=active.getBoundingClientRect()
   if(before.x!==box.x){
    const line=document.createElement('i');line.className='glideLine';active.appendChild(line);active.classList.add('moving')
    line.animate([{transform:`translateX(${before.x-box.x}px) scaleX(${before.width/box.width})`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.18,.75,.25,1)'}).finished.catch(()=>{}).finally(()=>{line.remove();active.classList.remove('moving')})
   }
  }
 }
 if(restored?.focus&&restored.focus.startsWith('#/'))Array.from(main.querySelectorAll('a')).find(a=>a.hash===restored.focus)?.focus({preventScroll:true})
 document.dispatchEvent(new Event('windowpage'))
 transitionArt(pendingArt);pendingArt=null;jumpTo=''
}
$('#sheetClose').onclick=()=>$('#sheet').close()
$('#sheet').onclick=e=>{if(e.target===$('#sheet')||e.target.closest('a'))$('#sheet').close()}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.button||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
 const el=e.target.closest('a,button')
 if(!el)return
 if(el.matches('[data-save]'))flipFavorite(el.dataset.save)
 if(el.matches('[data-forget]')){reader.last=null;storeReader();$$('.resumeRow').forEach(a=>a.remove());toastUI('已移除续读记录')}
 if(el.matches('[data-prefs]')){$('#sheet').close();prefs()}
 if(el.matches('[data-outline]'))toc()
 if(el.matches('[data-top]'))$('.outline [data-go="top"]').click()
 if(el.matches('a.skip')){e.preventDefault();$('#main').focus();return}
 if(!el.matches('a[href^="#/"]'))return
 if(el.matches('[data-return]')&&fromList&&el.hash===fromList){e.preventDefault();history.back();return}
 if(el.hash===routeName){
  e.preventDefault()
  $('#main').focus({preventScroll:true})
  window.scrollTo({top:0,behavior:reduceMotion()?'instant':'smooth'})
  return
 }
 jumpTo=el.hasAttribute('data-continue')?'reading':el.dataset.exhibit||''
 const photo=el.querySelector('img')
 pendingArt=photo?.naturalWidth?{rect:photo.getBoundingClientRect(),src:photo.getAttribute('src')}:null
})
function search(){
 const q=input.value.toLowerCase().normalize('NFKC').trim(),matches=s=>s.toLowerCase().normalize('NFKC').includes(q)
 const a=posts.filter(p=>matches([p.title,p.category,p.summary,p.lead,p.coverCaption,...p.sections.flatMap(s=>[s.heading,...s.paragraphs,...(s.listing||[])])].join(' '))).map(p=>`<a href="#/post/${p.slug}"><span>${p.category}</span>${p.title}</a>`)
 const b=projects.filter(p=>matches(p.slice(0,4).join(' '))).map(p=>ext(gh+p[0],'<span>GitHub</span>'+p[1]+' ↗'))
 const c=pieces.filter(w=>matches([w.title,w.kind,w.medium,w.line,w.intro,w.story,w.keywords].join(' '))).map(w=>`<a href="#/works/${w.slug}"><span>作品</span>${w.title}</a>`)
 const d=toys.filter(t=>matches([t.title,t.action,t.caption,t.slug,'小玩具',t.slug==='letter'?'明信片 画画':'舞萌 B50 计算器'].join(' '))).map(t=>`<a href="#/play/${t.slug}"><span>小玩具</span>${t.title}</a>`)
 $('.result').innerHTML=c.concat(d,a,b).join('')||'<p>没找到。可以试试「星瞳」「舞萌」或「钢琴」。</p>'
 $('.result').scrollTop=0
}
dialog.addEventListener('keydown',e=>{
 if(e.isComposing)return
 const hits=$$('.result a')
 if(!hits.length)return
 if(e.key==='Enter'&&e.target===input){e.preventDefault();hits[0].click()}
 else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  const ix=hits.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)
  if(ix===-1)input.focus()
  else (ix<0?hits.at(-1):hits[ix]||input).focus()
 }
})

$('#open').onclick=()=>{input.value='';search();dialog.showModal();input.focus()}
$('#close').onclick=()=>dialog.close();input.oninput=search
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()}
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.matches('input,textarea,select,[contenteditable]')&&!$('dialog[open]')&&!e.ctrlKey&&!e.altKey&&!e.metaKey){e.preventDefault();$('#open').click()}})
window.addEventListener('hashchange',render);render()
