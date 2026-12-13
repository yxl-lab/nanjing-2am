'use strict';
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const time = frame => pad(Math.floor(frame / 1440))+':'+pad(Math.floor(frame / 24)%60);
const params = new URLSearchParams(location.search);
const requested = Math.min(33,Math.max(0, (parseInt(params.get('shot'),10)||1)-1));
const repo = 'https://github.com/yxl-lab/nanjing-2am';
const menu=$('menu');
function toggle(on) {
  document.body.classList.toggle('open',on);
  menu.setAttribute('aria-expanded',on);
  menu.setAttribute('aria-label',on?'关闭导航':'展开导航');
}
menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggle(false)});
function cycle(n,paint,start=0) {
  let at=start;
  function move(i) {at=(i+n)%n;paint(at)}
  $('prev').onclick=()=>move(at-1);
  $('next').onclick=()=>move(at+1);
  document.addEventListener('keydown',e=>{
    if (e.target.matches('input,textarea,select') || e.altKey || e.metaKey || e.ctrlKey) return;
    if(e.key==='ArrowLeft') move(at-1);
    if(e.key==='ArrowRight') move(at+1);
  });
  move(at);return move;
}
function home(){
 const slides=[['01','林森路 · 总统府门楼'],['05','金陵 · 府院全景'],['10','中路 · 大堂'],['09','煦园 · 不系舟'],['11','子超楼 · 门廊'],['25','二层 · 总统办公室']];
 $('lines').innerHTML=slides.map(([id,n])=>'<button aria-label="'+n+'"></button>').join('');
 const go=cycle(slides.length,i=>{
  let [id,title]=slides[i];
  $('key').src='img/'+id+'.webp';$('key').alt=title;
  $('caption').textContent=title;$('count').textContent=pad(i+1);
  [...$('lines').children].forEach((b,j)=>b.setAttribute('aria-current',j===i));
 });
 [...$('lines').children].forEach((b,j)=>b.onclick=()=>go(j));
 let x,y;const area=document.querySelector('.hero');
 area.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 area.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.4)$(dx<0?'next':'prev').click()
 },{passive:true});
}
function film(){
 const v=$('movie'), cs=[...document.querySelectorAll('.chapter')];
 let last;
 function state(){
  let f=Math.floor(v.currentTime*24+0.001),cur=shots.findLast?.(s=>s.start<=f)||[...shots].reverse().find(s=>s.start<=f);
  if(!cur || cur.id===last)return;
  last=cur.id;$('where').textContent=last+'　'+cur.title;
  $('inspect').href='shots.html?shot='+last;
  cs.forEach((c,i)=>c.setAttribute('aria-current',Number(last)>=Number(c.dataset.shot)&&(!cs[i+1]||Number(cs[i+1].dataset.shot)>Number(last))));
 }
 async function play(){
  try{await v.play()}catch{ $('start').hidden=false }
 }
 $('start').onclick=play;
 v.onplay=()=>{$('start').hidden=true};v.onended=()=>{$('start').hidden=false};
 v.ontimeupdate=state;v.onseeked=state;
 cs.forEach(c=>{c.onclick=()=>{v.currentTime=shots[Number(c.dataset.shot)-1].start/24+.004; play();if(matchMedia('(max-width:850px)').matches)v.scrollIntoView({block:'center'})}});
 if(requested) v.currentTime=shots[requested].start/24+.004;
 state();if(params.has('play'))play()
}
function atlas(){
 const locations=[
  [34.5,76.4,'门楼','南门 · 林森路','三座拱门朝向林森路。门额的“總統府”从右向左读。片中战士们推开中间的镂花铁门，沿中轴向北走。','01',113,21],
  [44.0,60.2,'大堂','中路 · 七开间','从门楼北望，大堂横在院落尽头。“天下為公”匾悬在梁下。影片第二次回到这里时，日光已经换成了檐下的灯影。','10',114,22],
  [28.1,47.7,'煦园','西路 · 不系舟','中轴西侧是一片园林。伸进水里的“不系舟”用石头砌成船形，舱上是木构和花窗。水面把视线带到对岸的长廊。','09',115,9],
  [74.5,51.1,'东院','东路 · 行政院旧址','从中轴向东，院落和房屋以另一组轴线排列。在第五镜的鸟瞰中，可以把东侧屋群与西侧水园放在一起看。','05',116,5],
  [56.4,38.6,'政务局','中路 · 北段','穿过大堂，沿着连续的院落和过道向北，沿途分布着办公建筑。这一段把旧式厅堂与近代办公楼连在一起。','23',117,23],
  [62.1,27.4,'子超楼','中路北端 · 办公楼','一楼的文书局登记来文，二楼有总统办公室。片中先在二楼看到台钟，再回到一楼，从一叠散页中找到嘉奖令。','11',118,25]
 ];
 $('pins').innerHTML=locations.map(([x,y,name],i)=>'<button class="pin p'+i+'" aria-label="'+name+'" style="left:'+x+'%;top:'+y+'%"><b>'+pad(i+1)+'</b><span>'+name+'</span></button>').join('');
 $('placeNav').innerHTML=locations.map(a=>'<button>'+a[2]+'</button>').join('');
 const go=cycle(locations.length,i=>{
  const [x,y,name,sub,copy,img,frame,k]=locations[i];
  $('location').innerHTML='<img src="'+(img==='23'?'stills/':'img/')+img+'.webp" alt="'+name+'"><small>'+sub+'</small><h2>'+name+'</h2><p>'+copy+'</p><div class="visit"><a class="jump" href="film.html?play=1&shot='+k+'">片中查看　'+time(shots[k-1].start)+' ↗</a><span>院区机位　F'+frame+'</span></div>';
  $('counter').textContent=pad(i+1)+'　/　06';
  for(const group of [$('pins'),$('placeNav')])[...group.children].forEach((e,j)=>e.setAttribute('aria-pressed',i===j));
 },Math.max(0,Math.min(5,(parseInt(params.get('place'),10)||1)-1)));
 for(const group of [$('pins'),$('placeNav')])[...group.children].forEach((e,j)=>e.onclick=()=>go(j));
}
function archive(){
 const grid=$('takes');
 grid.innerHTML=shots.map(s=>'<button><img alt="" loading="lazy" src="stills/'+s.id+'.webp"><span><b>'+s.id+'</b>'+s.title+'</span></button>').join('');
 const move=cycle(34,i=>{
  const s=shots[i];$('camera').textContent='镜头档案　/　'+s.id+'　—　34';$('name').textContent=s.title;
  $('playShot').href='film.html?play=1&shot='+s.id;
  $('render').src='stills/'+s.id+'.webp';$('clay').src='models/'+s.id+'.webp';
  const m=[['起始',time(s.start)+':'+pad(s.start%24)],['片长',s.frames+' 帧'],['焦距',[...new Set(s.lens)].join(' → ')+' mm'],['几何面',s.faces.toLocaleString('en-US')],['灯光',s.lights]];
  $('metrics').innerHTML=m.map(a=>'<span>'+a[0]+' <b>'+a[1]+'</b></span>').join('');
  [...grid.children].forEach((e,j)=>e.setAttribute('aria-pressed',i===j));
  if(location.protocol!=='file:') history.replaceState({},'', '?shot='+s.id);
 },requested);
 [...grid.children].forEach((e,j)=>e.onclick=()=>{
  move(j);
  if($('compare').getBoundingClientRect().top<0)document.querySelector('.shotpage').scrollIntoView({block:'start'});
 });
 const drag=()=>{
  const x=$('slider').value;$('compare').style.setProperty('--pct',x+'%');
  $('slider').setAttribute('aria-valuetext','白模占 '+x+'%');
  document.querySelector('.before').hidden=x<14;document.querySelector('.after').hidden=x>86;
 };
 $('slider').oninput=drag;drag();
 function close(){$('stage').classList.remove('wide');document.body.classList.remove('expanded');$('zoom').focus()}
 const exit=document.createElement('button');exit.textContent='×';exit.setAttribute('aria-label','退出放大');exit.className='close';exit.onclick=close;$('stage').append(exit);
 $('zoom').onclick=()=>{$('stage').classList.add('wide');document.body.classList.add('expanded');exit.focus()};
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('stage').classList.contains('wide'))close()});
}
function download(){
 const ls=[['blender-projects.zip','三维与剪辑工程','37 个 Blender 文件'],['audio-and-art.zip','声音与资料','分轨、六景、概念图与制作手记'],...['01-08','09-17','18-26','27-34'].map(s=>['frames-'+s+'.zip','第 '+s.replace('-','–')+' 镜','原始 JPEG 渲染序列']),['SHA256SUMS.txt','文件校验值','SHA-256']];
 $('assets').innerHTML=ls.map(([file,name,sub])=>'<a href="'+repo+'/releases/download/v3.0.0/'+file+'"><div><b>'+name+'</b><small>'+sub+'</small></div><span>'+(file.endsWith('txt')?'TXT':'ZIP')+'　↓</span></a>').join('');
}
const init={index:home,film,atlas,shots:archive,download};
init[document.body.dataset.page]?.();
