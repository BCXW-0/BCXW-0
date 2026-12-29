(() => {
'use strict'
const $=selector=>document.querySelector(selector)
const panel=$('#musicPanel'), sound=$('#sound'), box=$('#songs'), seek=$('#seek'), input=$('#keyword')
const source=$('#sourceMark'), note=$('.musicMessage'), glyphs={
 fold:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
 order:'<path d="M3 5h18M3 12h9M3 19h9"/><path fill="currentColor" stroke="none" d="m16 10 7 5-7 5z"/>',
 shuffle:'<path d="M3 6h2q3 0 7 6t7 6h2M3 18h2q2 0 4-3m6-6q2-3 4-3h2m-3-3 3 3-3 3m0 6 3 3-3 3"/>',
 repeat:'<path d="m15 2 4 4-4 4M19 6H8q-5 0-5 6M9 22l-4-4 4-4m-4 4h11q5 0 5-6M11 10l1-1v6"/>',
 back:'<path fill="currentColor" stroke="none" d="M5 4a1.5 1.5 0 0 0-1.5 1.5v13a1.5 1.5 0 0 0 3 0v-13A1.5 1.5 0 0 0 5 4m3 7 10-7q2-1 2 1v14q0 2-2 1L8 13q-1.6-1 0-2"/>',
 next:'<path fill="currentColor" stroke="none" d="M19 4a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-3 0v-13A1.5 1.5 0 0 1 19 4m-3 7L6 4Q4 3 4 5v14q0 2 2 1l10-7q1.6-1 0-2"/>',
 listen:'<path fill="currentColor" stroke="none" d="M6 4.7Q6 2 8.4 3.6l11.1 7q2.3 1.4 0 2.8l-11.1 7Q6 22 6 19.3Z"/>',
 pause:'<path stroke-width="4.5" d="M8 5.5v13m8-13v13"/>',
 volume:'<path d="M3 9h4l5-4v14l-5-4H3zm13-1q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zm13 0 6 6m-6 0 6-6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 folder:'<path d="M12 6H9L7 3H2v17h20V6H12zm-3 7h6m-3-3v6"/>',
 cloud:'<path d="M6 19a4.5 4.5 0 0 1-1-9 7 7 0 0 1 14 0 4.5 4.5 0 0 1-1 9H6Z"/><path d="M11 15v-5l4-1"/><circle cx="9.6" cy="15" r="1.3"/>',
 refresh:'<path d="M20 10a8 8 0 1 0-2 8M20 4v6h-6"/>',
 external:'<path d="M10 14a4 4 0 0 0 6 0l4-4a4.3 4.3 0 0 0-6-6l-2 2M14 10a4 4 0 0 0-6 0l-4 4a4.3 4.3 0 0 0 6 6l2-2"/>'
}
const glyph=name=>'<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+glyphs[name]+'</svg>'
const changeIcon=(el,key,title)=>{el.innerHTML=glyph(key);el.title=title;el.setAttribute('aria-label',title)}
for(const el of panel.querySelectorAll('[data-glyph]'))el.innerHTML=glyph(el.dataset.glyph)
const THEME_ID=3460965089, DEFAULT_VOLUME=25
const seeded=window.XIAWAN_SONGS, originals=new Map(seeded.map(t=>[t.id,t]))
const local=new Map(), played=new Set(), failed=new Set()
let tracks=seeded, active, selected='all', mode=0, painting=false, nextLoad=0, initialized=false
let toast, playGuard, afterLoad=0, busy=false, connected=false
let continuing=null, preview=false, currentlyLocal=false
let backgroundSettled=false, waitingForGesture=false, listed=false, deviceVolume=false
function get(key){try{return JSON.parse(localStorage.getItem('xw3.'+key))}catch{return null}}
function save(key,value){try{localStorage.setItem('xw3.'+key,JSON.stringify(value))}catch{}}
const sec=val=>{const t=Math.max(0,Math.floor(val||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
const urlFor=t=>'https://music.163.com/song?id='+t.id
const streamFor=t=>'https://music.163.com/song/media/outer/url?id='+t.id+'.mp3'
const has=t=>local.has(t.id)
const playable=t=>!failed.has(t.id)&&(has(t)||played.has(t.id)||t.tested)
const every=()=>[...tracks,...[...local.values()].filter(x=>x.row.extra||!tracks.some(t=>t.id===x.row.id)).map(x=>x.row)]
const lookup=id=>every().find(t=>t.id===id)
function tell(message,time=3500){
 clearTimeout(toast);note.textContent=message;note.hidden=!message
 if(time)toast=setTimeout(()=>note.hidden=true,time)
}
const toText=s=>String(s||'').normalize('NFKC').toLocaleLowerCase().trim()
const keywords=t=>toText([t.title,t.artist,t.album].join(' '))
function node(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function jump(t){
 const a=node('a','remoteSong')
 a.href=urlFor(t);a.target='_blank';a.rel='noopener noreferrer'
 a.title='在网易云打开《'+t.title+'》';a.setAttribute('aria-label',a.title);a.innerHTML=glyph('external')
 return a
}
function drawCover(t){
 const image=$('#sleeve')
 const link=/^https:\/\/p\d+\.music\.126\.net\/[\w=+.\/-]+$/.test(t.image||'')?t.image+'?param=216y216':'./assets/cat.svg'
 image.onerror=()=>{image.onerror=null;image.src='./assets/cat.svg'}
 image.src=link
}
function renderList(keep=false){
 const oldTop=box.scrollTop,frag=document.createDocumentFragment()
 const words=toText(input.value).split(/\s+/).filter(Boolean)
 const pool=every(), names=new Set()
 $('#totalCount').textContent=tracks.length
 $('#goodCount').textContent=pool.filter(playable).length
 $('#localCount').textContent=local.size||''
 for(const t of panel.querySelectorAll('[data-tab]'))t.setAttribute('aria-pressed',String(t.dataset.tab===selected))
 let index=0
 for(const [pos,t] of pool.entries()){
  if(selected==='all'&&pos>=tracks.length||selected==='playable'&&!playable(t)||selected==='local'&&!has(t))continue
  if(words.length&&!words.every(w=>keywords(t).includes(w)))continue
  if(names.has(t.id))continue
  names.add(t.id);index++
  const row=node('div','songLine'+(active?.id===t.id?' currentSong':'')+(playable(t)?' available':''))
  row.dataset.id=t.id
  const btn=node('button','songSelect')
  if(t.id===active?.id)btn.setAttribute('aria-current','true')
  const number=node('span','num',selected==='all'?pos+1:index)
  const info=node('span','rowWords')
  info.append(node('strong','',t.title),node('small','',t.artist||t.album||'本地音频'))
  const side=node('span','songSide')
  side.append(node('span','duration',t.ms?sec(t.ms/1000):'—'))
  if(!playable(t)||has(t))side.append(node('small','',has(t)?'本地':t.extra?'不可用':'网易云'))
  else{const star=node('i','listStar','✦');star.setAttribute('aria-hidden','true');side.append(star)}
  btn.title=playable(t)?'播放 '+t.title:'试听公开外链 · 也可点右侧链接打开网易云'
  btn.setAttribute('aria-label',t.title+'，'+t.artist+'，'+(has(t)?'本地播放':playable(t)?'播放':'尝试公开音源'))
  btn.append(number,info,side)
  row.append(btn)
  if(!t.extra)row.append(jump(t))
  else row.append(node('span','remoteSong'))
  frag.append(row)
 }
 if(!index){
  const empty=node('div','emptyMusic',words.length?'没有找到匹配歌曲。':selected==='local'?'拖入或选择音频，文件只在本页播放。按歌名或「歌手 - 歌名」匹配，可以多选。':'暂时没有可播曲目。')
  if(!words.length){const pick=node('button','', '选择本地音乐');pick.onclick=()=>$('#tracksInput').click();empty.append(pick)}
  frag.append(empty)
 }
 box.replaceChildren(frag);box.scrollTop=keep?oldTop:0
}
function syncCurrent(){
 for(const n of box.querySelectorAll('.currentSong')){n.classList.remove('currentSong');n.firstElementChild.removeAttribute('aria-current')}
 const row=box.querySelector('[data-id="'+active.id+'"]')
 if(row){row.classList.add('currentSong');row.firstElementChild.setAttribute('aria-current','true')}
}
function locate(center=false){
 const target=box.querySelector('.currentSong')
 if(!target)return
 const y=target.offsetTop-box.offsetTop
 if(center||y<box.scrollTop||y+target.offsetHeight>box.scrollTop+box.clientHeight)box.scrollTop=y-(box.clientHeight-target.offsetHeight)/2
}
function songSource(){
 if(has(active))return '本地音频'
 if(active.id===THEME_ID)return '小虾丸的角色印象曲'
 return '网易云音乐'
}
function metadata(){
 $('#songName').textContent=active.title;$('#songName').title=active.title
 $('#songBy').textContent=active.artist||'本地音乐';$('#songBy').title=[active.artist,active.album].filter(Boolean).join(' · ')
 source.textContent=playable(active)?songSource():'尝试公开音源'
 drawCover(active);syncCurrent()
}
function showTime(){
 if(!active)return
 const length=connected&&Number.isFinite(sound.duration)?sound.duration:active.ms/1000
 const time=painting?+seek.value:connected?sound.currentTime:0
 seek.max=length||1
 if(!painting)seek.value=time
 const percent=Math.min(100,100*time/(length||1))
 seek.style.setProperty('--level',percent+'%')
 $('#musicProgress').setAttribute('stroke-dasharray',percent+' 100')
 $('#musicProgress').setAttribute('opacity',percent>0?'1':'0')
 seek.setAttribute('aria-valuetext',sec(time)+' / '+sec(length))
 $('#played').textContent=sec(time);$('#length').textContent=sec(length)
 updateButtons()
}
function status(playing,loading=false){
 busy=loading
 updateButtons()
 panel.classList.toggle('starting',loading)
 $('#radioDock').classList.toggle('audible',playing)
 $('#orb .bubbleTip').textContent=playing?'♫ '+active.title:'窗边随身听'
 if('mediaSession' in navigator){
  try{navigator.mediaSession.playbackState=playing?'playing':'paused'}catch{}
 }
 changeIcon($('#listen'),playing||loading?'pause':'listen',loading?'取消加载':playing?'暂停':'播放')
}
function failure(message='暂时不能站内播放'){
 clearTimeout(playGuard)
 sound.pause();status(false)
 connected=false;painting=false;afterLoad=0
 failed.add(active.id)
 const chain=continuing
 continuing=null
 renderList(true);showTime()
 if(chain&&chain.attempt<4&&move(chain.step,false,chain.attempt+1))return
 source.textContent=has(active)?'本地音频不可用':'未能起播'
 if(!active.extra){
  tell(message,7000)
  const link=jump(active);link.textContent='去网易云听';note.append(link)
  const skip=node('button','skipMusic','下一首可播')
  skip.onclick=()=>move(1)
  note.append(skip)
 }else tell('浏览器无法播放该音频，请检查文件格式。')
}
let resumeAfterClip=null
function attachClip(){
 const clip=$('.soundtrack video')
 if(!clip)return
 try{clip.volume=sound.volume;clip.muted=sound.muted}catch{}
 clip.addEventListener('play',()=>{
  if(!clip.isConnected)return
  cancelBackgroundStart()
  if(!sound.paused||busy){
   const t=active
   pause()
   resumeAfterClip={clip,t,sequence:nextLoad}
  }
 })
 const release=()=>{
  if(resumeAfterClip?.clip!==clip)return
  const {t,sequence}=resumeAfterClip
  resumeAfterClip=null
  if(sequence===nextLoad&&sound.paused&&active===t)play(t)
 }
 clip.addEventListener('pause',()=>{if(!clip.seeking)release()})
 clip.addEventListener('seeked',()=>{if(clip.paused)release()})
 clip.addEventListener('ended',release)
 clip.addEventListener('error',release)
 clip.addEventListener('clipclosed',release)
}
document.addEventListener('windowpage',attachClip)
attachClip()
function cancelBackgroundStart(){
 backgroundSettled=true
 waitingForGesture=false
}
function pause(){
 cancelBackgroundStart()
 ++nextLoad;continuing=null;clearTimeout(playGuard);sound.pause();status(false)
}
async function play(t,at=0,chain=null,background=false){
 if(!t)return
 resumeAfterClip=null
 const clip=$('.soundtrack video')
 if(clip&&!clip.paused)clip.pause()
 cancelBackgroundStart()
 const entry=++nextLoad
 continuing=chain
 clearTimeout(playGuard)
 note.hidden=true
 sound.pause()
 const same=t.id===active?.id&&connected&&!sound.error&&currentlyLocal===has(t)
 active=t;metadata()
 if(!same){
  connected=false;painting=false;afterLoad=at;preview=false;currentlyLocal=has(t)
  sound.src=has(t)?local.get(t.id).src:streamFor(t)
  sound.load()
 }
 status(false,true);showTime()
 playGuard=setTimeout(()=>{
  if(entry===nextLoad&&busy){++nextLoad;failure('加载超时。')}
 },14000)
 try{
  await sound.play()
  if(entry!==nextLoad)return
  clearTimeout(playGuard)
  if(!sound.paused)status(true)
 }catch(e){
  if(entry!==nextLoad)return
  clearTimeout(playGuard)
  if(e.name==='AbortError'){status(false);return}
  if(e.name==='NotAllowedError'){
   status(false)
   if(background){
    waitingForGesture=true
    $('#orb .bubbleTip').textContent='轻点，听小虾丸的印象曲'
   }else tell('轻点播放键开始听歌。')
   return
  }
  failure()
 }
}
function move(step,auto=false,attempt=0){
 const pool=every()
 let options=pool.filter(t=>playable(t)&&(selected!=='local'||has(t)))
 if(!options.length){if(!attempt)tell('当前没有可连播的歌曲。');return false}
 // After two inaccessible tracks, prefer files or tracks heard on both test runs.
 if(attempt>=2){
  const safer=options.filter(t=>has(t)||played.has(t.id)||t.stable)
  if(safer.length)options=safer
 }
 let next
 if(mode===2&&auto){sound.currentTime=0;next=active}
 else if(mode===1&&options.length>1){
  const random=options.filter(t=>t.id!==active.id)
  next=random[Math.floor(Math.random()*random.length)]
 }else{
  const start=pool.findIndex(t=>t.id===active.id)
  const ids=new Set(options.map(t=>t.id))
  for(let i=1;i<=pool.length;i++){
   const song=pool[(start+i*step+pool.length*2)%pool.length]
   if(ids.has(song.id)){next=song;break}
  }
 }
 if(!next)return false
 play(next,0,{step,attempt});locate()
 return true
}
sound.addEventListener('loadedmetadata',()=>{
 connected=true
 preview=!currentlyLocal&&Number.isFinite(sound.duration)&&active.ms>0&&sound.duration<active.ms/1000-3
 if(currentlyLocal&&active.extra&&Number.isFinite(sound.duration)){
  active.ms=sound.duration*1000
  const duration=box.querySelector('[data-id="'+active.id+'"] .duration')
  if(duration)duration.textContent=sec(sound.duration)
 }
 if(afterLoad){sound.currentTime=Math.min(afterLoad,sound.duration||afterLoad);afterLoad=0}
 showTime()
})
sound.addEventListener('timeupdate',showTime)
sound.addEventListener('playing',()=>{
 if(sound.paused)return
 clearTimeout(playGuard);status(true);continuing=null
 const was=playable(active)
 if(preview)failed.add(active.id)
 else{played.add(active.id);failed.delete(active.id)}
 source.textContent=preview?'网易云试听':songSource()
 if('mediaSession' in navigator&&'MediaMetadata' in window){
  try{navigator.mediaSession.metadata=new MediaMetadata({title:active.title,artist:active.artist,album:active.album||'窗边随身听',artwork:[{src:$('#sleeve').src}]})}catch{}
 }
 if(was!==playable(active))renderList(true)
})
sound.addEventListener('pause',()=>{if(sound.paused&&!busy)status(false)})
sound.addEventListener('ended',()=>move(1,true))
sound.addEventListener('error',()=>{if(!busy&&connected)failure('音频中断。')})
$('#listen').onclick=()=>busy||!sound.paused?pause():play(active)
$('#nextSong').onclick=()=>move(1);$('#backSong').onclick=()=>move(-1)
if('mediaSession' in navigator){
 const actions={play:()=>play(active),pause,previoustrack:()=>move(-1),nexttrack:()=>move(1),
  seekto:e=>{if(connected&&Number.isFinite(e.seekTime))sound.currentTime=e.seekTime}}
 for(const [action,fn] of Object.entries(actions)){
  try{navigator.mediaSession.setActionHandler(action,e=>{if(initialized)fn(e)})}catch{}
 }
}
$('#mode').onclick=()=>{
 mode=(mode+1)%3
 const text=['顺序播放','随机播放','单曲循环'][mode]
 changeIcon($('#mode'),['order','shuffle','repeat'][mode],text)
 tell(text+(mode===2?'':' · 自动跳过未确认的外链'),2300)
}
seek.oninput=()=>{painting=true;showTime()}
seek.onchange=()=>{
 const val=+seek.value
 painting=false
 if(connected)sound.currentTime=val
 else if(busy)afterLoad=val
 else play(active,val)
}
seek.onpointercancel=()=>{painting=false;showTime()}
function volume(percent){
 const level=Math.round(Math.min(100,Math.max(0,percent)))
 try{
  if(!deviceVolume)sound.volume=level/100
  if(Math.abs(sound.volume-level/100)>.006)deviceVolume=true
 }catch{deviceVolume=true}
 sound.muted=level===0
 const clip=$('.soundtrack video')
 if(clip)try{clip.volume=sound.volume;clip.muted=sound.muted}catch{}
 const value=level+'%'
 $('#volume').value=String(level)
 $('#volume').style.setProperty('--level',value)
 $('#volume').setAttribute('aria-valuetext',value)
 $('#gain').classList.toggle('nativeVolume',deviceVolume)
 $('#gainValue').textContent=deviceVolume?'使用设备音量键':value
 changeIcon($('#speaker'),sound.muted?'mute':'volume',deviceVolume?'音量':'音量 '+value)
 changeIcon($('#mute'),sound.muted?'mute':'volume',sound.muted?'取消静音':'静音')
}
volume(DEFAULT_VOLUME)
$('#volume').oninput=e=>volume(+e.target.value)
let previous=DEFAULT_VOLUME
$('#mute').onclick=()=>{if(!sound.muted)previous=Number($('#volume').value)||DEFAULT_VOLUME;volume(sound.muted?previous:0)}
function gain(open){$('#gain').hidden=!open;$('#speaker').setAttribute('aria-expanded',String(open))}
$('#speaker').onclick=()=>gain($('#gain').hidden)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#gain,#speaker'))gain(false)})
box.addEventListener('click',e=>{
 const btn=e.target.closest('.songSelect')
 if(!btn)return
 const t=lookup(+btn.closest('[data-id]').dataset.id)
 if(t?.id===active.id&&!sound.paused)pause()
 else play(t)
})
for(const tab of panel.querySelectorAll('[data-tab]'))tab.onclick=()=>{selected=tab.dataset.tab;renderList()}
function query(on){
 $('#musicQuery').hidden=!on;$('#findSongs').setAttribute('aria-expanded',String(on))
 if(on)input.focus({preventScroll:true})
 else{input.value='';renderList()}
}
input.oninput=()=>renderList()
$('#findSongs').onclick=()=>query($('#musicQuery').hidden)
$('#exitQuery').onclick=()=>query(false)
panel.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return
 if(!$('#gain').hidden){gain(false);e.preventDefault()}
 else if(!$('#musicQuery').hidden){query(false);e.preventDefault()}
})
$('#record').onclick=()=>{selected=active.extra?'local':'all';query(false);locate(true)}
$('#addFiles').onclick=()=>$('#tracksInput').click()
const norm=x=>toText(x).replace(/[\p{P}\p{Z}\p{S}]/gu,'')
let localId=0
function loadFiles(files){
 const added=[]
 for(const f of files){
  if(!/^audio\//.test(f.type)&&!/[.](mp3|wav|ogg|aac|m4a|opus|flac)$/i.test(f.name))continue
  const title=f.name.replace(/\.[^.]+$/,'')
  const key=norm(title)
  const stripped=norm(title.replace(/^\s*\d{1,3}\s*[-.、_ ]+\s*/,''))
  const exact=k=>tracks.filter(t=>[norm(t.title),norm(t.artist+t.title),norm(t.title+t.artist)].includes(k))
  let matches=exact(key)
  if(!matches.length&&stripped&&key!==stripped)matches=exact(stripped)
  const t=matches.length===1?matches[0]:{id:--localId,title,artist:'本地音乐',album:'',image:'',extra:true,ms:0}
  if(local.has(t.id))continue
  local.set(t.id,{src:URL.createObjectURL(f),row:t})
  failed.delete(t.id);added.push(t)
 }
 if(!added.length){tell('没有新增音频。请选择浏览器支持的音乐文件。');return}
 selected='local';query(false);play(added[0])
 tell('已添加 '+added.length+' 首，刷新页面后移除。文件未上传。',3900)
}
$('#tracksInput').onchange=e=>{
 const files=[...e.target.files]
 e.target.value=''
 loadFiles(files)
}
panel.addEventListener('dragover',e=>{
 if(!e.dataTransfer?.types.includes('Files'))return
 e.preventDefault();e.dataTransfer.dropEffect='copy'
 panel.classList.add('acceptFiles')
})
panel.addEventListener('dragleave',e=>{
 if(!panel.contains(e.relatedTarget))panel.classList.remove('acceptFiles')
})
panel.addEventListener('drop',e=>{
 e.preventDefault();panel.classList.remove('acceptFiles')
 if(e.dataTransfer?.files.length)loadFiles([...e.dataTransfer.files])
})
function prepare(){
 if(initialized)return
 initialized=true
 active=lookup(THEME_ID)||originals.get(THEME_ID)||tracks.find(playable)||tracks[0]
 metadata();showTime()
}
function startOnHome(){
 if(backgroundSettled||document.hidden||!$('#main').classList.contains('isHome'))return
 prepare()
 // Never start unexpectedly at full hardware volume on mobile Safari.
 if(deviceVolume){backgroundSettled=true;return}
 play(lookup(THEME_ID)||originals.get(THEME_ID)||active,0,null,true)
}
function resumeFromGesture(){
 if(!waitingForGesture||!active||!sound.paused)return
 play(active)
}
panel.addEventListener('radiochange',e=>{
 if(!e.detail){gain(false);panel.classList.remove('acceptFiles');return}
 prepare()
 if(!listed){listed=true;renderList();showTime();locate(true)}
 resumeFromGesture()
})
// Wait for a real click or tap if the browser denied audible autoplay. Never
// restart on scrolling, on later navigation or after an explicit pause.
document.addEventListener('click',e=>{
 if(!e.isTrusted||e.target.closest('#radioDock,.soundtrack,dialog,input,textarea,select,[data-play-id],[target="_blank"]'))return
 resumeFromGesture()
},true)
// One audio element for the home theme, articles and the floating player.
function updateButtons(){
 const btns=document.querySelectorAll('[data-play-id]')
 if(!btns.length)return
 let problem=false
 for(const b of btns){
  const id=Number(b.dataset.playId),song=lookup(id)||originals.get(id)
  const current=active?.id===id,isOn=current&&!sound.paused&&!busy
  const label=current&&busy?'取消加载':isOn?'暂停':failed.has(id)?'重试':current&&connected&&sound.currentTime?'继续':'播放'
  b.classList.toggle('running',isOn);b.classList.toggle('pending',current&&busy)
  b.setAttribute('aria-label',label+' '+(b.querySelector('b')?.textContent||'')+' '+song.title)
  b.setAttribute('aria-pressed',!!isOn)
  const action=b.querySelector('.tuneAct'),text=label==='播放'?b.dataset.duration:(isOn||label==='继续')?sec(sound.currentTime)+' / '+b.dataset.duration:label
  if(action.textContent!==text)action.textContent=text
  b.querySelector('i').style.width=current&&connected&&sound.duration?(100*sound.currentTime/sound.duration)+'%':'0'
  if(current&&failed.has(id)&&!isOn&&!busy)problem=true
 }
 const out=document.querySelector('.audioMsg')
 if(!out)return
 const code=problem?'fail'+active.id:deviceVolume?'device':''
 if(out.dataset.message===code)return
 out.dataset.message=code
 out.textContent=problem?'这次没有连上音源。可以重试，或':''
 if(problem){const link=jump(active);link.textContent='在网易云里听 ↗';out.append(link)}
 else if(deviceVolume)out.textContent='这台设备的音量由系统控制。'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-play-id]')
 if(!b)return
 prepare()
 const id=+b.dataset.playId,t=lookup(id)||originals.get(id)
 if(!t)return
 if(id===active.id&&(busy||!sound.paused))pause()
 else{play(t);if(listed)locate()}
 updateButtons()
})
document.addEventListener('windowpage',updateButtons)
updateButtons()

document.addEventListener('visibilitychange',startOnHome)
document.addEventListener('windowpage',startOnHome)
startOnHome()
})()
