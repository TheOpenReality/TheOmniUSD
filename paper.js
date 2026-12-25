const find = s => document.querySelector(s)
const select = s => [...document.querySelectorAll(s)]
const gallery = [
  [['scene-1','Robotics lab'],['scene-4','Animation studio'],['scene-7','Industrial workshop']],
  [['scene-2','Coffee station'],['scene-3','Breakfast preparation'],['scene-10','Kitchen appliances'],['scene-5','Computer workstation'],['scene-8','Mechanism bench'],['scene-9','Creative desk'],['scene-6','Record player'],['scene-11','Storage boxes'],['scene-12','Tabletop game']],
  [['robot-1','Unitree G1 at the piano'],['robot-3','ALOHA turning a dial'],['robot-4','UR10e inserting a drive carrier']],
  [['cad-1','Folding bicycle'],['cad-2','Frame separation'],['cad-3','Exploded assembly']]
]
const tabs=select('.scene-tabs button')
function switchSet(i) {
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
  find('#gallery').innerHTML=gallery[i].map(([path,label])=>
    '<figure><button data-enlarge="'+path+'"><img alt="'+label+'" loading="lazy" src="assets/'+path+'.webp"></button><figcaption>'+label+'</figcaption></figure>'
  ).join('')
}
tabs.forEach((t,i)=>t.addEventListener('click',()=>switchSet(i)))
switchSet(0)
const dialog=find('dialog')
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-enlarge]')
  if(!button)return
  const pic=dialog.querySelector('img')
  pic.src=button.querySelector('img').src
  pic.alt=button.querySelector('img').alt
  dialog.showModal()
  updateTeaser()
})
dialog.onclick=()=>dialog.close()
document.addEventListener('visibilitychange',()=>{if(document.hidden)select('video').forEach(v=>v.pause())})
if ('IntersectionObserver' in window) {
  const seen=new WeakSet()
  const observer=new IntersectionObserver(items=>{
    for (const {target,isIntersecting,intersectionRatio} of items) {
      if (!isIntersecting) target.pause()
      if (intersectionRatio<.5 || !target.hasAttribute('data-loop') || seen.has(target)) continue
      if (document.hidden|| matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) continue
      seen.add(target)
      target.play().catch(()=>{})
    }
  },{threshold:[0,.5]})
  select('main video').forEach(v=>observer.observe(v))
}
let reset
find('#copy').onclick=async()=>{
  let success=false
  const el=find('pre')
  try{await navigator.clipboard.writeText(el.innerText);success=true}
  catch {
    const r=document.createRange();r.selectNodeContents(el)
    const s=getSelection();s.removeAllRanges();s.addRange(r)
    try{success=document.execCommand('copy')}catch{}
    if(success)s.removeAllRanges()
  }
  find('#copy').textContent=success?'Copied':'Selected'
  clearTimeout(reset);reset=setTimeout(()=>{find('#copy').textContent='Copy'},2000)
}

