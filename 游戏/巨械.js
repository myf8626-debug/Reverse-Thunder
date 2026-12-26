'use strict';
// 雷击从追踪切换为定点后产生的导电桩才会接收本次放电。
function warn(x,kind,duration=2.85){
warning={x:p.x,target:x,t:T,kind,duration,lock:false};
prepareAim(warning);
if(kind==='bridge'&&!S.guard){
 S.guard=true;drones.push({x:PAD+488,y:312,t:0,hp:4,i:0,side:1,bridge:true,hit:0})
}
sound('scan')
}
function discharge(){
let w=warning,stake=piles.find(z=>z.locked&&z.t>=w.t+w.duration-.01&&abs(z.x-w.x)<111);
let pass=stake&&abs(stake.x-w.target)<=122;
flash={x:stake?stake.x:w.x,y:stake?F-60:F,t:T,pass,target:w.target,kind:w.kind};
shake=13;sound('thunder');burst(flash.x,flash.y,44,cyan,701);
if(abs(p.x-w.x)<103&&!p.dash)hurt(w.x,true);
if(pass){
if(w.kind==='bridge'){
S.power=true;S.energized=T;sound('winch');say('绞盘转了，沿吊桥上堤！',3.5,'堤防哨')
}else{
state('breach');S.kneel=false;S.damage=0;S.opened++;S.armor=false;
say(S.lines?'右侧盖开了，切掉最后一路！':'护板弹开了，跳起来打核心！',3.1,'堤防哨')
}
}else{
S.tries++;S.retry=T+1.55;
if(w.kind!=='bridge')state('recover');
tell(stake?'空地只能避雷，贴近琥珀灯再落桩':w.early?'冲早了，等锁扣响了再按 K':'锁定后按 K，起点会留下导电桩',3.25)
}
warning=null
}
function state(name){S.boss=name;S.age=0}
function finish(){
S.exit=dt;S.tipEnd=0;say('备用电源接通，航道开放。',3.2,'堤防哨');sound('power')
}
function mission(){
let x=p.x;
cold=approach(cold,x>PAD-1230&&x<EDGE+LEN+540?.98:S.boss&&S.lines<2&&S.boss!=='breach'?.41:0,dt*.5);
if(!S.intro&&x>1150){S.intro=1;say('防御系统误锁白鹭号！去恢复航道。',3.6,'堤防哨')}
if(!S.pre&&x>PAD-1100){S.pre=1;say('桥断了。配电座还接着绞盘。',3.8,'堤防哨')}
if(!S.power&&x>PAD-503&&!warning&&T>(S.retry||0))warn(PAD,'bridge',3.52);
if(S.power&&S.bridge<1){S.bridge=smooth((T-S.energized-.76)/2.45);if(S.bridge==1){shake=6;sound('land');p.hp=min(3,p.hp+1)}}
if(!S.boss&&x>CENTER-701){state('arrive');S.look=0;S.aggro=0;S.round=0;say('H-09 还在瞄着我们！',3.3);sound('arrival')}
if(S.boss){
 S.age+=dt;
 let b=S.boss,t=S.age;
 if(b==='arrive'&&t>=2.58){shockFloor(RIGHT,1.12);ventSteam(CENTER+202,217,1);shake=10;sound('stomp');state('lure')}
 if(b==='lure'&&S.aggro>=5){state('turn');say('瞄准器转过来了，开船！',3.5,'七号');sound('scan')}
 if(b==='turn'){S.look=smooth(t/1.94);if(t>2.32)state('step')}
 if(b==='step'||b==='sweep'){
 let start=b==='sweep'?3.53:0;
 if(b==='sweep'){
 if(t<dt*1.5){S.swings=(S.swings||0)+1;S.reverse=S.swings%2===0;S.didSweep=false;sound('charge');tell(S.reverse?'左侧回扫  /  空格越过光束':'右侧低扫  /  空格跃过光束',2)}
 if(t>=1.6&&!S.didSweep){S.didSweep=true;sound('beam')}
 if(t>=1.6&&t<3.46&&abs(x-sweepX())<78&&p.y>F-108)hurt(x)
 }
 let s=t-start;
 if(s>=0&&s<dt*1.5){if(S.lines===0&&!S.guards)tell('I  ·  鲸盾可挡一次踩踏',2.2);S.stompX=abs(x-LEFT)<abs(x-RIGHT)?LEFT:RIGHT;S.crush=false;sound('servo');ventSteam(S.stompX,448,S.stompX===LEFT?-1:1)}
 if(s>=1.93&&!S.crush){S.crush=true;let u=S.stompX;shockFloor(u,1.24);shake=12;burst(u,F-5,38,gold,476);sound('stomp');if(abs(x-u)<151&&p.y>F-145)hurt(u)}
 if(s>=3.38){state('hunt');warn(S.lines?RIGHT:LEFT,'leg',3.36)}
 }
 if(b==='recover'&&t>1.55){S.round++;state(S.lines?'sweep':'step')}
 if(b==='breach'){
 if(t>.22&&!S.armor){S.armor=true;wreck(S.lines?RIGHT:LEFT);boom(S.lines?RIGHT:LEFT,577,1.31);sound('break')}
 if(t>6.65){state('recover');tell('侧盖重新闭合，再引一次雷');sound('servo')}
 }
 if(b==='sever'&&t>2.84){
 if(S.lines===2){state('off');say('主炮断电。七号，去点亮航灯！',4.6,'堤防哨')}
 else{p.hp=min(3,p.hp+1);state('sweep');say('还剩右线，小心低扫！',3.5,'堤防哨')}
 }
}
if(warning){
let w=warning,a=T-w.t;counter(w,a);
if(a<w.duration){w.x=x;if(p.dash)w.early=true}
else if(!w.lock){w.lock=true;sound('lock')}
if(a>=w.duration+.92)discharge()
}
if(S.exit){
let t=S.exit;S.exit+=dt;
if(Math.floor(t*3)!==Math.floor(S.exit*3)&&t<2.3)sound('ping');
if(t<2.14&&S.exit>=2.14)sound('horn');
if(t<3.52&&S.exit>=3.52)say('看见灯了。七号，回家吧。',5);
if(t>=6.55){mode='win';S.out=T}
}
}
function sweepX(){return CENTER+(S.reverse?-1:1)*(751-(S.age-1.6)*822)}
function stepLift(x){
if(S.stompX!==x||!['step','sweep'].includes(S.boss))return 0;
let t=S.age-(S.boss==='sweep'?3.53:0);
return smooth(t/1.17)*(1-smooth((t-1.65)/.28))*189
}
function pose(){
let a=S.age,b=S.boss;
let entry=b==='arrive'?1-smooth(a/2.58):0;
let bend=b==='breach'?smooth((a-.22)/.91):b==='sever'?(S.lines===2?1:1-smooth(a/2.71)):b==='off'?1:0;
let side=b==='sever'?(S.lines===2?1:-1):S.lines?1:-1;
let [shift,sink,roll]=balance(b,a,bend,side);let tilt=bend*side*.257-entry*.12+roll;
let x=shift+CENTER+entry*511+side*bend*55,y=273-entry*461+bend*139+sin(T*2.21)*6+sink;
return {x,y,tilt,side,bend,entry,cx:x+side*72*cos(tilt)-5*sin(tilt),cy:y+side*72*sin(tilt)+5*cos(tilt)}
}
function bossTarget(m){
if(!S.boss||S.lines===2||S.boss==='arrive')return null;
let b=pose();
if(S.boss==='breach'&&S.age>.81)return {x:b.cx,y:b.cy,boss:1,hp:1};
return {x:b.x-201,y:b.y,boss:1,hp:1}
}
function bossHit(b){
let z=pose(),ok=S.boss==='breach'&&S.age>.81;
if(S.lines===2||S.boss==='arrive')return;
if(ok&&hypot(z.cx-b.x,z.cy-b.y)<68){
 b.life=0;
 if(!b.air&&!b.missile){burst(b.x,b.y,4,cyan,250);if(S.age>1.3)tell('侧盖挡住了弹道  ·  跳射或按 L',1.16);return}
 S.damage+=(b.blade||b.missile)?3:1;S.spark=T;strikeMetal(b.x,b.y,'core',Math.sign(b.vx));sound('impact');shake=4;
 puff(b.x,b.y,0,0,.16,60,'#ff9031','blast',0);
 if(S.damage>=8){
 S.lines++;state('sever');S.tipEnd=0;boom(z.cx,z.cy,1.39);sound('break');say(S.lines===1?'左线断开！':'两路电流归零！',2.6,'七号')
 }
}else if(!ok&&abs(b.x-z.x+36)<246&&abs(b.y-z.y)<87){
 b.life=0;strikeMetal(b.x,b.y,'shield',Math.sign(b.vx));repel(b);S.jolt=T;sound('clank');
 if(S.boss==='lure')S.aggro+=b.missile?2:1
}
}
function goalText(){
if(S.exit)return '护送白鹭号出港';
if(S.boss==="sever"&&S.lines===2)return "主炮断电";
if(S.lines===2)return abs(p.x-EXIT)<123?'基座就位   /   K 落桩':'赶往黄色基座    ›';
if(S.boss){
switch(S.boss){
case 'arrive':case 'lure':return '按住 J  机炮引开主炮';
case 'turn':return '远离红色踏击区';
case 'breach':return '跳射核心   /   空格 + J 或 L';
case 'sever':return '供电线已切断';
case 'sweep':if(S.age<3.5)return '跳过低扫    ›    换到右腿';
}
if(!warning)return '避开踩踏    /    靠近'+(S.lines?'右':'左')+'腿'
}
if(warning){
if(warning.kind==='leg'&&!warning.taken)return '按住 J 打断蓄炮  /  移出炮线';
if(warning.kind==='bridge'&&drones.some(d=>d.bridge&&d.hp>0))return 'J  拦截侦察机    ›    靠近配电座';
let dx=warning.target-p.x;
return warning.lock?'已锁定   /   K 冲出红圈':abs(dx)<122?'稳住位置   /   听锁扣声':(warning.kind==='bridge'?'靠近配电座':'贴近发光的'+(S.lines?'右腿':'左腿'))+(dx>0?'   ›':'   ‹')
}
if(S.power)return S.bridge<1?'绞盘已通电   /   放桥中':'沿吊桥登上海堤    ›';
if(p.x>PAD-1330)return '前往配电座    ›';
return p.x<970?'冲出机库    ›':p.x>1970?'拦截俯冲机    ›':'空格跃过断轨    ›'
}


