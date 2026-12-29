// Original renders, captured footage and diagrams. The portable version resolves these to inline URLs.
function asset(name){return window.XIAWAN_ART?.[name]||'./assets/'+name}
const art=(file,alt='',css='',lazy=false)=>`<img class="${css}" src="${asset(file)}" alt="${alt}" ${lazy?'loading="lazy"':''} decoding="async">`
const fig=(content,label,cls='')=>`<figure class="folioFig ${cls}">${content}${label?`<figcaption>${label}</figcaption>`:''}</figure>`
const choices=(key,items,initial=0)=>`<div class="choices" role="group" aria-label="${key}">${items.map((label,i)=>`<button type="button" data-choice="${i}" aria-pressed="${initial===i}">${label}</button>`).join('')}</div>`
function clip(id){
 const winter=id==='letter', caption=winter?'《隔窗的圣诞夜 · 回信》实机片段':'左为 Live05.1，中间为 Live06，右侧为缩小预览'
 return fig(`<div class="movie"><video controls playsinline preload="none" muted poster="${asset(winter?'winter.webp':'blink.webp')}" aria-label="${caption} 无声。"><source src="${asset(id+'.mp4')}" type="video/mp4"></video></div>`,caption+'（无声）','film')
}
const turns=[
 ['away.webp','朝右 45°','发夹转到远侧，饭团的白边紧挨着刘海的轮廓。'],
 ['frontal.webp','正面','发夹在画面右边。金星、虾寿司和一字夹，三件都能看清。'],
 ['toward.webp','朝左 45°','换到近侧，底下的米饭、朝外的虾尾和发夹之间的间隔都露出来了。'],
 ['side.webp','左侧面','转到 90°，刘海盖住了大半只眼睛，长发把身后的轮廓连了起来。']
]
function angles(){
 return fig(`<div class="turns"><div class="turnFrame">${turns.map(([path,name,desc],i)=>`<img ${i===1?'':'hidden'} src="${asset(path)}" alt="${name}，${desc}">`).join('')}</div>
 <div class="turnGuide">${choices('观察角度',turns.map(t=>t[1]),1)}<output aria-live="polite">${turns[1][2]}</output></div></div>`,'','angles')
}
function eye(row=2,before=false){
 return `<span style="--step:${row}" class="eyeCrop ${before?'before':''}">${art('eye-stages.webp','')}</span>`
}
function eyeStudy(){
 return fig(`<div class="lab eyelab"><div class="eyePair"><div><span>Live05.1 <small>旧版</small></span>${eye(2,true)}</div><div><span>Live06 <small>新版</small></span>${eye()}</div></div>
 <div class="eyeInput"><label for="openness">闭眼</label><input type="range" id="openness" min="0" max="4" step="1" value="2" aria-label="眼睛开度"><span>睁眼</span></div>
 <div class="eyeOutput"><output for="openness">开度 0.50</output><button class="bare" id="grin" aria-pressed="false">看半睁带笑</button></div><div role="status" class="notice"></div></div>`,'','eyesDemo')
}
const tunes=[
 {id:pianoID,label:'钢琴版',album:'Piano',len:'3:14'},
 {id:3453050366,label:'原版',album:'Starlit',len:'3:05'}
]
function playerFig(){
 return `<div class="duet" role="group" aria-label="A Bashful Crescendo">${tunes.map(t=>`<div class="trackLine">
 <button type="button" class="playFromText" data-play-id="${t.id}" data-duration="${t.len}" aria-label="播放${t.label}">
 <span class="tuneGlyph" aria-hidden="true"></span><span><b>${t.label}</b><small>${t.album}</small></span>
 <span class="tuneAct">${t.len}</span><i></i></button>
 <a href="https://music.163.com/song?id=${t.id}" title="在网易云音乐听${t.label}" aria-label="在网易云音乐听${t.label}" target="_blank" rel="noopener noreferrer">${icon('music',19)}</a>
 </div>`).join('')}<output class="audioMsg" aria-live="polite"></output></div>`
}
function figures(name){
 switch(name){
 case 'angles':return angles()
 case 'eyes':return eyeStudy()
 case 'smile':case 'letter':return clip(name)
 case 'original':return fig(`<div class="designSheet">${art('original.webp','小虾丸的 S05 全身立绘，星形发夹下面有一枚虾寿司。')}<div class="detail" aria-hidden="true">${art('original.webp')}</div></div>`,'S05 立绘与发饰局部。','design')
 case 'gain':return fig(`<div class="lab gainTest">${choices('这张谱的位置',['榜外 · 满员','榜内 · 旧分 299','榜外 · 有空位'])}<div class="calcResult" aria-live="polite"></div></div>`,'同一张定数 13.4 的旧谱，按 SSS+ 结算。')
 case 'strip':return fig(`<div class="lab strip">
 <div class="gifScene">${choices('动作位置',['12 帧 · 第 6 帧闭眼','12 帧 · 第 7 帧闭眼','48 帧 · 第 25 帧闭眼'])}</div>
 <div class="gifMode">${choices('选帧方式',['首帧','关键帧','默认拼贴'],1)}</div>
 <div class="stripFrames"></div><div class="notice" role="status"></div></div>`,'眼部示意图。帧号对应原动画，假定每帧 40 ms。')
 case 'spectrum':return fig(`<div class="lab soundtrack">
 <video controls playsinline preload="metadata" poster="${asset('starlit.webp')}" src="${asset('starlit.mp4')}" aria-label="Starlit Harbor 八秒有声样片"></video>
 <div class="mvPanel">
 <div class="bars48" role="img" aria-label="从低到高的 48 段频谱">${'<i></i>'.repeat(48)}</div>
 <div class="scrubRow"><label for="mvtime">帧 <output id="frameNum">0</output></label><input type="range" id="mvtime" min="0" max="239" value="0" step="1" aria-label="视频帧序号"><output id="mvSec">0.00 s</output></div>
 ${choices('对照帧',['59 · 起音前','60 · 落键','69 · 余音'],-1)}
 <div class="mvStats">${['音量','25 帧均值','持续强度','起音'].map(k=>`<div>${k}<b></b></div>`).join('')}</div></div></div>`,'Starlit Harbor · 八秒样片与合成音轨，30 帧/秒。')
 case 'pairs':return fig(`<div class="lab pairs">${choices('逐条对照',['全部','找回的','新误报','仍然漏掉'])}<div class="runs"></div><div role="status" class="notice"></div></div>`,'两组预测按同一份样本编号配对。相邻且变化相同的样本合在一行。')
 case 'lock':return fig(`<div class="lab lock">${choices('发束的改法',['整束移开','只动内侧'],1)}
 <svg viewBox="0 0 552 206" role="img" aria-label="发束横截面示意，白色虚线为原来的轮廓，金色为固定发夹"><defs><linearGradient id="tress" x2=".85" y2="1"><stop stop-color="#f9c378"/><stop offset="1" stop-color="#bd543b"/></linearGradient></defs>
 <path d="M25 157 Q75 48 170 118 T235 196 L25 196 Z" fill="#533648"/><path d="M28 154 Q99 47 190 137 L213 107" fill="none" stroke="#f6c7bb" stroke-width="8" stroke-linecap="round"/>
 <path class="hairSection" fill="url(#tress)" stroke="#ffce95" stroke-width="2"/>
 <ellipse cx="286" cy="110" rx="104" ry="55" fill="none" stroke="#fff2e6" stroke-dasharray="5 6" stroke-width="2"/>
 <g class="pinDots"></g><path d="M364 68 Q418 106 367 155" fill="none" stroke="#ffda81" stroke-width="12" stroke-linecap="round"/>
 <path d="M388 88 L445 53 H516M185 103 L153 45 H58" fill="none" stroke="#a9badb" stroke-width="1.6"/>
 <g fill="#eff4ff" font-size="22"><text x="59" y="34">眼尾侧</text><text x="444" y="41">发夹</text></g></svg><div class="notice" role="status"></div></div>`,'发束截面示意，虚线为调整前轮廓。按 18 个顶点说明位移方向，图中的间距为放大示意。')

 case 'trail':return fig(`<div class="lab trail">${choices('演示帧率',['15 帧 / 秒','60 帧 / 秒','144 帧 / 秒'])}<div class="trace"></div></div>`,'同一条弧线，一秒画完。下排每隔全长的 1/34 取一点。')
 case 'replay':return fig(`<div class="lab replay">${choices('雪晶测试模式',['普通模式','低动态模式'])}<div class="steps"></div><div role="status" class="notice"></div></div>`,'壁纸脚本实测，密度为 2。横向移动 15 秒，再停下、移出、重新进入和跳转。')
 case 'rating':return fig(`<div class="lab aim"><div class="goalLine"><label for="rating">吃分推荐</label><output id="goal" for="rating">15000</output></div><input id="rating" type="range" min="14951" max="15110" value="15000" aria-label="目标 Rating">${choices('试这三个目标',[14999,15000,15090],1)}<div class="candidates"></div><div role="status" class="notice"></div></div>`,'演算示例 · 当前 14950，旧曲区末位 295 分。只改目标，其他条件固定。')
 case 'matrix':return fig(`<div class="lab matrix">${choices('查看预测',['第一组','第二组'])}<div class="matrixTable"></div><div class="notice" role="status"></div></div>`,'示例数据 · 行是真实情绪，列是模型给出的结果。蓝绿色为正确，暖色为误判。')
 case 'runtime':return fig(`<div class="lab pathTest"><div class="cmd"><code>.\\Start.ps1 -UserRoot $demo -ValidateOnly</code></div>${choices('模拟目录状态',['无收据','收据指向 10','9 的程序改名'])}<div class="trees"></div><div class="notice" role="status"></div></div>`,'三次实测都停在配置检查。为便于对照，省略了报错路径中相同的临时目录前缀。')
 default:return ''
 }
}