const demoGroups = [[["g1", "Unitree G1", "Piano keys", [[1.6, "C3 contact"]]], ["drawer", "Google Robot", "Tool drawer", []], ["aloha", "ALOHA", "Microwave", []], ["server", "UR10e", "Drive carrier", []], ["bowls", "ARX X5", "Bowl stacking", [[13.48, "Stacked bowls"]]], ["fryer", "RL + π₀.₅", "Air fryer", [[0, "Open"], [1.765, "Transfer"], [20, "Close"]]]], [["motion00", "Animation", "Piano", [[10.1875, "Frame 245"]]], ["motion01", "Animation", "Keyboard", [[0.89583, "H"], [1.39583, "E"], [1.85417, "L"], [2.1875, "L"], [2.64583, "O"], [3.39583, "Space"], [4.0625, "O"], [4.52083, "R"], [5.0625, "B"], [5.5625, "I"], [6.0625, "T"], [7.35417, "Enter"]]], ["motion02", "Animation", "Camera", [[2.10417, "Focus 1"], [2.97917, "Shutter 1"], [3.39583, "Advance 1"], [4.22917, "Focus 2"], [5.10417, "Shutter 2"], [5.52083, "Advance 2"], [6.35417, "Focus 3"], [7.22917, "Shutter 3"], [7.64583, "Advance 3"]]], ["motion03", "Animation", "Espresso machine", [[1.35417, "Lock"], [3.14583, "Brew"], [7.97917, "Stop"]]], ["motion04", "Animation", "Toaster", [[0.52083, "Insert"], [2.77083, "Lower"], [6.5625, "Release"]]], ["motion05", "Animation", "Printer", [[1.02083, "Print"], [4.0625, "Collect"], [6.35417, "Shred"]]], ["motion06", "Animation", "Spot welder", [[0.89583, "Start"], [2.35417, "Weld 1"], [4.1875, "Weld 2"], [6.02083, "Weld 3"], [7.97917, "Power off"]]], ["motion07", "Animation", "Washing machine", [[0.1875, "Load"], [3.27083, "Close"], [6.14583, "Start"]]], ["motion08", "Animation", "Wheelbarrow", [[1.02083, "Lift"], [2.8125, "Push"], [5.64583, "Lower"]]], ["motion09", "Animation", "Luggage", [[1.0625, "Extend"], [2.9375, "Walk"], [6.1875, "Scan"]]]], [["cad01", "Assembly", "Grand piano", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad02", "Assembly", "Blender", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad03", "Assembly", "Coffee grinder", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad04", "Assembly", "Record player", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad05", "Assembly", "Air purifier", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad06", "Assembly", "Folding bicycle", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad07", "Assembly", "Pruning shears", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad08", "Assembly", "Bathroom scale", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad09", "Assembly", "Can opener", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]], ["cad10", "Assembly", "Monitor", [[0, "Assembled"], [1.8, "Separating"], [4, "Exploded"], [6.5, "Returning"]]]]]
const filmNotes = [
  'The first four clips show scripted interactions in PhysX. The X5 stacks bowls in MuJoCo. The air fryer clip shows the third trial of Smooth v1, the one success in five trials.',
  'The full videos pair each rendered scene with its Blender rig. The nine animations after the piano include 44 input cues. Select a cue to inspect the corresponding frame.',
  'Each eight-second clip keeps the intact product in view as the second copy separates into groups and reassembles.'
]
const path = key => 'assets/demos/'+key
const movieTabs=select('.movie-tabs button')
function changeGroup(i) {
  movieTabs.forEach((button,j)=>button.setAttribute('aria-pressed',i===j))
  find('#films').className=i===0?'six':'ten'
  find('#films').innerHTML=demoGroups[i].map(([id,title,label])=>
    '<button data-open="'+id+'"><span><img loading="lazy" alt="" src="'+path(id)+'.webp"></span>'+(i===0?title+' · ':'')+label+'</button>'
  ).join('')
  find('#overview-note').textContent=filmNotes[i]
}
movieTabs.forEach((t,i)=>t.onclick=()=>changeGroup(i))
changeGroup(0)

const films=demoGroups.flat()
const watch=find('#watch'), player=watch.querySelector('video')
// The three previews share the full film player and the gallery's cue points.
const fold=find('#piano')
const cards=select('#piano .plate')
const previews=select('#piano video')
const toggle=find('#play-all')
const strip=find('.piano')
const mobile=matchMedia('(max-width:760px)')
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const cycle=5200
let playing=!reduced.matches && !navigator.connection?.saveData
let focused=1, activeFilm=0, visible=false
let hold=false, touchStart=null, lastKey=-1, timer, elapsed=0

