// 可逐帧查看的分镜示意；不作为最终角色或场景美术。作者：wwj
(() => {
  const $=id=>document.getElementById(id);
  let timeline,frame=0,playing=false,request;
  const cut=new URLSearchParams(location.search).get('cut')==='b'?'b':'a';
  const track=new Audio('exports/'+cut+'.mp3');
  $('take').textContent='当前播放 '+cut.toUpperCase();
  const clamp=n=>Math.min(1,Math.max(0,n));
  const defs=`<defs><linearGradient id="rainbow"><stop stop-color="#b6cadd"/><stop offset=".4" stop-color="#e8bddc"/><stop offset=".7" stop-color="#ece2aa"/><stop offset="1" stop-color="#9ec9bd"/></linearGradient><radialGradient id="light"><stop stop-color="#fffdf2"/><stop offset="1" stop-color="#fffdf2" stop-opacity="0"/></radialGradient></defs>`;
  const text=(x,y,s,size=18)=>`<text x="${x}" y="${y}" fill="#cfc6ac" font-family="serif" font-size="${size}">${s}</text>`;
  function person(x,y,scale=1,lean=0) {
    return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M-24 0L-34 96L-27 155M24 0L35 96L27 155" fill="none" stroke="#9caeaa" stroke-width="13"/><g transform="rotate(${lean} 0 0)"><path d="M-30-10L-27 72L27 72L30-10Z" fill="#435551" stroke="#a5b3a5"/><path d="M-28 4L-56 55L-43 83M28 4L57 34L34-23" fill="none" stroke="#a5b3a5" stroke-width="9"/><circle cy="-39" r="24" fill="#bbb498"/><path d="M-24-40Q-17-78 24-47L18-36Q0-60-21-26" fill="#263133"/><path d="M-13-34L-4-33M6-33L14-34" stroke="#384444" stroke-width="2"/></g></g>`;
  }
  function geometry(p=1) {
    return `<g transform="translate(455 430) scale(1 .32)" fill="none" stroke="#eee7d2" stroke-width="2" opacity="${.45+.55*p}">${[160,125,85,42].map(r=>`<circle r="${r}"/>`).join('')}<path d="M-160 0L80-138L80 138Z M160 0L-80 138L-80-138Z M-125 0L0-125L125 0L0 125Z" stroke-dasharray="1400" stroke-dashoffset="${(1-p)*1400}"/></g>`;
  }
  function room(p,spheres=false) {
    let bubbles='';
    if(spheres)for(let i=0;i<12;i++){
      const a=clamp(Math.sin((p*1.1-i*.035)*Math.PI)*1.3);
      bubbles+=`<circle cx="${280+i*37+Math.sin(i*2)*28}" cy="${360-i%4*55-p*90}" r="${11+i%5*7}" fill="url(#rainbow)" fill-opacity="${a*.13}" stroke="url(#rainbow)" stroke-opacity="${a*.8}" stroke-width="2"/>`;
    }
    const scale=spheres?1+p*.035:1;
    return `<g transform="translate(${480*(1-scale)} ${270*(1-scale)}) scale(${scale})"><path d="M70 470V115Q480-60 890 115V470Z" fill="#29383b" stroke="#82918b" stroke-width="3"/><path d="M70 470Q480 360 890 470L960 540H0Z" fill="#18272d"/><path d="M775 50L792 70L774 87L801 112" fill="none" stroke="#d5d4bd" stroke-width="3"/><rect x="90" y="307" width="80" height="94" fill="#4c5145" stroke="#899184"/><rect x="811" y="330" width="59" height="80" fill="#4c5145" stroke="#899184"/>${geometry(spheres?1:.7)}${person(430,295,.87)}<g opacity="${.35+p*.5}"><ellipse cx="760" cy="150" rx="115" ry="55" fill="#d2e0d9" opacity=".17"/><path d="M817 92L773 126L705 122L671 154L695 181L751 166L778 188L797 145Z" fill="#111d22" stroke="#96aaa5"/><path d="M688 165Q626 190 651 227Q682 235 689 211" fill="none" stroke="#9ba99b" stroke-width="5"/></g>${bubbles}${Array.from({length:18},(_,i)=>`<circle cx="${340+i*12}" cy="${434-(spheres?p:0)*((i%5)*30+60)}" r="${1+i%3}" fill="#fff7de" opacity=".7"/>`).join('')}</g>`;
  }
  function building(p=0,rescue=false) {
    const drop=rescue?1:clamp(p*1.3),slab=drop*75,right=rescue?1:clamp((p-(cut==='a'?15/46:15/64))*2.5),roof=rescue?1:clamp((p-(cut==='a'?31/46:32/64))*3.2);
    const world=`<path d="M70 430H910L960 540H0Z" fill="#1d2c2d"/><path transform="translate(0 ${roof*60}) rotate(${-drop*4} 430 180)" d="M245 180L255 140L293 155L310 130L340 159L366 136L400 170L450 140L477 155L516 137L541 160L578 145L618 183Z" fill="#354241" stroke="#a2a796" stroke-width="2"/><g transform="translate(0 ${slab}) rotate(${-drop*8} 280 250)"><path d="M230 180H425V385H230Z" fill="#45514b" stroke="#b2af93"/>${[265,340].map(x=>[220,300].map(y=>`<rect x="${x}" y="${y}" width="35" height="46" fill="#18252b" stroke="#b5b69d"/>`).join('')).join('')}</g><g transform="translate(0 ${right*53}) rotate(${right*10} 535 270)"><rect x="425" y="180" width="230" height="208" fill="#3b4946" stroke="#b2af93"/>${[467,560].map(x=>[215,299].map(y=>`<rect x="${x}" y="${y}" width="40" height="50" fill="#17232b" stroke="#a8ad97"/>`).join('')).join('')}</g><path d="M200 400L660 400L690 445L183 445Z" fill="#27342f"/><path d="M245 410L327 ${390+drop*18}L400 420L510 ${394+drop*25}L645 427" stroke="#fff4d9" stroke-width="${3+drop*12}" fill="none" opacity="${1-drop*.5}"/>${Array.from({length:8},(_,i)=>`<ellipse cx="${210+i*63}" cy="${430-i%2*20}" rx="${20+drop*53}" ry="${15+drop*53}" fill="#b9bbac" opacity="${drop*.32}"/>`).join('')}`;
    let debris='';
    for(let i=0;i<7;i++)debris+=`<rect x="${300+i*54+drop*(i-2)*25}" y="${300-drop*100+i%3*34+drop*drop*140}" width="${15+i%3*8}" height="12" fill="#8f9383" transform="rotate(${drop*(i%2?55:-38)} ${310+i*54} 350)"/>`;
    return `${world}${debris}${rescue?`${person(740,365,.65,-30*clamp((p*(cut==='a'?51:63)-11)/5))}${person(842,365,.56,22*clamp((p*(cut==='a'?51:63)-11)/5))}<rect x="${420+clamp(p*(cut==='a'?51:63)/26)*570}" y="${265+clamp(p*(cut==='a'?51:63)/26)*150}" width="${30+p*48}" height="${20+p*20}" fill="#b3ab8b" transform="rotate(${p*130} ${450+clamp(p*(cut==='a'?51:63)/26)*570} ${280+clamp(p*(cut==='a'?51:63)/26)*150})"/>`:''}`;
  }
  function art(shot,p) {
    let body='';
    if(shot.scene==='chalk')p=clamp(p*shot.endFrame/(cut==='a'?25:11));
    if(shot.scene==='chalk')body=`<path d="M0 400L960 140V540H0Z" fill="#28383c"/>${geometry(.5+p*.5)}<path d="M170 100L353 288Q383 304 425 314L493 327L528 313L506 292L453 274L423 242L355 188L270 75Z" fill="#636b5b" stroke="#d4c7a6" stroke-width="3"/><path d="M493 311L${540+p*58} ${350+p*18}" stroke="#faf3dd" stroke-width="9"/><path d="M538 353Q570 387 620 369" fill="none" stroke="#fff6d8" stroke-width="3" stroke-dasharray="160" stroke-dashoffset="${160*(1-p)}"/>${text(70,80,'最后一段粉笔线 · 手部插镜待绘制',20)}`;
    if(shot.scene==='room')body=room(p);
    if(shot.scene==='spheres')body=room(p,true)+`<rect width="960" height="540" fill="url(#light)" opacity="${clamp((p-.75)*2)}"/>`;
    if(shot.scene==='flash')body=building(0)+`<rect width="960" height="540" fill="#fff8e4" opacity="${clamp(1.15-p*1.7)}"/>`;
    if(shot.scene==='collapse')body=building(p);
    if(shot.scene==='rescue')body=building(p,true);
    return `<svg viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${shot.title}的构图示意">${defs}<rect width="960" height="540" fill="#152125"/>${body}${text(28,38,shot.id+' / '+shot.title,19)}</svg>`;
  }
  function render() {
    const shot=timeline.shots.find(s=>frame>=s.startFrame&&frame<s.endFrame)||timeline.shots.at(-1);
    const p=(frame-shot.startFrame)/(shot.endFrame-shot.startFrame);
    $('screen').innerHTML=art(shot,p);$('label').textContent=shot.id+' · '+shot.camera;
    $('clock').textContent=(frame/24).toFixed(2)+' / 10.00';$('frame').textContent=String(frame).padStart(3,'0')+' / 240';
    $('beat').textContent=shot.beat;$('scrub').value=frame;
    document.querySelectorAll('.shot').forEach(button=>button.classList.toggle('active',button.dataset.id===shot.id));
  }
  function pause(){track.pause();playing=false;cancelAnimationFrame(request);$('play').textContent='播放预览';}
  function tick(){
    const next=Math.min(239,Math.floor(track.currentTime*24));
    if(next!==frame){frame=next;render()}
    if(playing)request=requestAnimationFrame(tick);
  }
  track.onended=()=>{pause();frame=239;render()};
  function toggle(){
    if(playing){pause();return}
    if(frame===239)frame=0;
    track.currentTime=frame/24;
    playing=true;$('play').textContent='暂停';
    track.play().catch(e=>{if(e.name!=='AbortError'){pause();$('beat').textContent=e.message}});
    request=requestAnimationFrame(tick);
  }
  async function init(){
    const [timeResponse,assetResponse]=await Promise.all([fetch('timeline.json'),fetch('asset-manifest.json')]);
    if(!timeResponse.ok||!assetResponse.ok)throw Error('分镜文件载入失败');
    timeline=await timeResponse.json();const assets=await assetResponse.json();
    const edit=(await (await fetch('music-cues.json')).json())[cut];
    timeline.shots.forEach((s,i)=>{s.startFrame=edit.boundaries[i];s.endFrame=edit.boundaries[i+1]});
    timeline.shots.forEach(shot=>{const b=document.createElement('button');b.type='button';b.className='shot';b.dataset.id=shot.id;
      b.innerHTML=`<span class="thumb">${art(shot,.6)}</span><span class="shot-info">${shot.id} ${shot.title}<small>${(shot.startFrame/24).toFixed(2)}—${(shot.endFrame/24).toFixed(2)}s</small></span>`;
      b.onclick=()=>{pause();frame=shot.startFrame;render()};$('shots').append(b);});
    assets.existing.forEach(asset=>{const a=document.createElement('a');a.className='ref';a.href=new URL('../../'+asset.path,location.href).href;a.target='_blank';a.rel='noopener';
      const im=new Image();im.loading='lazy';im.src=a.href;im.alt=asset.label;a.append(im,document.createTextNode(asset.label));const note=document.createElement('em');note.textContent=asset.constraint;a.append(note);$('references').append(a);});
    $('play').onclick=toggle;$('scrub').oninput=event=>{pause();frame=Number(event.target.value);render()};
    document.addEventListener('keydown',event=>{if(event.code==='Space'&&!['INPUT','BUTTON','A'].includes(event.target.tagName)){event.preventDefault();toggle()}});
    render();window.storyboardPreview={timeline,get frame(){return frame},get playing(){return playing}};
  }
  init().catch(error=>{$('label').textContent=error.message;$('beat').textContent='请通过项目本地服务器打开此页面。';});
})();
