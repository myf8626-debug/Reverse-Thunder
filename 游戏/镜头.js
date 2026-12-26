'use strict';
function quay(){
for(let i=floor(cam/640);i*640<cam+1610;i++){
let x=i*640;
begin(x,F-9);
for(let [l,r] of [[0,1800],[2005,4570],[4785,EDGE],[EDGE+LEN,EXIT+1700]])if(x+640>l&&x<r){
begin();c.beginPath();c.rect(l-x,0,r-l,190);c.clip();img(road,0,0,640,180);end()}
end()}
for(let x of [1800,4570]){
let u=x===1800?2005:4785;
for(let i of [0,1]){begin(i?u:x,F-13,0,i?1:-1,1);box(0,0,49,167,ink);stripes(2,6,42,103,'#fc8538',30);box(1,-8,32,8,alarm);halo(9,1,48,'#ff420a');end()}
if(x-cam>-290&&x-cam<1700){begin((x+u)/2,F+57);box(-94,-16,188,34,'#081727d9');label('空格   /   跃过断轨',0,2,17,gold,700,'center');end()}
}
}
function effects(back=false){
for(let z of fx){if((z.type==='steam'||z.type==='smoke')!==back)continue;let q=z.life/z.max,r=z.r,x=z.x,y=z.y;
begin(x,y);fade(min(1,q*2));
if(fluid(z,q,r)){end();continue}
if(z.type=='blast'){halo(0,0,r*1.7,'#ff660b',q);dot(0,0,r*(1-q),null,'#ffd37a',q*5);for(let i=0;i<11;i++){let a=2.4*i,d=r*(.34+.39*sin(i*9))*(1.1-q*.64);dot(d*cos(a),d*sin(a),r*q*(.23+.13*sin(i*3.55)),'#ff831c')}begin();c.globalCompositeOperation='lighter';for(let i=0;i<15;i++){c.rotate(2.4);let d=r*(1.4+.49*sin(i*19))*(1-q*.58);poly([0,-12*q,d,0,0,9*q],i%2?'#ff9429':'#ffce58')}halo(0,0,r*q,'#fff5aa');end()}
else if(z.type==='smoke'){fade(.32*q);dot(0,0,r*(1.3-q),z.col)}
else if(z.type==='trail'){fade(q);dot(0,0,r*q,'#ffae37')}
else if(z.type==='shard'){c.rotate(q*24+z.vx);poly([-r,0,-r*.4,-r*.6,r,0,r*.6,r*.62],z.col,ink,2);box(-r,0,r,2,gold)}
else{c.rotate(atan2(z.vy,z.vx));poly([0,-r*.55,2,0,-min(52,hypot(z.vx,z.vy)*.056)*q,r,0,r*.4],z.col)}
end()}
}
function actors(alpha){
effects(true);
for(let z of drones)if(z.t>=0){
begin(z.x+z.hit*84,z.y-z.hit*51,z.hit*1.1+sin(z.t*3)*.18-(z.pitch>1.48&&z.pitch<2.59?.43*z.side:0));
for(let i of [-1,1]){halo(i*47,21,19,'#ff5720');poly([i*43,15,i*51,15,i*47,38+sin(T*80)*7],gold)}
img(uav,-80,-48,160,96);if(z.hit>0)halo(0,0,74,'#ff7712',.85);end();
if(z.pitch>1.2&&z.pitch<2.3)br(z.x,z.y,78,46,13,alarm,2)
}
let x=mix(p.px,p.x,alpha),y=mix(p.py,p.y,alpha);
if(ground(x)){let deckY=x>EDGE&&x<EDGE+LEN?F+(x-EDGE)*Math.tan(bridgeAngle()):F;
begin(x,deckY,x>EDGE&&x<EDGE+LEN?bridgeAngle():0);begin(0,10);fade(.34);for(let j=0;j<4;j++){box(-45+sin(T*6+j)*15,j*2,61+j*8,1.3,gold)}end();oval(0,4,91,10,'#030e19ae');oval(-4,7,51,3,'#090e15');end()}
if(p.shell<1.65)whale(x,y,p.shell);
if(p.cut<.78)mantis(x,y,p.cut);
if(p.wing<1.1)falcon(x,y,p.wing,p.swoop);
for(let s of piles){begin(s.x,F);box(-8,-67,16,67,ink);box(-3,-71,6,69,cyan);gear(0,-61,12,T*6,7,cyan);stripes(-17,-19,34,18,gold,9);halo(0,-59,38,'#12beff');end()}
if(p.g&&(p.bubble||p.cut<.69)){
 let z=p.bubble?'#9568ff':'#14ed87';halo(x,F-1,135,z,.69,18);
 for(let j=0;j<8;j++){let a=mod(T*52+j*83,205);box(x+a-110,F+5+j*2,12+j*4,1.2,z+'77')}
}
if(p.wolf<.68)wolf(x,y,p.dashDir,p.wolf);
begin();if(p.immune>0)fade(.72+.25*cos(T*30));K07(p,x,y,alpha);end();if(p.bubble>0||p.blocked<.47)shield(x,y);
for(let b of shots){
 if(b.ribbon)for(let j=1;j<b.ribbon.length;j++){
  let a=b.ribbon[j-1],v=b.ribbon[j],w=j/b.ribbon.length;
  begin();fade(w*.81);line([a[0],a[1],v[0],v[1]],'#ff861a',w*6);line([a[0],a[1],v[0],v[1]],'#fff5ba',w*2);end()
 }
 begin(b.x,b.y,atan2(b.vy,b.vx));
if(b.missile){poly([-26,-5,2,-5,13,0,2,5,-26,5],ivory[1],ink,2);box(-17,-5,7,10,gold);halo(-29,0,29,'#ff7c15');poly([-24,-5,-24,5,-68,0],paper)}
else{halo(-19,0,60,'#ff8013',.72,9);poly([-91,0,-2,-3,4,0,-2,3],gold);box(-28,-1.4,32,3,paper)}end()}
effects()
}