// The 52 white keys and 36 black keys select scenes. They do not transcribe a performance.
const keys=Array.from({length:52},(_,i)=>{
  const key=document.createElement('i')
  if(i<51 && [0,1,3,4,5].includes((i+5)%7))key.className='black'
  strip.append(key)
  return key
})
function lightKey(i){
  if(lastKey===i)return
  keys[lastKey]?.classList.remove('lit')
  keys[i]?.classList.add('lit')
  lastKey=i
}
function showScene(index){
  elapsed=0
  focused=(index+cards.length)%cards.length
  cards.forEach((card,i)=>{
    card.classList.toggle('chosen',i===focused)
    card.dataset.side=i===focused?'middle':i<focused?'left':'right'
  })
  find('#teaser').style.setProperty('--light',(focused+.5)*100/cards.length+'%')
  updateTeaser()
}
function stepPreview(){
  if(hold || touchStart || fold.querySelector(':focus-visible'))return
  elapsed+=100
  if(elapsed>=cycle)showScene(focused+1)
  lightKey(Math.floor((focused+elapsed/cycle)*keys.length/cards.length))
}
function updateTeaser(){
  const active=playing && visible && !document.hidden && !find('dialog[open]')
  toggle.title=playing?'Pause previews':'Play previews'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.querySelector('use').setAttribute('href',playing?'#pause':'#play')
  find('#top').classList.toggle('paused',!active)
  previews.forEach((video,i)=>{
    const chosen=i===focused
    const card=cards[i]
    const label=card.querySelector('.label span').textContent
    card.setAttribute('aria-label',(mobile.matches&&!chosen?'Focus on ':'Watch ')+label)
    if(active && (chosen||!mobile.matches)){
      if(video.paused)video.play().catch(()=>{})
    }else video.pause()
  })
  clearInterval(timer)
  if(active)timer=setInterval(stepPreview,100)
  else lightKey(-1)
}
toggle.onclick=()=>{playing=!playing;updateTeaser()}
reduced.onchange=()=>{playing=!reduced.matches&&!navigator.connection?.saveData;updateTeaser()}
mobile.onchange=updateTeaser
cards.forEach((card,i)=>{
  card.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse' && !mobile.matches){
      hold=true
      showScene(i)
      lightKey(Math.round((i+.5)*keys.length/cards.length))
    }
  })
  card.addEventListener('focus',()=>{
    if(card.matches(':focus-visible'))showScene(i)
  })
  card.addEventListener('click',e=>{
    // On a narrow screen, first bring the collapsed scene forward.
    if(mobile.matches && focused!==i){
      e.stopPropagation()
      showScene(i)
    }
  })
})
function releaseHover(){
  hold=false
  elapsed=0
  lightKey(-1)
}
fold.addEventListener('pointerleave',releaseHover)
fold.addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  e.preventDefault()
  showScene(focused+(e.key==='ArrowRight'?1:-1))
  cards[focused].focus({preventScroll:true})
})
fold.addEventListener('touchstart',e=>{
  touchStart=e.touches.length===1?e.touches[0]:null
},{passive:true})
fold.addEventListener('touchend',e=>{
  if(!touchStart)return
  const dx=touchStart.clientX-e.changedTouches[0].clientX
  const dy=touchStart.clientY-e.changedTouches[0].clientY
  touchStart=null
  if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.4){
    if(e.cancelable)e.preventDefault()
    showScene(focused+Math.sign(dx))
  }
},{passive:false})
fold.addEventListener('touchcancel',()=>{touchStart=null})
function selectKey(e){
  const rect=strip.getBoundingClientRect()
  const position=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))
  const i=Math.min(cards.length-1,Math.floor(position*cards.length))
  if(i!==focused)showScene(i)
  lightKey(Math.round(position*(keys.length-1)))
}
strip.onpointermove=e=>{
  if(e.pointerType==='mouse'){hold=true;selectKey(e)}
}
strip.onpointerdown=selectKey
strip.onpointerleave=releaseHover
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(!visible)releaseHover()
    updateTeaser()
  })
  observer.observe(fold)
}else visible=true
document.addEventListener('visibilitychange',updateTeaser)
dialog.addEventListener('close',updateTeaser)
updateTeaser()

function playClip(i) {
  activeFilm=(i+films.length)%films.length
  const [key,title,label,cues]=films[activeFilm]
  find('#watch-title').textContent=title+' · '+label
  player.poster=path(key)+'.webp'
  player.src=path(key)+'.mp4'
  player.setAttribute('aria-label',title+' · '+label)
  find('#markers').replaceChildren()
  for(const [t,name] of cues){
    const marker=document.createElement('button')
    marker.textContent=name
    marker.title='Inspect at '+t.toFixed(2)+' s'
    marker.addEventListener('click',()=>{
      player.pause()
      player.currentTime=t
    })
    find('#markers').append(marker)
  }
  if(!cues.length) find('#markers').textContent=(activeFilm+1)+' / '+films.length
  if(!watch.open)watch.showModal()
  updateTeaser()
  player.play().catch(()=>{})
}
document.addEventListener('click',e=>{
  const target=e.target.closest('[data-open]')
  if(target)playClip(films.findIndex(row=>row[0]===target.dataset.open))
})
watch.addEventListener('close',()=>{
  player.pause()
  player.removeAttribute('src')
  player.load()
  updateTeaser()
})
watch.addEventListener('click',ev=>{
  if(ev.target!==watch)return
  const rect=watch.getBoundingClientRect()
  if(ev.clientX<rect.left || ev.clientX>rect.right || ev.clientY<rect.top || ev.clientY>rect.bottom)watch.close()
})
find('#exit-film').onclick=()=>watch.close()
find('#prev-film').onclick=()=>playClip(activeFilm-1)
find('#next-film').onclick=()=>playClip(activeFilm+1)
watch.addEventListener('keydown',e=>{
  if(e.target!==player && ['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    playClip(activeFilm+(e.key==='ArrowLeft'?-1:1))
  }
})
