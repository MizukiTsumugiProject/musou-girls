'use strict';
// Add future photos here, with the people who appear in each image.
const names={mizuki:'美月',tsumugi:'紬',mio:'澪',reina:'レイナ'};
const allPeople=Object.keys(names);
const photos=[
 {src:'ChatGPT 画像 2026年12月11日 08_28_00.png',title:'無双がーるずのカジノへようこそ',people:allPeople},
 {src:'profile-mizuki.webp',title:'美月のプロフィール',people:['mizuki']},
 {src:'profile-tsumugi.webp',title:'紬のプロフィール',people:['tsumugi']},
 {src:'profile-mio.webp',title:'澪のプロフィール',people:['mio']},
 {src:'profile-reina.webp',title:'レイナのプロフィール',people:['reina']},
 {src:'桜舞う夜のミュージアム散策.png',title:'桜舞う夜のミュージアム散策',people:allPeople,special:true},
 {src:'月夜の蝶園へ誘う三人の少女.png',title:'月夜の蝶園へ',people:['mizuki','tsumugi','mio']},
 {src:'HP用3人.png',title:'3人で残した思い出',people:['mizuki','tsumugi','mio']}
];
const titles={all:'総合ギャラリー',...Object.fromEntries(allPeople.map(k=>[k,names[k]+'の部屋'])),special:'特別展示室'};
let visible=[],currentIndex=0,lastLink=null;
const viewer=document.getElementById('viewer');
function render(){
 const requested=new URL(location.href).searchParams.get('room')||'all';
 const room=Object.hasOwn(titles,requested)?requested:'all';
 document.title=titles[room]+'｜無双がーるず';document.getElementById('title').textContent=titles[room];
 document.getElementById('description').textContent=room==='all'?'メンバーの写真と、みんなで残した思い出を集めました。':room==='special'?'特別な一枚を集めた展示室です。':names[room]+'が写っている写真を集めました。';
 document.querySelectorAll('[data-room]').forEach(a=>{if(a.dataset.room===room)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 visible=photos.filter(p=>room==='all'||room==='special'&&p.special||p.people.includes(room));
 const grid=document.getElementById('photos');grid.replaceChildren();
 for(const [index,photo] of visible.entries()){
  const figure=document.createElement('figure');figure.className='photo';
  const a=document.createElement('a');a.href=photo.src;a.setAttribute('aria-label',photo.title+'を拡大表示');
  const img=document.createElement('img');img.src=photo.src;img.alt=photo.title;img.loading='lazy';img.decoding='async';a.append(img);
  a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();lastLink=a;currentIndex=index;showPhoto();viewer.showModal();};
  const caption=document.createElement('figcaption');caption.textContent=photo.title;
  const people=document.createElement('small');people.textContent=photo.people.map(k=>names[k]).join('・');caption.append(people);figure.append(a,caption);grid.append(figure);
 }
 document.getElementById('count').textContent=visible.length+'枚の写真 · 写真を押すと大きく表示します';
}
function showPhoto(){const p=visible[currentIndex];document.getElementById('large-photo').src=p.src;document.getElementById('large-photo').alt=p.title;document.getElementById('photo-title').textContent=p.title;document.getElementById('original').href=p.src;}
function move(step){currentIndex=(currentIndex+step+visible.length)%visible.length;showPhoto();}
document.querySelectorAll('[data-room]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();history.pushState(null,'',a.href);render();});
document.getElementById('close').onclick=()=>viewer.close();viewer.addEventListener('close',()=>lastLink?.focus());
document.getElementById('previous').onclick=()=>move(-1);document.getElementById('next').onclick=()=>move(1);
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}if(e.key==='ArrowRight'){e.preventDefault();move(1);}});
window.addEventListener('popstate',render);render();