function hud(){
begin(38,32);poly([0,0,328,0,309,57,0,57],'#061625dc');box(0,0,5,56,gold);
label('K-07',19,23,26,paper,800);for(let i=0;i<3;i++){let x=100+i*68;poly([x,13,x+61,13,x+55,32,x-6,32],p.hp>i?gold:'#405264')}
label('推进',20,45,12,cyan);box(93,41,191,5,'#456070');box(93,41,191*(1-p.k/1.86),5,cyan);
suite();
end();
let goal=goalText();begin(1560,33);c.font='bold 22px Microsoft YaHei';let w=c.measureText(goal).width+58;
poly([-w,0,0,0,0,57,-w+16,57],'#061625e6');box(-5,0,5,57,gold);label(goal,-23,29,22,paper,700,'right');
if(S.boss&&S.boss!=="off")for(let i=0;i<2;i++){let x=-113*(2-i);box(x,63,108,33,'#061625df');label((i?'右':'左')+'线  '+(i<S.lines?'断开':'供电'),x+54,80,16,i<S.lines?cyan:gold,700,'center')}
end();
if(muted){box(38,194,91,26,ink);label('M  静音',49,207,15,paper)}
if(T<S.until){let w=136+S.msg.length*21;begin(800,844);poly([-w/2-10,-22,w/2+9,-22,w/2,22,-w/2,22],'#061420e8');box(-w/2-9,-21,4,39,cyan);label(S.radio,-w/2+20,0,17,cyan);label(S.msg,-w/2+108,0,20);end()}
if(T<S.tipEnd){let w=S.tip.length*19+58;box(800-w/2,130,w,37,'#021223cb');label(S.tip,800,149,18,'#fff1b6',700,'center')}
}

function paint(alpha=1){
c=main;c.setTransform(1.2,0,0,1.2,0,0);c.lineJoin='bevel';box(0,0,1600,900,ink);
let real=cam;cam=mix(prevCam,cam,alpha);
begin(shake*sin(S.n*7)*.59,shake*cos(S.n*11)*.64);
seaView();sprayLight();begin(-cam,0);quay();wetLight();hardware();deckWave();if(mode==="start")box(0,0,980,749,H(0,980,"#03132266","#06142896","#04132800"));actors(alpha);signals();end();rain();end();nearView();
box(0,801,1600,99,V(801,99,'#05132200','#030b16bd'));
if(mode==='play')hud();overlay();cam=real
}
let then=performance.now(),acc=0;
function frame(now){let step=min(.15,(now-then)/1000);then=now;
if(!paused&&mode==='play'){acc+=max(0,step);while(acc>=dt){tick();acc-=dt}paint(acc/dt)}
else if(mode==='start'){T=now*.001;paint()}
requestAnimationFrame(frame)
}
function pauseGame(on){paused=on;keys.clear();press.clear();p.bufferJmp=p.bufferK=0;acc=0;then=performance.now();controlSound();paint()}
function down(k){
if(k==='KeyM'){muted=!muted;controlSound();paint();if(mode!=='start')return}
if(mode!=='play'){if(mode==='start'||k==='KeyR'){if(mode!=='start')silenceOld();unlock();reset();pauseGame(false)}return}
if(k==='Escape'){pauseGame(!paused);return}

if(!paused&&!keys.has(k)){keys.add(k);press.add(k)}
}
addEventListener('keydown',e=>{if(e.code==='Space')e.preventDefault();if(!e.repeat)down(e.code)});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>{if(mode==='play')pauseGame(true);else if(ac&&!offline)ac.suspend()});
addEventListener('focus',()=>{if(ac&&!offline&&!paused)ac.resume()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pauseGame(true)});
cv.onclick=()=>{if(mode==='start')down('Enter');else if(paused)pauseGame(false)};
reset();mode='start';requestAnimationFrame(frame);