function setupDemos(){
 function choose(container,fn){
  const root=$(container)
  if(!root)return
  const options=Array.from(root.querySelectorAll('.choices button'))
  function set(i){options.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));fn(i,root)}
  options.forEach((b,i)=>b.onclick=()=>set(i))
  set(options.findIndex(b=>b.getAttribute('aria-pressed')==='true'))
  return set
 }
 const changeTurn=choose('.turns',(i,root)=>{
  root.querySelectorAll('.turnFrame img').forEach((im,k)=>im.hidden=i!==k)
  root.querySelector('output').textContent=turns[i][2]
 })
 const frame=$('.turnFrame')
 if(frame){
  let start=null,lastAngle=-1
  frame.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   lastAngle=+$('.turns button[aria-pressed="true"]').dataset.choice
   start={x:e.clientX,y:e.clientY,initial:lastAngle,id:e.pointerId}
   frame.setPointerCapture(e.pointerId)
  }
  frame.ondragstart=e=>e.preventDefault()
  frame.onpointercancel=()=>{if(start&&lastAngle!==start.initial)changeTurn(start.initial);start=null}
  frame.onpointermove=e=>{
   if(!start||e.pointerId!==start.id)return
   const dx=start.x-e.clientX
   if(Math.abs(dx)<Math.abs(start.y-e.clientY))return
   const step=Math.max(54,Math.min(120,frame.clientWidth*.22))
   const angle=Math.min(3,Math.max(0,start.initial+Math.round(dx/step)))
   if(lastAngle!==angle){changeTurn(angle);lastAngle=angle}
  }
  frame.onpointerup=e=>{if(start&&e.pointerId===start.id){frame.onpointermove(e);start=null}}
  frame.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
   e.preventDefault()
   const i=+$('.turns button[aria-pressed="true"]').dataset.choice
   changeTurn(e.key==='Home'?0:e.key==='End'?3:Math.min(3,Math.max(0,i+(e.key==='ArrowRight'?1:-1))))
  }
  frame.tabIndex=0;frame.setAttribute('role','group');frame.setAttribute('aria-label','用左右方向键或在图上左右滑动切换角度')
 }
 const open=$('#openness')
 if(open){
  const grin=$('#grin')
  function set(smile){
   if(smile)open.value=2
   const i=smile?5:4-Number(open.value)
   $$('.eyePair .eyeCrop').forEach(el=>el.style.setProperty('--step',i))
   grin.setAttribute('aria-pressed',smile)
   grin.textContent=smile?'看自然表情':'看半睁带笑'
   const label=smile?'半睁带笑':'开度 '+(open.value/4).toFixed(2)
   open.setAttribute('aria-valuetext',label)
   $('.eyeOutput output').textContent=label
   $('.eyelab .notice').textContent=['完全睁开时，两边的星星几乎一样亮。','两边的眼皮一样高，金色的星尖开始出现差别。','两版眼睛的可见高度相同，旧版星瞳的不透明度已经低于一半。','只剩一条缝时，右边仍然能看到浅浅的星尖。','眼睛合上了，两边都没有金色漏出来。','笑起来时下眼睑也会上移，同样半睁，露出的星瞳更少。'][i]
  }
  grin.onclick=()=>set(grin.getAttribute('aria-pressed')!=='true')
  open.oninput=()=>set(false)
  set(false)
 }
 if(open){
  const refreshStats=()=>{
   const i=$('#grin').getAttribute('aria-pressed')==='true'?5:4-Number(open.value)
   $$('.eyePair>div').forEach((box,side)=>{
    const [area,alpha,h]=eyeStats[i][side]
    if(!box.querySelector('.eyeData'))box.insertAdjacentHTML('beforeend','<div class="eyeData"></div>')
    box.querySelector('.eyeData').innerHTML=`<div class="scaleStar"><i style="width:${area}%"></i></div>星瞳面积 <b>${area.toFixed(1)}%</b><small>图层不透明度 ${Number(alpha.toFixed(3))}</small>`
   })
  }
  open.addEventListener('input',refreshStats)
  $('#grin').addEventListener('click',refreshStats)
  refreshStats()
 }
 choose('.gainTest',(i,el)=>{
  const base=[295,299,0][i],score=estimateRating(13.4,base)
  el.querySelector('.calcResult').innerHTML=`<span>${['替换榜尾','刷新本谱','补入空位'][i]}</span><strong>${score.maximum} − ${base} = <b>+${score.gain}</b></strong>`
 })
 let shot=0,policy=1
 function gifSheet(){
  const n=[12,12,48][shot],blink=[6,7,25][shot]
  const indices=policy?gifOrders[n][policy-1]:[0]
  const frames=indices.map(k=>k+1),has=frames.includes(blink)
  $('.stripFrames').dataset.single=frames.length===1
  $('.stripFrames').innerHTML=frames.map(k=>`<div class="${k===blink?'found':''}">${eye(k===blink?4:0)}<small>#${k} <span>40ms</span></small></div>`).join('')
  $('.strip .notice').textContent=`${n} 帧里取了 ${frames.length} 张。${has?'第 '+blink+' 帧在拼图里，能看见闭眼。':'第 '+blink+' 帧没被选中，只能看到睁着的眼睛。'}`
 }
 choose('.gifScene',i=>{shot=i;gifSheet()})
 choose('.gifMode',i=>{policy=i;gifSheet()})
 choose('.pairs',(i,el)=>{
  const rows=[['001–072','平静','平静','平静',0],['073–076','平静','平静','开心',0],['077–080','平静','平静','难过',2],['081–089','开心','开心','开心',0],['090','开心','开心','平静',0],['091–099','难过','平静','难过',1],['100','难过','平静','平静',3]]
  el.querySelector('.runs').innerHTML='<table><thead><tr><th>编号</th><th>标注</th><th>第一组</th><th>第二组</th></tr></thead><tbody>'+rows.filter(r=>!i||r[4]===i).map(([id,y,a,b])=>`<tr><th>${id}</th><td>${y}</td><td class="${a===y?'correct':'error'}">${a}</td><td class="${b===y?'correct':'error'}">${b}</td></tr>`).join('')+'</tbody></table>'
  el.querySelector('.notice').textContent=['同一百段录音，第二组新找回 9 段难过，也新增了 4 次难过误报。','9 段难过，从平静改判为难过。','4 段平静，第二组错报为难过。','编号 100，两次都被当成了平静。'][i]
 })
 choose('.lock',(i,el)=>{
  const points=Array.from({length:18},(_,k)=>{
   const t=k*Math.PI/9,shift=i?Math.pow((1-Math.cos(t))/2,2):1
   return [286+104*Math.cos(t)+46*shift,110+55*Math.sin(t)-18*shift]
  })
  el.querySelector('.hairSection').setAttribute('d','M'+points.map(p=>p.join(' ')).join(' L')+' Z')
  el.querySelector('.pinDots').innerHTML=points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.8" fill="#fff2da"/>`).join('')
  el.querySelector('.notice').textContent=i?'内侧给眼尾腾出空间，外侧仍贴着金色夹子。':'发束整体平移，外侧也跟着移走，金色夹子陷进头发里。'
 })
 const video=$('.soundtrack video')
 if(video){
  const buttons=$$('.mvPanel .choices button'),bars=$$('.bars48 i'),values=$$('.mvStats b'),slider=$('#mvtime')
  const smooth=(a,b,n)=>{const t=Math.min(1,Math.max(0,(n-a)/(b-a)));return t*t*(3-2*t)}
  function meter(k){
   const i=Math.min(239,Math.max(0,k)),row=soundFrames[i],energy=row[0]
   let mean=0
   for(let j=i-12;j<=i+12;j++)mean+=soundFrames[Math.max(0,Math.min(239,j))][0]/25
   const stats=[energy,mean,smooth(.38,.86,mean),smooth(.025,.18,energy-mean)]
   values.forEach((b,j)=>b.textContent=stats[j].toFixed(3))
   slider.value=i
   $('#frameNum').textContent=i
   $('#mvSec').textContent=(i/30).toFixed(2)+' s'
   bars.forEach((bar,j)=>bar.style.height=(4+96*row[4+j])+'%')
   buttons.forEach((b,n)=>b.setAttribute('aria-pressed',[59,60,69][n]===i))
  }
  function jump(i){
   video.pause()
   video.currentTime=(i+.1)/30
   meter(i)
  }
  slider.oninput=()=>jump(+slider.value)
  buttons.forEach((btn,i)=>btn.onclick=()=>jump([59,60,69][i]))
  let tick=0,alive=true
  function paint(){
   if(!alive||!video.isConnected)return
   meter(Math.floor(video.currentTime*30))
   if(!video.paused)tick=requestAnimationFrame(paint)
  }
  video.onplay=()=>{cancelAnimationFrame(tick);paint()}
  video.onseeked=()=>{if(alive&&video.paused)meter(Math.floor(video.currentTime*30))}
  video.onpause=()=>cancelAnimationFrame(tick)
  const stop=cancel
  cancel=()=>{alive=false;video.pause();video.dispatchEvent(new Event('clipclosed'));cancelAnimationFrame(tick);stop()}
  meter(0)
 }

 choose('.trail',(i,root)=>{
  const n=[15,60,144][i]
  function line(number,heading,col){
   const d='M10 67 C100 69 118 6 205 11 S347 91 438 61 S541 10 628 20'
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   path.setAttribute('d',d)
   const length=path.getTotalLength()
   return `<div class="traceLegend"><span>${heading}</span><b>${number} 颗</b></div><svg viewBox="0 0 640 80" aria-hidden="true"><path d="${d}" fill="none" stroke="#cedeff44" stroke-width="1" stroke-dasharray="4 5"/><g fill="${col}">${Array.from({length:number},(_,k)=>{
    const {x,y}=path.getPointAtLength(length*(k+1)/number)
    return `<path transform="translate(${x} ${y})" d="M0 -6Q0 -1 5 0Q0 1 0 6Q0 1 -5 0Q0 -1 0 -6"/>`
   }).join('')}</g></svg>`
  }
  root.querySelector('.trace').innerHTML=line(n,'按帧放','#bddbff')+line(34,'等距放','#ffca80')
 })
 choose('.replay',(i,root)=>{
  const samples=snowRuns.filter(s=>s.lowmotion===!!i)
  root.querySelector('.steps').innerHTML=`<table aria-label="六档帧率的测试计数"><thead><tr>${['帧/秒','匀速','静止','再入','跳转','合计'].map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${samples.map(s=>`<tr><th scope="row">${s.fps}</th><td>${s.move}</td><td>${s.still}</td><td>${s.reentry}</td><td class="jumpCell">+${s.jump}</td><td>${s.total}</td></tr>`).join('')}</tbody></table>`
  const s=samples[0]
  root.querySelector('.notice').textContent=`最后一次跳转单独落了一颗，横坐标 ${s.jumpX}。${s.move} ＋ 1 ＝ ${s.total}。`
 })
 const range=$('#rating')
 if(range){
  function score(){
   const target=+range.value,gap=target-14950,min=gap<50?1:Math.max(5,Math.floor(gap/20))
   const both=min>6||min===1
   $('#goal').textContent=target
   $$('.aim .choices button').forEach(b=>b.setAttribute('aria-pressed',+b.textContent===target))
   $('.candidates').innerHTML=[[13.3,4,'甲'],[13.4,6,'乙']].map(([k,gap,name])=>`<div class="${both||gap>=min?'inList':'outList'}"><span>${name} · 定数 ${k}</span><strong>+${gap}</strong><small>${both||gap>=min?min>6?'重新加入':'入选':'被筛掉'}</small></div>`).join('')
   $('.aim .notice').textContent=`还差 ${gap} 分。`+(min===1?'能涨分就行，两张都留。':min>6?`至少要涨 ${min} 分。没有一张够，退回原来的两张。`:`至少要涨 ${min} 分。只剩乙。`)
  }
  range.oninput=score
  choose('.aim',i=>{range.value=[14999,15000,15090][i];score()})
 }
 choose('.matrix',(i,root)=>{
  const v=i?[[72,4,4],[1,9,0],[1,0,9]]:[[80,0,0],[0,10,0],[10,0,0]],labels=['平静','开心','难过']
  root.querySelector('.matrixTable').innerHTML=`<table aria-label="预测混淆矩阵"><thead><tr><th>真实 ↓</th>${labels.map(s=>`<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${v.map((row,k)=>`<tr><th scope="row">${labels[k]}</th>${row.map((n,j)=>`<td class="${j===k&&n?'correct':j!==k&&n?'error':''}">${n}</td>`).join('')}</tr>`).join('')}</tbody></table><div class="metrics"><span>准确率 <b>90%</b></span><span>UAR <b>${i?'90%':'66.7%'}</b></span></div>`
  root.querySelector('.notice').textContent=i?'难过认出了 9 段，漏了 1 段。还有 4 段平静被错判成了难过。':'难过一段也没认出来。最后一列也全是 0，模型从来没报过难过。'
 })
 choose('.pathTest',(i,root)=>{
  root.querySelector('.trees').innerHTML=[9,10].map(n=>`<div class="${n===(i?10:9)?'chosen':''}"><code>bedrock-1.26.<b>${n}</b></code><span>${n===(i?10:9)?'选中':i===2?'找不到程序':'未选'}</span></div>`).join('')
  root.querySelector('.notice').textContent=`缺少配置文件　.staging/bedrock-1.26.${i?10:9}/server/server.properties`
 })
}

// Reading preferences live only in this browser. Private windows still get in-memory controls.
const readerDefaults={favorites:[],last:null,type:0,quiet:false,remember:true}
let reader={...readerDefaults},volatile=false
try{
 const pref=JSON.parse(localStorage.getItem('xiawan.reader.1'))
 if(pref){
  reader.favorites=Array.isArray(pref.favorites)?[...new Set(pref.favorites.filter(s=>posts.some(p=>p.slug===s)))]:[]
  reader.type=[0,1,2].includes(pref.type)?pref.type:0;reader.quiet=pref.quiet===true;reader.remember=pref.remember!==false
  if(reader.remember&&pref.last&&posts.some(p=>p.slug===pref.last.slug)&&Number.isFinite(pref.last.ratio)&&Number.isInteger(pref.last.section))reader.last=pref.last
 }
}catch{volatile=true}
function storeReader(){try{localStorage.setItem('xiawan.reader.1',JSON.stringify(reader))}catch{volatile=true}}
const motionSystem=matchMedia('(prefers-reduced-motion: reduce)')
function reduceMotion(){return motionSystem.matches||reader.quiet}
function adaptReader(){
 document.documentElement.dataset.font=reader.type
 document.documentElement.classList.toggle('reduced',reduceMotion())
 if(reduceMotion())document.querySelectorAll('.spark,.comet,.shower i').forEach(n=>n.remove())
}
motionSystem.addEventListener('change',adaptReader)
adaptReader()
function favorIcon(filled=false){
 return `<svg width="20" height="20" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 011 1v17l-7-5-7 5V4a1 1 0 011-1Z"/></svg>`
}
function resumeCard(){
 const r=reader.last,p=r&&findNote(r.slug)
 if(!p||!reader.remember)return ''
 return `<div class="resumeRow"><a href="#/post/${p.slug}" data-continue="true"><small>继续读　${Math.round(Math.min(99,Math.max(0,r.ratio*100)))}%</small><strong>${p.title} →</strong></a><button aria-label="移除续读记录" title="移除续读记录" data-forget>${icon('close',17)}</button></div>`
}
function bookmarkButton(slug){
 const yes=reader.favorites.includes(slug)
 return `<button data-save="${slug}" aria-pressed="${yes}" title="${yes?'取消书签':'加入书签'}">${favorIcon(yes)}<span>${yes?'已收藏':'收藏'}</span></button>`
}
function paperTools(p){
 return `<div class="paperTools"><a class="back" href="#/notes" data-return>← 全部手记</a><div>${bookmarkButton(p.slug)}<button data-prefs aria-label="阅读偏好" title="阅读偏好">Aa</button></div></div>`
}
function phoneRail(p){
 return `<div class="phoneRail"><button data-outline>${icon('contents',19)} 目录</button>${bookmarkButton(p.slug)}<button data-top>回顶部 ↑</button></div>`
}
function bookshelf(){
 return `<section class="wrap narrow savedPage">${pageHead('我的书签','Bookmarks')}<p class="pageLead">${volatile?'浏览器没有开放本地存储，这次的书签只能留到关页前。':'书签和续读位置保存在这台设备的浏览器里。'}</p>
 ${resumeCard()}<div class="savedRows">${reader.favorites.length?reader.favorites.map(slug=>`<div>${postRow(findNote(slug))}${bookmarkButton(slug)}</div>`).join(''):`<div class="emptySaved">${favorIcon()}<strong>还没有收藏手记</strong><p>读到想留的一篇，点标题上方的「收藏」。</p><a href="#/notes">去翻翻手记 →</a></div>`}</div></section>`
}
function openSheet(title,html){
 const s=$('#sheet')
 $('#sheetTitle').textContent=title
 $('.sheetBody').innerHTML=html
 s.showModal();$('#sheetClose').focus()
 return s
}
function prefs(){
 openSheet('阅读偏好',`<div class="typeSizes"><span>手记字号</span>${choices('手记字号',['标准','大一号','更大'],reader.type)}<p class="typeSample">窗外的雪一直在下。</p></div>
 <label class="toggleLine"><span>减少动态效果<small>${motionSystem.matches?'正在跟随设备的减少动态效果设置':'减弱星光、翻页、鼠标尾迹和悬浮球动效'}</small></span><input type="checkbox" id="quietMotion" ${reduceMotion()?'checked':''} ${motionSystem.matches?'disabled':''}></label>
 <label class="toggleLine"><span>记住上次读到的地方<small>关闭会移除续读记录，保留收藏</small></span><input type="checkbox" id="rememberRead" ${reader.remember?'checked':''}></label>
 <a class="sheetLink" href="#/saved">${favorIcon()} 我的书签 · ${reader.favorites.length}　→</a>`)
 $$('.typeSizes button').forEach((b,i)=>b.onclick=()=>{
  const position=readingPosition()
  reader.type=i;storeReader();adaptReader()
  $$('.typeSizes button').forEach(a=>a.setAttribute('aria-pressed',a===b))
  if(position&&scrollY>0)returnTo(position)
 })
 $('#quietMotion').onchange=e=>{reader.quiet=e.target.checked;adaptReader();storeReader()}
 $('#rememberRead').onchange=e=>{
  reader.remember=e.target.checked
  if(!reader.remember){reader.last=null;$$('.resumeRow').forEach(n=>n.remove())}
  storeReader()
 }
}
function toc(){
 const p=findNote($('.paper')?.dataset.post)
 if(!p)return
 const s=openSheet('这篇手记',`<div class="sheetList">${p.sections.map((section,i)=>`<button data-part="${i}"><i>0${i+1}</i>${section.heading}</button>`).join('')}<button data-prefs>Aa　阅读偏好</button></div>`)
 $$('.sheetList [data-part]').forEach(b=>b.onclick=()=>{s.close();$('.outline [data-go="para'+b.dataset.part+'"]').click()})
}
function readingPosition(){
 const paper=$('.paper')
 if(!paper||scrollY<20)return null
 const list=$$('.passage')
 const section=list.reduce((n,s,i)=>s.getBoundingClientRect().top<=110?i:n,-1)
 const ref=(list[section]||paper).getBoundingClientRect()
 return {slug:paper.dataset.post,section,offset:(80-ref.top)/Math.max(1,ref.height),ratio:Math.min(1,scrollY/Math.max(1,paper.getBoundingClientRect().bottom+scrollY-innerHeight))}
}
function returnTo(pos){
 const a=$('.paper')
 if(!a||!pos||pos.slug!==a.dataset.post||!Number.isFinite(pos.offset))return
 const r=($$('.passage')[pos.section]||a).getBoundingClientRect()
 window.scrollTo(0,Math.max(0,Math.round(scrollY+r.top+r.height*pos.offset-80)))
}
function rememberReading(){
 const pos=readingPosition()
 if(!pos||!reader.remember)return
 if(pos.ratio>=.985){if(reader.last?.slug===pos.slug){reader.last=null;storeReader()}return}
 if(pos.ratio<.025)return
 reader.last=pos;storeReader()
}
let readingTimer,noticeTimer
function toastUI(msg){
 const note=$('#announcement')
 note.textContent=msg;note.hidden=false
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>note.hidden=true,2300)
}
function flipFavorite(slug){
 const has=reader.favorites.includes(slug)
 reader.favorites=has?reader.favorites.filter(s=>s!==slug):[slug,...reader.favorites]
 storeReader()
 if($('.savedPage'))main.innerHTML=bookshelf()
 else $$('[data-save]').forEach(b=>{
  b.innerHTML=favorIcon(!has)+'<span>'+(!has?'已收藏':'收藏')+'</span>'
  b.setAttribute('aria-pressed',!has)
  b.title=!has?'取消书签':'加入书签'
  if(!reduceMotion())b.querySelector('svg').animate([{transform:'scale(1)'},{transform:'scale(1.18) rotate(-9deg)'},{transform:'none'}],{duration:250})
 })
 toastUI(has?'已从书签移除':volatile?'已添加到本页书签':'已收藏到「我的书签」')
}
window.addEventListener('scroll',()=>{
 clearTimeout(readingTimer)
 if($('.paper'))readingTimer=setTimeout(rememberReading,320)
},{passive:true})
window.addEventListener('pagehide',rememberReading)