// 架桥机构 · 缆绳末端与转轴使用桥梁的同一变换
const span=cache(820,92,()=>{
box(0,0,820,18,V(0,18,'#d6e2dc','#516d7e','#101d2a'));box(0,17,820,9,'#20334a');stripes(0,17,820,9,gold);
truss(1,54,819,54,47,77,'#0a1929',9);truss(1,52,819,52,43,77,'#445568',4);
for(let i=0;i<820;i+=51){box(i,1,2,15,ink);bolt(i+12,8,3)}
},1.2);
function station(x,active,name){
begin(x,F);
let f=active?cyan:gold;
for(let i of [-1,1]){
begin(0,0,0,i,1);panel([72,-6,92,-92,114,-112,129,-97,126,-2],steel,3);
box(103,-88,15,70,ink);box(108,-84,6,58,f);stripes(91,-20,37,15,gold,12);
halo(110,-85,40,active?'#23ddff':'#ff8316',.7);end()}
box(-132,-7,264,17,ink);stripes(-127,-5,254,13,f,24);
box(-126,13,252,3,f);
if(mode==='win'||(active&&x===PAD)) {end();return}
begin(0,-230+sin(T*4)*6);box(-65,-19,130,39,'#081622ec');label(name,0,1,19,f,700,'center');poly([-14,26,14,26,0,39],f);end();end()
}
function bridge(){
let u=EDGE-88,v=F-232,q=S.bridge,a=bridgeAngle();
let x=EDGE+cos(a)*702,y=F-8+sin(a)*702;
begin();for(let k=0;k<2;k++)rope(u+k*27,v-15,x+k*7,y,26,ink,4);
truss(u,F,u,v,58,44,'#15283a',9);truss(u,F,u,v,49,44,'#506577',4);
rope(PAD+96,F-55,u,v,125,ink,14);rope(PAD+96,F-55,u,v,125,'#446075',7);
if(S.power){rope(PAD+96,F-55,u,v,125,cyan,3);
for(let i=0;i<4;i++){let t=mod((T-S.energized)*1.45+i*.25,1);let X=mix(PAD+96,u,t),Y=mix(F-55,v,t)+250*t*(1-t);halo(X,Y,24,'#19cfff');dot(X,Y,4,paper)}}
gear(u,v,62,q*9,16);gear(u,v,37,-q*11,10,S.power?cyan:gold);
begin(EDGE,F-9,a);img(span,0,0,820,92);gear(703,0,19,q);end();
gear(EDGE,F,41,a,16);gear(EDGE,F,22,-a,8,gold);
station(PAD,S.power,S.power?'供电正常':'配电座');end()
}
function arcFlash(x,y,u,v,offset,w=4){
let a=[x,y],r=rng(floor(T*24)*113+offset),n=Math.ceil(hypot(u-x,v-y)/27);
for(let i=1;i<n;i++){let k=i/n,m=sin(PI*k);a.push(mix(x,u,k)+(r()-.5)*m*w*12,mix(y,v,k)+(r()-.5)*m*24)}
a.push(u,v);
line(a,'#1c62ff3b',w*6);line(a,'#12d8ffa2',w*2.35);line(a,paper,w);
return a
}
function strike(f){
let t=T-f.t;if(t>.86)return;
begin();fade((1-t/.86)*(.78+.22*cos(t*62)));let x=f.x,y=f.y;
let a=arcFlash(x+65,-28,x,y,32,8);
for(let i=6;i<a.length-4;i+=8)arcFlash(a[i],a[i+1],a[i]+sin(i*3.5)*176,a[i+1]+112,i,2.6);
arcFlash(x-93,-7,x,y,8,2.5);halo(x,y,210,'#1e99ff');halo(x,y,74,'#93eeff');oval(x,F,190*(1+t),12,null,cyan,3);
if(f.pass){let z=f.target;
if(f.kind==='bridge'){arcFlash(f.x,y,z+109,F-54,54);let A=[z+96,F-55];for(let i=1;i<=20;i++){let k=i/20;A.push(mix(z+96,EDGE-88,k),mix(F-55,F-232,k)+250*k*(1-k)+sin(23*i+T*80)*6)}line(A,cyan,6);line(A,paper,2)}
else{arcFlash(x,y,z,F-132,7);arcFlash(z,F-132,z+(z===LEFT?-1:1)*120,F-346,87,6);arcFlash(z,F-342,CENTER,pose().y,67)}}
end()
}
function signals(){
if(flash)strike(flash);
if(warning){
let w=warning,q=sat((T-w.t)/w.duration),d=w.lock?105:213-q*95,col=w.lock?'#ff5236':'#ffbd32',x=w.x;
begin(x,F);
oval(0,0,d,21,w.lock?'#ff302454':'#ffb72929',col,4);oval(0,0,d*.78,14,null,col,2);
br(0,-40,d,51,30,col,5);
box(-d,-351,d*2,350,V(-351,351,'#ea412000',w.lock?'#ff2b255c':'#ff6e1826'));
for(let i of [-1,1]){line([i*d,-234,i*d,-73],col,2);line([i*d,-106,i*d*.79,-86],col,3)}
let txt=w.lock?'锁定   K':'追踪中';
box(-61,-296,122,36,ink);box(-61,-260,122*(w.lock?sat(1-(T-w.t-w.duration)/.92):q),4,col);label(txt,0,-277,20,col,900,'center');end()
}
if(S.boss==='breach'&&S.age>.83){
let z=pose();br(z.cx,z.cy,77,77,18,gold,3);
for(let i=0;i<8;i++)box(z.cx-56+i*14,z.cy+86,12,5,S.damage<=i?gold:ink)}
}
function hangar(){
box(-10,0,167,753,V(0,751,'#08121e','#142435','#05121d'));
truss(137,0,137,F,59,114,'#304456',10);line([171,0,171,735],ink,12);
for(let i=0;i<7;i++){box(160,i*102+22,9,67,gold);halo(166,i*102+50,67,'#ff7312',.45)}
for(let j=0;j<4;j++)rope(12,j*11,419+j*92,3,281-j*43,ink,6);
poly([0,0,782,0,658,82,302,82,154,270,0,318],ink);
truss(254,103,658,103,43,57,'#152637',7);box(222,126,435,10,ink);
for(let i=0;i<3;i++){box(269+i*144,133,68,6,'#ccffff');halo(301+i*144,137,82,'#75edff',.48,32)}
stripes(30,425,79,16,gold,22);label('07',14,361,87,'#a7c4cb',700,'left','Impact')
}
function hardware(){
if(cam<786)hangar();
if(cam>PAD-1780&&cam<EDGE+LEN+140)bridge();
if(S.boss&&cam<CENTER+1140)walker();
if(cam>EXIT-2280){
station(EXIT,!!S.exit,S.exit?'航道开放':'备用电源');
for(let i=0;i<7;i++){
let x=EXIT-441+i*242,y=F-143-18*(i%2),on=S.exit>(i+1)*.333;
box(x-6,y,12,F-y,ink);box(x-14,y-23,28,26,ink);box(x-10,y-20,20,16,on?cyan:'#a75831');
if(on){halo(x,y-16,64,'#32ffff');poly([x-10,y-20,x-59,113,x+66,113,x+9,y-20],V(113,503,'#5feeff00','#79ffff45'))}
}
}
}