// 斜切的港区钢印字标
function logo(){
begin(324,244);c.transform(1,0,-.16,1,0,0);
let f=V(0,175,'#ffffff','#e1eef1','#95c2d7');
function mark(){
poly([2,1,29,1,49,39,21,39],f);
poly([1,58,44,58,44,127,62,144,188,144,177,165,52,165,29,147,1,169,1,138,18,124,18,81,0,81],f);
poly([58,1,84,1,97,29,70,29],f);poly([141,1,168,1,152,29,126,29],f);
box(54,30,117,20,f);
poly([58,60,80,60,80,85,145,85,145,60,168,60,168,105,58,105],f);
poly([104,39,128,39,128,89,106,136,76,136,103,89],f);
begin(208,0);
box(10,2,144,17,f);box(71,16,23,58,f);
poly([0,26,164,26,164,63,141,63,141,43,23,43,23,63,0,63],f);
for(let x of [30,101])for(let y of [50,64])box(x,y,33,8,f);
box(7,80,152,85,f);for(let x of [31,94])for(let y of [98,129])box(x,y,41,16,'#102637');
end()}
mark();
poly([196,-20,226,-20,178,63,212,63,145,189,168,96,141,96],gold);
line([-12,175,139,175],gold,4);line([181,175,366,175],gold,4);end()
}
function controls(y){
let a=[['A D','移动'],['空格','跳跃'],['J','按住连射'],['K','雷狼突进'],['L','隼翼齐射'],['U','螳刃回旋'],['I','鲸盾回响'],['M',muted?'开声音':'静音'],['Esc','暂停']];
begin(800,y);box(-687,-29,1374,58,'#071626e6');let x=-652;
for(let [key,desc] of a){let w=key.length>1?55:34,col=key==='K'?cyan:key==='L'?gold:key==='U'?jade:key==='I'?iris:'#dce9eb';box(x,-15,w,30,col);label(key,x+w*.5,1,17,ink,800,'center');label(desc,x+w+12,1,18,paper);x+=w+desc.length*20+45}
end()
}
function overlay(){
if(mode==='start'){
begin(298,204);stripes(0,-8,58,15,gold,12);label('东港救援队    /    机动检修科',74,0,18,paper);end();
logo();label('R E V E R S E    T H U N D E R',302,449,21,'#f6fdff',700);
label('暴雨封港。最后一艘撤离船被己方主炮锁定。',293,498,19,'#d3e6ea',600);
begin(489,668);poly([0,0,286,0,264,55,-22,55],gold);label('按任意键或点击出击',127,29,22,ink,800,'center');
begin();fade(.6+.4*sin(T*5));stripes(294,0,32,55,gold,15);end();end();
controls(836);return
}
if(!paused&&mode==='play')return;
let won=mode==='win',col=paused?paper:won?cyan:'#ff7155';
box(0,0,1600,900,H(0,1480,'#031321ea','#051326b0','#03122319'));
begin(181,252);box(0,0,9,217,col);
label(paused?'K-07    /    行动挂起':won?'白鹭号    /    已通过防波堤':'K-07    /    信号中断',33,14,23,col);
begin(27,104);c.transform(1,0,-.13,1,0,0);label(paused?'行动暂停':won?'救援成功':'护甲耗尽',0,0,99,paper,900);end();
label(paused?goalText():won?'“看见灯了。七号，回家吧。”':'在红圈闭合后冲刺，躲过正面雷击。',34,202,24,paper);
if(!paused){let t=floor(T);label('作战用时  '+String(floor(t/60)).padStart(2,'0')+' : '+String(t%60).padStart(2,'0')+'       击坠  '+S.kills+'       切断供电  '+S.lines+' / 2',34,259,19,col)}
begin(33,309);poly([0,0,242,0,225,53,0,53],gold);label(paused?'Esc    继续行动':'R    重新出击',112,28,22,ink,800,'center');end();end();if(paused)controls(836)
}