const toys=[
 {slug:'letter',title:'给小虾丸的回信',caption:'她在玻璃那边画了一颗心。这边，轮到你了。',art:'winter.webp',action:'画一张明信片',note:'window'},
 {slug:'rating',title:'这张谱能涨几分？',caption:'同样打到 SSS+，打进榜单和刷新自己的纪录，能涨的分可不一样。',art:'maimai.svg',action:'试算单曲涨分',note:'maimai'}
]
function labIndex(){
 return `<section class="pageSpace toyIndex">${pageHead('窗边小玩具','Playground')}
 ${toys.map((t,i)=>`<a class="toyFeature" href="#/play/${t.slug}"><div class="toyIllustration">${art(t.art,'')}${i?'':`<svg viewBox="0 0 200 95" class="replyHeart" aria-hidden="true"><path d="M69 44Q39 25 39 16C39 3 55 -2 62 15C64 -3 88 -2 84 13Q82 23 68 45" pathLength="1"/></svg>`}</div><div><span class="hand">${i?'maimai DX':'Dear Xiawan'}</span><h2>${t.title}</h2><p>${t.caption}</p><strong>${t.action} →</strong></div></a>`).join('')}
 <div class="moreLabs"><h2>藏在手记里的小实验</h2>
 ${[['eyes','眨眼放到一半，会剩下多少星光？','eyesDemo'],['emotion','同样错十次，换一组预测试试。','matrix'],['gif','抽了 24 帧，怎么还是漏掉了眨眼？','strip']].map(([slug,label,block])=>`<a href="#/post/${slug}" data-exhibit="${block}">${art(findNote(slug).art,'')}<span>${label}</span><i aria-hidden="true">→</i></a>`).join('')}</div></section>`
}
function labPage(t){
 return `<section class="pageSpace labPage ${t.slug}Page"><a class="back" href="#/play">← 窗边小玩具</a><h1>${t.title}</h1><p>${t.caption}</p>${t.slug==='letter'?cardEditor():ratingDesk()}
 <div class="toyFoot"><a href="#/post/${t.note}">读手记 · ${findNote(t.note).title} →</a><a href="#/play/${t.slug==='letter'?'rating':'letter'}">${t.slug==='letter'?'试算舞萌涨分':'画一张回信'} →</a></div></section>`
}
const draft={scene:0,ink:0,message:'',signature:'',strokes:[],undone:[]}
const inks=[['奶白','#fff6db'],['琥珀','#ffbc63'],['冰蓝','#abedff'],['樱粉','#ff99af']]
function cardEditor(){
 return `<div class="cardEditor"><div><div class="postcard">
 <canvas id="paperCanvas" aria-label="回信明信片预览" width="1600" height="1080"></canvas>
 <canvas id="inkCanvas" aria-label="在图上画画，或用下方的印章按钮添一颗心和星星" width="1600" height="900"></canvas></div>
 <div class="edits"><button id="undoInk" title="撤销上一步">↶　撤销</button><button id="redoInk">↷　重做</button><button id="clearInk">清空画笔</button></div>
 <p class="cardHint">在画面上划动就能写字，轻点会落下一颗星。${window.matchMedia('(pointer:fine)').matches?'Ctrl / ⌘ + Z 可撤销。':''}</p></div>
 <div class="cardTools">
 <fieldset class="paperOptions"><legend>挑一扇窗</legend>${choices('明信片背景',['圣诞夜','海湾夜色'],draft.scene)}</fieldset>
 <fieldset class="inkColors"><legend>笔触</legend><div>${inks.map(([name,col],i)=>`<button style="--inkcolor:${col}" data-color="${i}" aria-label="${name}" aria-pressed="${i===draft.ink}" title="${name}"></button>`).join('')}<button class="stamp" id="stampHeart" title="盖一颗心">♡ 盖颗心</button><button class="stamp" id="stampStar" title="盖星星">☆ 星星</button></div></fieldset>
 <label>写给她的话<input id="cardMessage" maxlength="28" type="text" placeholder="晚安，明天见。" autocomplete="off"></label>
 <label>落款<input id="cardBy" maxlength="12" type="text" placeholder="你的名字（可留空）" autocomplete="off"></label>
 <button type="button" class="saveCard" id="saveCard" disabled>保存明信片 · PNG</button>
 <output class="cardHint" id="cardStatus" role="status">画和文字都留在这一页，刷新后会清空。</output>
 </div></div>`
}
function setupCard(){
 const card=$('#paperCanvas'),ink=$('#inkCanvas'),g=ink.getContext('2d'),bg=card.getContext('2d')
 const msg=$('#cardMessage'),by=$('#cardBy'),save=$('#saveCard'),out=$('#cardStatus')
 const backdrops=['winter.webp','window.webp'].map(name=>{const i=new Image();i.src=asset(name);return i})
 let live=null,frame=0,photo=0
 msg.value=draft.message;by.value=draft.signature
 const defaults='草稿只存在当前标签页，刷新后会清空。'
 function label(text,x,y,px,max,align='left'){
  bg.fillStyle=align==='left'?'#ffedcf':'#f7cf9c'
  bg.textAlign=align
  bg.font=`500 ${px}px "Microsoft YaHei","PingFang SC",sans-serif`
  bg.fillText(text,x,y,max)
 }
 function background(){
  const pic=backdrops[draft.scene]
  if(!pic.naturalWidth)return
  bg.fillStyle='#121b30';bg.fillRect(0,0,1600,1080)
  let w=pic.naturalHeight*(16/9)
  bg.drawImage(pic,(pic.naturalWidth-w)*.78,0,w,pic.naturalHeight,0,0,1600,900)
  bg.fillStyle='#040d2424';bg.fillRect(0,0,1600,900)
  bg.fillStyle='#ecb985';bg.fillRect(0,900,1600,3)
  const dx=1538-(draft.signature.length?Math.max(164,draft.signature.length*34):20)
  label(draft.message||'小虾丸，晚安。',62,1002,41,dx-112)
  if(draft.signature)label('— '+draft.signature,1538,1003,32,1538-dx,'right')
  bg.textAlign='left';bg.fillStyle='#96afcf';bg.font='23px Georgia,serif';bg.fillText('X I A W A N    /    '+(draft.scene?'A NIGHT BY THE BAY':'CHRISTMAS AT THE WINDOW'),64,1048)
 }
 async function changeScene(){
  const id=++photo
  save.disabled=true
  try{await backdrops[draft.scene].decode();if(id!==photo||!card.isConnected)return
   background();save.disabled=false;out.textContent=defaults
  }catch{if(id===photo)out.textContent='这张底图还没能加载，试试另一扇窗。'}
 }
 function mark(ctx,x,y,size,col,type){
  ctx.save();ctx.translate(x,y);ctx.rotate(-.15)
  ctx.fillStyle=col;ctx.strokeStyle=col
  ctx.shadowBlur=16;ctx.shadowColor=col
  ctx.lineWidth=9;ctx.lineCap='round';ctx.lineJoin='round'
  ctx.beginPath()
  if(type==='heart'){
   ctx.moveTo(0,size*.78)
   ctx.bezierCurveTo(-size*2,-.42*size,-.56*size,-size,0,-.36*size)
   ctx.bezierCurveTo(.56*size,-size,2*size,-.42*size,0,size*.78)
   ctx.stroke()
  }else{
   for(let k=0;k<10;k++){let a=k*Math.PI/5-Math.PI/2,r=k%2?.45*size:size;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
   ctx.closePath();if(size<34)ctx.fill();else ctx.stroke()
  }
  ctx.restore()
 }
 function stroke(s){
  const [first]=s.pts
  if(s.type!=='free'||s.pts.length===1){mark(g,...first,s.radius||19,s.color,s.type);return}
  g.save();g.lineJoin=g.lineCap='round';g.strokeStyle=g.shadowColor=s.color;g.lineWidth=8;g.shadowBlur=14
  g.beginPath();g.moveTo(...first)
  let dist=0
  for(let i=1;i<s.pts.length-1;i++){
   const [x,y]=s.pts[i],[u,v]=s.pts[i+1]
   g.quadraticCurveTo(x,y,(x+u)/2,(y+v)/2)
  }
  g.lineTo(...s.pts.at(-1));g.stroke();g.restore()
  for(let i=1;i<s.pts.length;i++){
   dist+=Math.hypot(s.pts[i][0]-s.pts[i-1][0],s.pts[i][1]-s.pts[i-1][1])
   if(dist>108){dist=0;mark(g,...s.pts[i],11,s.color,'star')}
  }
 }
 function paint(){
  frame=0;g.clearRect(0,0,1600,900)
  const start=draft.strokes.findLastIndex(s=>s.type==='clear')
  draft.strokes.slice(start+1).forEach(stroke);if(live)stroke(live)
  $('#undoInk').disabled=!draft.strokes.length;$('#redoInk').disabled=!draft.undone.length;$('#clearInk').disabled=start===draft.strokes.length-1
 }
 function requestPaint(){if(!frame)frame=requestAnimationFrame(paint)}
 function commit(s){
  draft.strokes.push(s);draft.undone=[];out.textContent=defaults;requestPaint()
 }
 function pos(e){
  const box=ink.getBoundingClientRect()
  return [Math.max(0,Math.min(1600,(e.clientX-box.x)*1600/box.width)),Math.max(0,Math.min(900,(e.clientY-box.y)*900/box.height))]
 }
 ink.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  ink.setPointerCapture(e.pointerId);live={type:'free',pts:[pos(e)],color:inks[draft.ink][1],pointer:e.pointerId};requestPaint()
 }
 ink.onpointermove=e=>{
  if(live?.pointer!==e.pointerId)return
  const samples=e.getCoalescedEvents?.()
  for(const event of samples?.length?samples:[e]){
   const [x,y]=pos(event),a=live.pts.at(-1)
   if(Math.hypot(a[0]-x,a[1]-y)>3)live.pts.push([x,y])
  }
  requestPaint()
 }
 ink.onpointerup=ink.onpointercancel=ink.onlostpointercapture=e=>{
  if(live?.pointer!==e.pointerId)return
  const s=live;live=null;commit(s)
 }
 function historyMove(redo){
  const a=redo?draft.undone:draft.strokes,b=redo?draft.strokes:draft.undone
  if(a.length)b.push(a.pop());requestPaint()
 }
 $('#undoInk').onclick=()=>historyMove(false)
 $('#redoInk').onclick=()=>historyMove(true)
 $('#clearInk').onclick=()=>commit({type:'clear'})
 function keys(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!e.target.matches('input,textarea,[contenteditable]')&&!dialog.open){e.preventDefault();historyMove(e.shiftKey)}}
 document.addEventListener('keydown',keys)
 for(const id of ['Heart','Star']){
  const stamp=$('#stamp'+id)
  function printStamp(){
   const type=id.toLowerCase(),n=draft.strokes.slice(draft.strokes.findLastIndex(s=>s.type==='clear')+1).filter(s=>s.type===type).length
   const x=(type==='heart'?440:714)+(n%3)*181-(n%2)*80,y=(type==='heart'?206:594)+(n%4)*50
   commit({type,pts:[[x,y]],radius:type==='heart'?114:62,color:inks[draft.ink][1]})
  }
  // A mobile browser can suppress the click immediately after a horizontal swipe.
  let contact=null,upAt=-Infinity
  stamp.onpointerdown=e=>{if(e.isPrimary&&e.pointerType==='touch')contact={id:e.pointerId,x:e.clientX,y:e.clientY}}
  stamp.onpointercancel=()=>{contact=null}
  stamp.onpointerup=e=>{
   if(contact?.id!==e.pointerId)return
   const d=Math.hypot(e.clientX-contact.x,e.clientY-contact.y)
   contact=null
   if(d>10||document.elementFromPoint(e.clientX,e.clientY)!==stamp)return
   upAt=performance.now()
   printStamp()
  }
  stamp.onclick=e=>{
   if(e.detail&&performance.now()-upAt<550)return
   printStamp()
  }
 }
 $$('.paperOptions button').forEach((b,i)=>b.onclick=()=>{
  draft.scene=i;$$('.paperOptions button').forEach(a=>a.setAttribute('aria-pressed',a===b));changeScene()
 })
 $$('[data-color]').forEach((b,i)=>b.onclick=()=>{
  draft.ink=i;$$('[data-color]').forEach(a=>a.setAttribute('aria-pressed',a===b))
 })
 msg.oninput=by.oninput=()=>{draft.message=msg.value;draft.signature=by.value;out.textContent=defaults;background()}
 save.onclick=()=>{
  if(frame)cancelAnimationFrame(frame);paint();background()
  const pic=document.createElement('canvas');pic.width=1600;pic.height=1080
  const ctx=pic.getContext('2d');ctx.drawImage(card,0,0);ctx.drawImage(ink,0,0)
  try{
   const a=document.createElement('a');a.href=pic.toDataURL('image/png');a.download='给小虾丸的回信.png';a.click()
   out.textContent='已生成 1600 × 1080 的明信片，请在下载中查看。'
  }catch{out.textContent='当前浏览器无法导出图片，可以用系统截图保留这张回信。'}
 }
 changeScene();paint()
 cancel=()=>{document.removeEventListener('keydown',keys);cancelAnimationFrame(frame)}
}