// H-09 载荷机构。前后腿共享足、膝、髋锚点，远排省略外甲与灯带。
const blackSteel=['#87a7b7','#304459','#182639','#101b2b'];
function armor(a,p=blackSteel){panel(a,p,4);for(let i=0;i<a.length;i+=4){let x=a[i],y=a[i+1],j=(i+2)%a.length;bolt(mix(x,a[j],.18),mix(y,a[j+1],.18)+4,3)}}
function vent(x,y,w,h,n,col='#e85f28'){
box(x-4,y-4,w+8,h+8,'#536576');box(x-2,y-2,w+4,h+4,ink);
for(let i=0;i<n;i++){let u=x+(w/n)*i;poly([u,y,u+w/n*.72,y,u+w/n*.17,y+h,u-w/n*.56,y+h],'#233247');line([u+w/n*.72,y+4,u+w/n*.17,y+h-3],col,2.5)}
}
function scuff(x,y,w,h,n=180){
let r=rng(381);for(let i=0;i<n;i++){let X=x+r()*w,Y=y+r()*h;line([X,Y,X-1-r()*11,Y+r()*8],i%3?'#05101a47':'#fffddc55',.5+r()*1.5)}
}
function housing(){
begin(351,212);
for(let x of [91,155,216]){
begin(x,-62,-.18);box(-22,-98,47,133,ink);box(-18,-95,39,124,H(-19,39,'#617284','#26394d','#101928'));box(-15,-91,31,8,'#f0481f');for(let i=0;i<5;i++)box(-16,-67+i*11,35,6,ink);end()}
line([-84,-117,-120,-205],ink,4);line([-61,-111,-73,-171],ink,4);dot(-121,-205,4,alarm);halo(-121,-205,21,'#ff230d');
armor([-195,-68,-123,-129,65,-128,138,-79,224,-63,294,24,225,108,69,134,-133,115,-249,63],steel);
poly([-221,-35,-70,-107,62,-98,134,-43,260,-20,225,100,52,133,-162,102],ink);
for(let i=0;i<5;i++){rope(79+i*11,16,244,15+i*12,177-i*13,ink,13);rope(79+i*11,15,244,14+i*12,177-i*13,i===2?'#994538':'#425368',5)}
for(let i=0;i<4;i++)ram(-120+i*56,82,-94+i*56,135,22);
armor([-140,-93,-98,-139,56,-139,109,-89,64,-62,-80,-64]);vent(-58,-123,108,39,10);
armor([91,-112,205,-106,308,-41,284,52,212,77,128,48,78,-29]);
poly([106,-98,194,-93,272,-46,163,-57],'#516477');
poly([169,-48,302,-30,278,44,223,64,193,37],'#1b293c');
scuff(142,-78,131,85,132);vent(213,-20,60,43,6);stripes(137,-85,61,15,'#ff9d32',18);
armor([-250,-85,-120,-106,-82,-62,-115,28,-196,82,-259,57,-301,6,-273,-35]);
poly([-298,4,-277,-28,-153,-41,-168,10,-243,44],ink);poly([-259,47,-201,31,-168,21,-189,56,-236,70],'#b3452e');
gear(-220,-4,49,.5,14,'#49586b');dot(-220,-4,34,ink,'#972e28',4);
armor([-295,-30,-253,-81,-140,-109,-117,-69,-157,-46,-235,-49],steel);
scuff(-250,-73,114,40,94);stripes(-249,-76,92,14,'#ea632b',19);
for(let i=0;i<4;i++)bolt(-170+i*19,73-i*8,5);
for(let i of [-1,1]){gear(72*i,5,74,0,14);dot(72*i,5,57,'#080e17','#923c24',5)}
end()
}
const hull=cache(750,390,()=>{housing();weather(750,390,1450)},1.25);
const covers=[-1,1].map(sign=>cache(205,195,()=>{
begin(91,98);
armor([-86,-54,-41,-86,54,-79,98,-42,94,37,55,79,-47,77,-86,44],steel);
poly([-80,-49,-41,-78,49,-72,91,-41,52,-34,-29,-42],'#607687');
poly([-80,-30,68,-28,88,-42,79,28,42,68,-40,68,-74,39],'#26394c');
vent(-41,28,92,23,10,'#142032');stripes(-33,-68,70,12,'#d98332',16);
scuff(-65,-40,139,93,93);label(sign<0?'H-09':'II',0,-4,44,'#93a8b1',800,'center','Impact');
for(let i of [-1,1]){bolt(i*63,13,6);bolt(i*63,-20,6)}end();weather(205,195,159)
},1.25));
const cannon=cache(555,139,()=>{
begin(80,68);box(0,-22,445,44,ink);box(210,-16,221,28,V(-18,30,'#7591a2','#27364b','#0f1b2c'));
ram(84,29,353,32,18);armor([20,-44,167,-40,219,-27,203,22,170,28,25,31],steel);
box(70,-23,111,33,ink);stripes(81,-21,89,26,'#b95732',23);
for(let i=0;i<3;i++){box(249+i*38,-24,22,49,ink);box(249+i*38,-19,19,36,'#304359');box(249+i*38,-18,5,36,'#607389')}
armor([338,-28,376,-39,449,-38,461,-16,453,22,424,39,348,28]);
box(377,-30,39,60,ink);box(384,-26,8,51,'#ef6337');box(447,-19,11,38,'#ed4b2b');gear(0,0,61,.3,12);end();weather(555,139,225)
},1.22);
const piston=cache(174,356,()=>{
begin(84,4);
ram(-34,12,-53,307,24);ram(37,18,55,318,18);ram(0,22,12,325,72);
armor([-48,16,-9,1,38,7,60,49,52,152,20,189,-41,174,-64,121]);
poly([-48,33,-21,21,0,63,-6,163,-37,155,-53,119],'#526477');vent(-14,52,48,74,5,'#a34727');
stripes(-37,144,63,17,'#c17835',15);
armor([-41,239,32,211,58,224,69,306,29,335,-49,326,-57,292],steel);
scuff(-35,37,70,112,90);box(-37,260,79,39,ink);stripes(-34,266,73,26,'#d5792c',26);end();weather(174,356,388)
},1.28);
// 上臂装甲及承压足的划痕绘制一次，实际缩放与旋转跟随两端铰点。
const armPanels=[false,true].map(far=>cache(416,225,()=>{
begin(46,90);
if(far){box(0,-23,321,46,'#132537');box(30,-39,187,67,'#223a4e');box(21,-29,230,7,'#43566a');box(209,-31,76,57,'#142537')}
else{
ram(0,-29,303,-22,42);ram(7,23,302,37,32);rope(10,46,300,25,101,ink,14);rope(10,46,300,25,101,'#7d4234',5);
armor([-15,-45,83,-65,189,-43,208,10,172,48,19,52,-29,25],steel);
vent(51,-34,97,47,8,'#913421');stripes(108,26,67,14,'#f8b03c',15)}
end();weather(416,225,113)
},1.36))
function strut(x,y,u,v,w,far){
 let L=hypot(u-x,v-y);
 begin(x,y,atan2(v-y,u-x),L/321,w);
 img(armPanels[+far],-46,-90,416,225);end()
}

