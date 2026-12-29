(() => {
'use strict'
const one = selector => document.querySelector(selector)
const dock = one('#radioDock'), orb = one('#orb'), panel = one('#musicPanel')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const clamp = (x,a,b) => Math.max(a,Math.min(x,b))
let active = false, gesture, ignoreClick = false, saved
try { saved = JSON.parse(localStorage.getItem('xiawan.musicOrb.v2')) } catch {}
if (!saved || !['left','right'].includes(saved.side) || !Number.isFinite(saved.y)) saved = {side:'right',y:1}
function limits(){
 const size=orb.offsetWidth, w=dock.clientWidth,h=Math.min(window.innerHeight,dock.clientHeight)
 const edge=w<=630?12:Math.min(30,Math.round(w*.022))
 const bottom=Math.max(w<=630?8:18,parseFloat(getComputedStyle(dock).paddingBottom)||0)
 return {w,h,size,edge,right:w-size-edge,low:Math.max(edge,h-size-bottom)}
}
let px=0,py=0
function place(x,y,m=limits()){
 px=clamp(x,m.edge,m.right);py=clamp(y,m.edge,m.low)
 orb.style.left=px+'px';orb.style.top=py+'px'
 dock.classList.toggle('west',px+m.size/2<m.w/2)
 if(active)positionPanel(m)
}
function restore(){
 const m=limits()
 place(saved.side==='left'?m.edge:m.right,m.edge+saved.y*(m.low-m.edge),m)
}
function remember(m){
 saved={side:px+m.size/2<m.w/2?'left':'right',y:clamp((py-m.edge)/(m.low-m.edge||1),0,1)}
 try { localStorage.setItem('xiawan.musicOrb.v2', JSON.stringify(saved)) } catch {}
}
function positionPanel(m=limits()){
 const w=panel.offsetWidth,h=panel.offsetHeight,margin=12
 let x=px+m.size-w,y=py-h-12
 if(px+m.size/2<m.w/2)x=px
 if(y<margin){
  if(py+m.size+12+h<=m.h-margin)y=py+m.size+12
  else {
   y=clamp(py-h*.6,margin,m.h-h-margin)
   if(px>=w+margin+12)x=px-w-12
   else if(m.w-px-m.size>=w+margin+12)x=px+m.size+12
  }
 }
 x=clamp(x,margin,m.w-w-margin)
 y=clamp(y,margin,m.h-h-margin)
 panel.style.left=x+'px';panel.style.top=y+'px'
 panel.style.transformOrigin=clamp(px+m.size/2-x,12,w-12)+'px '+clamp(py+m.size/2-y,0,h)+'px'
 dock.classList.toggle('overlap',active&&px+m.size>x&&px<x+w&&py+m.size>y&&py<y+h)
}
function reveal(next,focus=false){
 if(active===next)return
 active=next
 panel.dispatchEvent(new CustomEvent('radiochange',{detail:next}))
 if(next)positionPanel()
 if(!next&&focus)orb.focus({preventScroll:true})
 panel.inert=!next
 panel.setAttribute('aria-hidden',String(!next))
 orb.setAttribute('aria-expanded',String(next))
 orb.setAttribute('aria-label',next?'收起网易云歌单':'打开网易云歌单，可拖动悬浮球')
 dock.classList.toggle('unfold',next)
 if(!next)dock.classList.remove('overlap')
 if(next&&focus)one('#fold').focus({preventScroll:true})
}
function sparks(x,y,count=13,music=false){
 if(reduceMotion())return
 for(let i=0;i<count;i++){
  const node=document.createElement('i'),t=(i/count)*Math.PI*2+Math.random()*.32,span=26+Math.random()*61
  node.className='spark'
  node.textContent=music&&i%4===0?(i%8?'♪':'♫'):i%2?'✦':'·'
  node.style.left=x+'px';node.style.top=y+'px'
  node.style.color=['#ffcb85','#fff0ca','#ffe9aa','#a9dbff'][i%4]
  node.style.fontSize=(11+Math.random()*11)+'px'
  document.body.append(node)
  const fx=node.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:0},{opacity:1,offset:.15},{transform:'translate('+Math.cos(t)*span+'px,'+(Math.sin(t)*span-(music?48:15))+'px) scale(.75) rotate('+Math.round(Math.cos(t)*55)+'deg)',opacity:0}],{duration:600+Math.random()*500,easing:'cubic-bezier(.1,.64,.35,1)'})
  fx.onfinish=fx.oncancel=()=>node.remove()
 }
}
orb.addEventListener('click',e=>{
 if(ignoreClick&&e.detail){ignoreClick=false;return}
 const box=orb.getBoundingClientRect()
 if(!active)sparks(box.x+box.width/2,box.y+box.height/2,13,true)
 reveal(!active,e.detail===0)
})
orb.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return
 ignoreClick=false
 const b=orb.getBoundingClientRect()
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-b.left,dy:e.clientY-b.top,moved:false}
 orb.setPointerCapture(e.pointerId)
})
orb.addEventListener('pointermove',e=>{
 if(!gesture||gesture.id!==e.pointerId)return
 if(!gesture.moved&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)<6)return
 if(!gesture.moved){
  gesture.moved=true;dock.classList.add('drag');reveal(false)
 }
 place(e.clientX-gesture.dx,e.clientY-gesture.dy)
})
function release(e){
 if(!gesture||gesture.id!==e.pointerId)return
 if(gesture.moved){
  ignoreClick=true;remember(limits());dock.classList.remove('drag');restore()
  sparks(px+orb.offsetWidth*.5,py+orb.offsetHeight*.55,8)
 }
 gesture=null
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])orb.addEventListener(event,release)
orb.addEventListener('keydown',e=>{
 if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home'].includes(e.key))return
 e.preventDefault()
 const m=limits()
 if(e.key==='Home'){place(m.right,m.low,m)}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight')place(e.key==='ArrowLeft'?m.edge:m.right,py,m)
 else place(px,py+(e.key==='ArrowDown'?36:-36),m)
 remember(m)
})
one('#fold').onclick=()=>reveal(false,true)
document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'&&!e.defaultPrevented)reveal(false,true)})
document.addEventListener('pointerdown',e=>{if(active&&!dock.contains(e.target))reveal(false)})
one('#open').addEventListener('click',()=>reveal(false))
document.addEventListener('click',e=>{if(active&&e.target.closest('[data-prefs],[data-outline]'))reveal(false)})
window.addEventListener('resize',restore)
new ResizeObserver(()=>{if(active)positionPanel()}).observe(panel)
restore()
requestAnimationFrame(()=>requestAnimationFrame(()=>dock.classList.add('ready')))