const rawGain='https://github.com/BCXW-0/astrbot_plugin_maimai/blob/04e537f35fb5a3b1e499d0dd1a1c916c49af089c/libraries/rating_gain.py'
const lastRating={group:0,ds:'13.3',floor:'295',own:'297'}
function ratingDesk(){
 return `<div class="rateDesk"><div class="rateInputs">
 <fieldset><legend>这张谱现在在哪儿？</legend>${choices('计分情况',['榜外，分区已满','已在榜内','分区有空位'],lastRating.group)}</fieldset>
 <div class="rateFields"><label>谱面定数<input id="chartDs" inputmode="decimal" type="number" step=".1" min="1" max="15" aria-describedby="rateHint"></label>
 <label id="existing"><span>分区末位 RA</span><input type="number" min="0" step="1" max="337" inputmode="numeric" id="baseRating" aria-describedby="rateHint"></label></div>
 <div id="rateHint"></div>
 <div class="ratePresets"><span>手记里的例子</span><button data-demo="13.3">甲 · 13.3</button><button data-demo="13.4">乙 · 13.4</button></div></div>
 <div class="scoreResult"><div class="rateVisual">${art('maimai.svg','')}<span>SSS+<small>100.5000%</small></span></div>
 <div class="scoreRead" aria-live="polite"><span>总 Rating 最多可涨</span><output id="rateGain">+4</output><span id="rateExplain"></span></div></div></div>
 <aside class="rateFoot"><h2>这个数字怎么算出来的？</h2><p>选择一张谱，按 SSS+ 的成绩算一次。它能拿到的单曲 RA 是定数乘 22.512，再舍去小数。进榜后要扣掉被替换的分数，有空位才从零开始加。结果最低记作 0。</p><p>只估算这一张谱对总分的贡献。填分区末位时，旧曲看 B35，新曲看 B15。${ext(rawGain,'查看插件中的计算方法 ↗')}</p></aside>`
}
function estimateRating(ds,base){
 const maximum=Math.floor(Math.round(ds*10)*22512/10000)
 return {maximum,gain:Math.max(0,maximum-base)}
}
function setupRating(){
 const ds=$('#chartDs'),base=$('#baseRating'),gain=$('#rateGain'),explain=$('#rateExplain'),hint=$('#rateHint')
 ds.value=lastRating.ds
 function calc(){
  const group=lastRating.group
  const d=ds.valueAsNumber,b=group===2?0:base.valueAsNumber
  const valid=Number.isFinite(d)&&d>=1&&d<=15&&Math.abs(10*d-Math.round(d*10))<1e-8
  const possible=Number.isInteger(b)&&b>=0&&b<=337
  ds.setAttribute('aria-invalid',!valid);base.setAttribute('aria-invalid',!possible)
  const {maximum,gain:score}=estimateRating(d,b)
  const invalid=group===1&&b>maximum&&valid&&possible
  if(invalid)base.setAttribute('aria-invalid','true')
  if(!valid||!possible||invalid){
   gain.textContent='—'
   explain.textContent=!valid?'定数请填 1 到 15，最多一位小数。':!possible?'RA 请填 0 到 337 的整数。':`这张谱的最高 RA 是 ${maximum}。请核对榜内原分。`
   return
  }
  const baseline=['分区末位','原纪录','补入空位'][group]
  gain.textContent='+'+score
  explain.textContent=`单曲 ${maximum}${group===2?'，分区有空位，全额计入。':score?' − '+baseline+' '+b+' ＝ '+score+'。':'，未超过'+baseline+' '+b+'。'}`
  if(!reduceMotion()&&gain.animate){
   gain.getAnimations().forEach(m=>m.cancel())
   gain.animate([{transform:'translateY(3px)',opacity:.75},{transform:'none',opacity:1}],{duration:180,easing:'ease-out'})
  }
 }
 function change(i){
  lastRating.group=i
  $$('.rateDesk .choices button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
  $('#existing').hidden=i===2
  $('#existing span').textContent=i===1?'这张谱的原 RA':'分区末位 RA'
  base.value=i===1?lastRating.own:lastRating.floor
  hint.textContent=['填当前分区最后一名的分数。只有超过它的部分才会计入总分。','已经在 B50 里的谱，直接和自己的旧成绩比。','这张谱还没上榜，所在分区没满，整张谱的分数都可以加进去。'][i]
  calc()
 }
 $$('.rateDesk .choices button').forEach((b,i)=>b.onclick=()=>change(i))
 ds.oninput=()=>{lastRating.ds=ds.value;calc()}
 base.oninput=()=>{lastRating[lastRating.group===1?'own':'floor']=base.value;calc()}
 $$('[data-demo]').forEach(b=>b.onclick=()=>{ds.value=lastRating.ds=b.dataset.demo;lastRating.floor='295';change(0)})
 change(lastRating.group)
}

// Use the original image for detail work. Zoom is opt-in and scrollable on touchscreens.
function wirePhotos(){
 const imgs=$$('.leadImage img,.designSheet>img,.detail>img,.albumPic>img')
 for(const img of imgs){
  if(img.closest('a,button'))continue
  const link=document.createElement('button')
  link.type='button'
  link.className='zoomLink'
  link.setAttribute('aria-label','看大图，'+(img.alt||'小虾丸的发夹细节'))
  if(img.closest('.detail')){img.closest('.detail').removeAttribute('aria-hidden')}
  img.before(link)
  link.appendChild(img)
  link.insertAdjacentHTML('beforeend','<span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 9V5h4m6 0h4v4m0 6v4h-4M9 19H5v-4"/></svg></span>')
  link.onclick=()=>inspectPhoto(img)
 }
 const turn=$('.turnFrame')
 if(turn){
  const zoom=document.createElement('button');zoom.className='viewTurn';zoom.textContent='看大图'
  zoom.onclick=()=>inspectPhoto(turn.querySelector('img:not([hidden])'))
  turn.after(zoom)
 }
}
function inspectPhoto(img){
 const title=img.closest('.angles')?'模型渲染':img.closest('.designSheet')?'S05 立绘':$('.paper h1')?.textContent||'小虾丸的印象曲'
 const s=openSheet(title,`<div class="imageZoom" tabindex="0" aria-label="放大后可拖动或用方向键查看"><img draggable="false" alt="" id="zoomed"></div><div class="zoomFoot"><span></span><button class="bare" id="zoomToggle">放大</button></div>`)
 const box=$('.imageZoom'),pic=$('#zoomed'),btn=$('#zoomToggle')
 pic.src=img.src;pic.alt=img.alt||'小虾丸 S05 立绘'
 $('.zoomFoot span').textContent=pic.alt
 let drag=null,justDragged=false
 function toggle(x=.5,y=.5){
  const yes=box.classList.toggle('larger')
  btn.textContent=yes?'适应屏幕':'放大'
  btn.setAttribute('aria-pressed',yes)
  if(yes){
   const fit=Math.min(box.clientWidth/pic.naturalWidth,box.clientHeight/pic.naturalHeight)
   pic.style.width=Math.round(Math.max(box.clientWidth,pic.naturalWidth*fit*2.15))+'px'
   box.scrollLeft=x*pic.offsetWidth-box.clientWidth/2
   box.scrollTop=y*pic.offsetHeight-box.clientHeight/2
  }else pic.style.removeProperty('width')
 }
 pic.onclick=e=>{
  if(justDragged){justDragged=false;return}
  const rect=pic.getBoundingClientRect()
  toggle((e.clientX-rect.x)/rect.width,(e.clientY-rect.y)/rect.height)
 }
 btn.onclick=()=>toggle()
 box.onpointerdown=e=>{
  justDragged=false
  if(e.pointerType!=='mouse'||!box.classList.contains('larger'))return
  drag={x:e.clientX,y:e.clientY,l:box.scrollLeft,t:box.scrollTop}
 }
 box.onpointermove=e=>{
  if(!drag||!e.buttons)return
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>5){
   if(!justDragged)box.setPointerCapture(e.pointerId)
   justDragged=true
   box.scrollTo(drag.l+drag.x-e.clientX,drag.t+drag.y-e.clientY)
  }
 }
 box.onpointerup=box.onpointercancel=()=>{drag=null}
 s.addEventListener('close',()=>{if(box.isConnected)box.remove()},{once:true})
}