const footPanel=cache(211,130,()=>{
begin(103,126);
armor([-70,-81,-34,-115,39,-96,83,-40,72,-11,-64,-11,-89,-40]);
poly([-73,-29,73,-29,98,-6,95,0,-95,0],ink);scuff(-53,-75,102,48,79);box(-57,-73,109,25,ink);end();weather(211,130,84)
},1.4)
function limb(z,dir,i){
let far=i>0,ax=z.x+dir*(i===1?86:172),ay=z.y+57+dir*158*z.tilt;
let x=CENTER+z.entry*511+dir*[376,154,614][i],y=F-z.entry*424-(far?24:0)-(far?0:stepLift(CENTER+dir*376));
if(far){let [sx,dy]=backFoot(z,i,dir);x+=sx;y-=dy}
let kneeX=x+dir*[146,97,18][i]+z.bend*dir*33+(z.x-CENTER-511*z.entry)*.34;
let kneeY=min(y-111,z.y+[125,161,99][i]+z.tilt*dir*213-(far?0:stepLift(CENTER+dir*376)*.56));
if(far){
strut(ax,ay,kneeX,kneeY,.99,true);strut(kneeX,kneeY,x,y-30,1.19,true);dot(kneeX,kneeY,52,'#18283c','#435869',7);dot(kneeX,kneeY,27,'#0c1c2e');poly([x-34,y-116,x+23,y-127,x+58,y-21,x+21,y,x-63,y], '#172738');return}
let active=S.lines<2&&dir===(S.lines?1:-1)&&S.boss!=='sever',broken=(dir<0&&S.lines>0)||S.lines>1||active&&S.boss==='breach'&&S.age>.22;
let color=broken?'#536373':active?gold:'#93503c';
cableRun(z,dir,kneeX,kneeY);strut(ax,ay,kneeX,kneeY,1,false);
let l=hypot(x-kneeX,y-57-kneeY);
begin(kneeX,kneeY,atan2(y-57-kneeY,x-kneeX)-PI/2,dir,l/321);
img(piston,-84,-4,174,356);
if(!broken){box(-49,54,10,72,color);box(-37,161,66,6,color)}
else{box(-25,24,51,126,ink);ram(-12,36,6,140-65*z.bend,26);poly([-33,110,-5,132,23,116,39,151,-26,167],ink);line([-28,118,-4,135,18,119],'#fa4d21',4);halo(0,137,58,'#ff4612',.63+.24*sin(T*7));line([-41,123,-16,105,-22,83,14,61],ink,6)}
end();
gear(kneeX,kneeY,69,-dir*z.bend,16,'#647488');gear(kneeX,kneeY,45,dir*T*.11,10,color);
if(active&&!broken){arc(kneeX,kneeY,56,-2,1.4,gold,7);halo(kneeX,kneeY,97,'#ff7912',.54)}
begin(x,y,0,dir,1);
img(footPanel,-103,-126,211,130);stripes(-72,-21,144,15,color,29);box(-51,-66,98,10,color);
if(active&&!broken){halo(0,-63,111,'#ff7a12',.68,37);br(0,-65,101,59,24,gold,4)}
end()
}
function walker(){
let z=pose(),b=S.boss,a=S.age,off=S.lines===2,t=S.age-(b==='sweep'?3.53:0);
begin();fade(.82);
for(let n of [2,1])for(let d of [-1,1])limb(z,d,n);
box(CENTER-760,296,1520,441,V(296,441,'#90d1ee00','#7aaecc40','#345b738c'));end();
for(let d of [-1,1])limb(z,d,0);
let sx=shipX()+cam+262,sy=530,u=mix(sx,p.x,S.look),v=mix(sy,p.y-102,S.look);
let gX=z.x-93,gY=z.y-83;
let theta=atan2(v-gY,u-gX);
if(b==='arrive'||b==='lure')theta=3.033;
if(b==='turn')theta=mix(3.033,atan2(v-gY,u-gX),S.look);
if(b==='breach'||b==='sever'||b==='off')theta=3.02-z.bend*.69-(off?(b==='off'? .27:.27*smooth(a/2.24)):0);
if(b==='sweep'&&a<3.5)theta=mix(atan2(F-91-gY,CENTER+(S.reverse?-751:751)-gX),theta,smooth((a-1.55)/1.14));
if(b==='sweep'&&a>=1.6&&a<1.78)line([gX,gY,CENTER+(S.reverse?-751:751),F-91],'#ff4739',8);
function barrel(){begin(gX,gY,theta,1,cos(theta)<0?-1:1);img(cannon,-80,-68,555,139);end()}
if(!off)barrel();
begin(z.x,z.y,z.tilt);img(hull,-351,-212,750,390);
for(let d of [-1,1]){
let open=z.side===d?z.bend:0;
begin(d*72,5);gear(0,0,49,T*(off?0:2.8),13,off?'#45545a':'#e9581f');dot(0,0,27,off?ink:'#ffa221');if(!off){halo(0,0,86,'#ff4c0c');dot(0,0,16,'#fffbd0')}
begin(0,-70,.21*d*open,.82,1-1.64*open);if(1-1.64*open<0){
armor([-80,-14,82,-14,71,123,-65,115]);ram(-43,0,-44,112,14);ram(43,0,44,112,14);vent(-24,8,46,69,5)
}else img(covers[d<0?0:1],-91,-28,205,195);end();end()}
if(!off){
dot(-220,-4,25,'#e41d24');dot(-220,-4,15,'#fff1a8');halo(-220,-4,99,'#ff170c');halo(-220,-4,168,'#ff2315',.83,8);
}else{dot(-220,-4,26,ink);dot(-220,-4,13,'#591c26')}
end();
rimJet(z);drawSight(z);if(off){barrel();gear(gX,gY,39,theta,12,'#566571')}
if(['arrive','lure','turn','step'].includes(b)&&z.entry<.72){
let ox=z.x-220,oy=z.y-4;
line([ox,oy,u,v],'#ff152838',9);line([ox,oy,u,v],'#ff3427',2);halo(u,v,38,'#ff1611');br(u,v,56,37,15,'#ff3f2b',3)
}
if((b==='step'||b==='sweep')&&t>0&&t<1.97){
let x=S.stompX;oval(x,F,165,21,'#f524286d',alarm,4);stripes(x-147,F-6,294,15,alarm);
br(x,F-42,173,48,27,alarm,5)
}
if(b==='sweep'&&a<3.49){
let X=sweepX(),dir=S.reverse?-1:1;if(a<1.6){X=CENTER+751*dir;line([CENTER-dir*800,F-66,X,F-66],'#fa4b3273',3);halo(X,F-66,77,'#ff1b07',a/1.6)}
else{line([X,F-92,X+dir*302,F-91],'#ff282568',37);line([X,F-89,X+dir*211,F-89],'#ff321a',12);line([X,F-89,X+dir*136,F-89],paper,5);halo(X,F-89,82,'#ff2613');oval(X,F-77,14,66,'#ffb650');halo(X,F-90,62,'#ffef6f')}}
}