const road=one('#reading'), meter=road.firstElementChild
function measure(){
 if(road.hidden)return
 const end=one('.prose').getBoundingClientRect().bottom+scrollY-innerHeight
 meter.style.width=clamp(100*scrollY/Math.max(1,end),0,100)+'%'
}
let settle
window.addEventListener('scroll',()=>{
 measure()
 if(active||gesture||reduceMotion())return
 dock.classList.add('quiet')
 clearTimeout(settle)
 settle=setTimeout(()=>dock.classList.remove('quiet'),520)
},{passive:true})
window.addEventListener('resize',measure)
let cleanSky=()=>{}
function sky(host){
 const air=host.querySelector('.air'),pin=host.querySelector('#hairpin')
 const mobile=matchMedia('(max-width:630px)')
 // Coordinates are expressed in the original 2172 × 724 window composition.
 air.innerHTML=`<div class="sky"><div class="far"></div><div class="near"></div></div>
 <span class="lightpool"></span><span class="stove"></span><i class="eyeGlint eyeA"></i><i class="eyeGlint eyeB"></i>
 <div class="steam"><i></i><i></i><i></i></div>
 <div class="shower"></div>
 <svg class="constellation" viewBox="0 0 200 166" fill="none" stroke-linejoin="round" stroke-linecap="round">
 <path class="line" pathLength="1" d="M17 86 23 12 72 43 116 39 165 9 166 65 181 92 163 126 122 147 67 147 29 124 17 86"/>
 <path class="whisk" d="m61 87 3-4m63 2 3-4m-49 22q8 12 15-1 9 11 16-1"/><g class="stars"></g></svg>`
 const skyLayer=air.querySelector('.sky')
 for(let i=0;i<53;i++){
  const el=document.createElement('b')
  el.style.cssText='left:'+(1+Math.random()*58)+'%;top:'+(2+Math.random()*47)+'%;--t:'+ (2.1+Math.random()*3.6)+'s;animation-delay:-'+(Math.random()*6)+'s'
  if(i%9===0)el.className='bright'
  skyLayer.children[i%2].append(el)
 }
 const dots=[[17,86],[23,12],[72,43],[116,39],[165,9],[166,65],[181,92],[163,126],[122,147],[67,147],[29,124]]
 air.querySelector('.stars').innerHTML=dots.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?3:4}" style="--d:${i*.092}s"/>`).join('')
 function layout(){
  const width=host.clientWidth,height=host.clientHeight,style=getComputedStyle(host)
  const picH=mobile.matches?parseFloat(style.backgroundSize.split(' ').at(-1)):Math.max(height,width/3)
  const picW=3*picH, left=(width-picW)*parseFloat(style.backgroundPositionX)/100, top=mobile.matches?0:(height-picH)/2
  Object.assign(air.style,{left:left+'px',top:top+'px',width:picW+'px',height:picH+'px'})
  pin.style.left=(left+picW*.797)+'px';pin.style.top=(top+picH*.296)+'px'
  const leftEdge=Math.max(0,-left/picW)
  const cx=mobile.matches?clamp(leftEdge+.069,.477,.571):.507
  air.querySelector('.constellation').style.left=100*cx+'%'
 }
 const ro=new ResizeObserver(layout);ro.observe(host);layout()
 const visible=new IntersectionObserver(([entry])=>host.classList.toggle('asleep',!entry.isIntersecting))
 visible.observe(host)
 function streak(special=false){
  if(reduceMotion()||host.classList.contains('asleep')||document.hidden)return
  const m=document.createElement('i')
  const x=special?.68:.27+Math.random()*.35
  m.style.left=x*100+'%';m.style.top=(special?2:Math.random()*14)+'%'
  air.querySelector('.shower').append(m)
  m.onanimationend=()=>m.remove()
  setTimeout(()=>m.remove(),2100)
 }
 let rate=setInterval(streak,12300)
 let glide=0
 function point(e){
  if(reduceMotion()||e.pointerType==='touch'||glide)return
  glide=requestAnimationFrame(()=>{
   const box=host.getBoundingClientRect()
   air.style.setProperty('--xx',((e.clientX-box.left)/box.width-.5)*17+'px')
   air.style.setProperty('--yy',((e.clientY-box.top)/box.height-.5)*14+'px')
   glide=0
  })
 }
 host.addEventListener('pointermove',point)
 function drawComet(){
  if(reduceMotion())return
  const dest=air.querySelector('.constellation').getBoundingClientRect(),src=pin.getBoundingClientRect(),box=host.getBoundingClientRect()
  const x0=src.x+src.width/2-box.x,y0=src.y+src.height/2-box.y
  const x1=dest.x+dest.width*.085-box.x,y1=dest.y+dest.height*.52-box.y
  const track=document.createElementNS('http://www.w3.org/2000/svg','svg')
  track.setAttribute('class','comet')
  const path='M'+x0+' '+y0+' Q'+(x0+x1)/2+' '+(-box.height*.14)+' '+x1+' '+y1
  track.innerHTML='<path d="'+path+'" pathLength="1"/><circle r="3.4" fill="#ffefab"/>'
  host.append(track)
  const head=track.lastChild
  head.style.offsetPath='path("'+path+'")'
  const flight=head.animate([{offsetDistance:'0%',opacity:0},{opacity:1,offset:.12},{offsetDistance:'100%',opacity:1}],{duration:800,easing:'ease-in-out',fill:'forwards'})
  flight.onfinish=()=>{
   const target=air.querySelector('.constellation').getBoundingClientRect()
   if(host.isConnected&&host.classList.contains('wishing'))sparks(target.x+target.width*.085,target.y+target.height*.52,8)
   track.remove()
  }
 }
 pin.onclick=()=>{
  const yes=host.classList.toggle('wishing')
  pin.setAttribute('aria-pressed',String(yes));pin.title=yes?'收起猫咪星座':'点亮猫咪星座'
  const b=pin.getBoundingClientRect()
  sparks(b.x+b.width/2,b.y+b.height/2,18)
  if(yes)drawComet()
 }
 const glass=host.querySelector('.glass')
 glass.addEventListener('click',e=>{if(!reduceMotion())sparks(e.clientX,e.clientY,7)})
 cleanSky=()=>{ro.disconnect();visible.disconnect();clearInterval(rate);cancelAnimationFrame(glide);host.removeEventListener('pointermove',point)}
}
function changePage(){
 cleanSky();cleanSky=()=>{}
 restore()
 if(one('.hero'))sky(one('.hero'))
 road.hidden=!one('.prose .next')
 measure()
 if(!reduceMotion()&&scrollY<4){
  document.querySelectorAll('.postRow,.project').forEach((n,i)=>{
   n.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:260,delay:Math.min(i,4)*32,easing:'ease-out',fill:'backwards'})
  })
 }
}
document.addEventListener('windowpage',changePage)
changePage()
})()
