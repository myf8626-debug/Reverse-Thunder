'use strict';
// 着地点保留世界坐标，地面步态与上身瞄准分别解算。
function rig(){
 return {yaw:1,upper:1,roll:0,heave:0,heaveV:0,nod:0,nodV:0,lean:0,lv:0,drop:0,dv:0,recoil:0,rv:0,brake:0,shoulder:0,spool:0,spin:0,air:0,jet:0,
  feet:[-1,1].map(d=>({x:296+d*25,px:296+d*25,h:0,ph:0,tilt:0,u:1,side:d})),dir:1,last:1,was:p?.g??true,speed:0}
}
function suspension(m,x,v,end,force,drag){
 m[v]+=((end-m[x])*force-drag*m[v])*dt;m[x]+=m[v]*dt
}
function spray(x,y,dir,amount,power){
 for(let i=0;i<amount;i++){
 let a=seed(),k=.23+seed()*.77;
 puff(x,y,-dir*(180+a*401)*power,-(135+310*(1-a))*k*power,.18+.31*k,1.3+seed()*3,'#d2faff','drop',1280)
 }
 puff(x,y,-dir*126,-35,.43,65*power,'#81d9ff','wake',0)
}
function plant(f,x){f.x=x;f.u=1;f.tilt=f.h=0}
function stride(){
 const m=p.rig,dx=p.x-p.px,dir=Math.sign(dx)||m.dir,spd=min(1,abs(dx)/dt/337),speed=dx/dt;
 const stop=p.g&&!p.dash&&m.wasDash;
 if(p.g&&abs(m.speed)>173&&abs(speed)<174&&!stop||stop){
 m.brake=1;m.dv+=stop?241:117;
 spray(p.x+dir*37,p.y-3,m.dir,stop?21:9,stop?1.17:.76);
 if(stop)sound('skid')
 }
 if(!p.g&&m.was){m.dv-=105;m.jet=1;for(let i of [-1,1])spray(p.x+i*26,p.py-4,i,9,.72)}
 if(p.g&&!m.was){
 m.dv+=337;m.jet=.26;
 for(let i of [-1,1])spray(p.x+i*28,p.y-2,-i,16,1.09)
 }
 m.brake=max(0,m.brake-3.4*dt);m.jet=max(0,m.jet-dt*1.86);
 m.air=approach(m.air,p.g?0:1,dt*(p.g?15:8));
 suspension(m,'lean','lv',p.dash?dir*1.28:clamp(speed/337,-1,1)-m.brake*m.dir*.45,314,24);
 suspension(m,'drop','dv',p.dash?18:spd*4+m.brake*7,378,22);
 suspension(m,'recoil','rv',0,1470,39);
 m.shoulder=mix(m.shoulder,m.lean*.15+m.recoil*.014,dt*15);
 m.spool=mix(m.spool,m.lean*4-m.drop*.16,dt*9);m.spin+=dt*(p.wolf<.49?21:spd*3.2);
 if(p.g&&abs(speed)>100)m.dir=dir;
 // 抬脚时估算落点，制动与反向时允许摆动脚改落点。支撑脚只在离地后移动。
 const sprinting=p.dash>0,sign=m.dir;
 m.yaw=approach(m.yaw,sign,dt*(sprinting?25:12));
 let intent=+hold('KeyD')-hold('KeyA'),turning=intent&&intent!==sign;
 let shift=turning&&spd<.45?intent:sign;
 const rightFoot=m.feet[0].x>m.feet[1].x?m.feet[0]:m.feet[1];
 for(let f of m.feet){
  f.px=f.x;f.ph=f.h;f.pt=f.tilt;
  if(!p.g){
   if(m.was){
    f.launch=f.x-p.px;f.startH=f.h;f.startToe=f.tilt;
    f.front=f===rightFoot?1:-1;f.reach=0;
    f.jumpDir=sign;f.airTime=0;f.u=1
   }
   f.airTime+=dt;
   const front=f.front*f.jumpDir>0;
   const tuck=smooth(f.airTime/(front?.205:.255)),extend=f.reach=approach(f.reach,smooth((p.vy-190)/616),dt*7);
   const stride=f.front*(27+spd*6),glide=sin(f.airTime*6+f.side*.6);
   let mid=(front?17:-50)*f.jumpDir+glide*5;
   f.x=p.x+mix(mix(f.launch,mid,tuck),stride,extend);
   f.h=mix(mix(f.startH,(front?33:11)+glide*4,tuck),0,extend);
   f.tilt=mix(mix(f.startToe,(front?-.2:.67)*f.jumpDir,tuck),0,extend);
  }else if(sprinting){
   if(!m.wasDash){f.skate=f.x-p.px;f.skateH=f.h;f.skateT=f.tilt;f.leading=f===rightFoot?1:-1}
   let a=smooth(p.wolf/.094);
   f.x=p.x+mix(f.skate,f.leading*51-sign*10,a);
   f.h=f.skateH*(1-a);f.tilt=f.skateT*(1-a);f.u=1
  }else if(stop||!m.was||abs(dx)>36){
   plant(f,p.x+clamp(f.x-p.px,-55,55))
  }else if(f.u<1){
   f.u=min(1,f.u+dt/f.period);
   let t=f.u,left=(1-t)*f.period;
   if(intent!==f.sign && t<.62){
    let support=m.feet[0]===f?m.feet[1]:m.feet[0];
    let landing=p.x+clamp(speed*abs(speed)/5200,-23,23);
    f.rest=support.x<landing?25:-25
   }
   if(t<.86){
    let rush=intent&&spd>.08&&dir===intent&&f.sign===dir;
    let goal=rush?p.x+dir*(32+abs(speed)*left+min(max(0,337-abs(speed))*left*.54,1095*left*left)):p.x+f.rest+clamp(speed*abs(speed)/5200,-23,23);
    f.goal=mix(f.goal,goal,min(1,dt*34));
   }
   let arch=sin(PI*t),arc=arch*arch;
   f.x=mix(f.start,f.goal,smooth(t))-(1-t)*arc*15*f.sign;
   f.h=arc*(1.17-.34*t)*f.lift;
   f.tilt=arch*(.16+.5*cos(PI*t))*f.sign*f.lift/30;
   if(t>=1){plant(f,f.goal);if(spd>.22){sound('step');spray(f.x,p.y-1,dir,3,.44)}}
  }
 }
 let active=m.feet.find(f=>f.u<1);
 if(!active&&p.g&&!sprinting&&!stop){
  let [a,b]=m.feet,back=(a.x-b.x)*shift<0?a:b;
  let walking=spd>.13&&intent&&!turning;
  let err=f=>abs(f.x-p.x-(f===back?-1:1)*shift*25);
  if(walking&&(p.x-back.x)*shift>24||!walking&&spd<.5&&max(err(a),err(b))>9){
   let f=walking?back:err(a)>=err(b)?a:b;
   f.start=f.x;f.u=0;f.period=walking?.184:.128;
   f.rest=(f===back?-1:1)*shift*25;
   if(walking)f.rest=shift*25;
   f.goal=walking?p.x+shift*(32+337*f.period):p.x+f.rest;
   f.sign=walking?shift:Math.sign(f.goal-f.x)||shift;f.lift=walking?21+spd*8:8;
   active=f
  }
 }
 // 支撑腿承重、蹬伸，再由上身悬挂吸收垂直位移。
 let swing=p.g&&!sprinting&&active?active.h/29:0;
 let step=p.g&&!sprinting&&active?sin(TAU*active.u)*active.lift/29:0;
 m.roll=mix(m.roll,active?active.side*step:0,dt*29);
 suspension(m,'heave','heaveV',p.g&&!sprinting?spd*(2.7-6.8*swing+2.2*step):0,2100,52);
 suspension(m,'nod','nodV',-.38*m.heave-.17*m.drop-.05*m.dv,490,30);
 m.speed=speed;m.was=p.g;m.wasDash=sprinting
}
// 每次命中独立派发效果。位置来自碰撞点，不从开枪事件推算。
function strikeMetal(x,y,kind,dir=1){
 let core=kind==='core',shield=kind==='shield';
 let col=core?'#ff5e18':shield?'#59dfff':'#ffc645';
 puff(x,y,0,0,core?.29:.17,core?84:shield?43:31,col,'shock',0);
 for(let i=0;i<(core?21:8);i++){
 let a=(seed()-.5)*(shield?2.1:5.81),v=176+seed()*564;
 puff(x,y,-cos(a)*v*dir,sin(a)*v-111,.12+seed()*.34,1+seed()*2.7,i%3?col:paper,'chip',680)
 }
}
function shockFloor(x,k){
 S.quake=T;S.quakeX=x;S.weight=k;
 for(let j of [-1,1]){
 spray(x+j*57,F-7,-j,22,k);
 puff(x,F-7,j*540,0,.65,114,'#a6e2ff','pressure',0)
 }
 sound('plate',k)
}
function deckWave(){
 if(!S.quake)return;
 let t=T-S.quake;if(t>.74)return;
 for(let d of [-1,1]){
 begin(S.quakeX,F,0,d,1);fade(1-t/.74);
 let x=t*666;
 poly([x-174,0,x,0,x+32,-22,x+36,7,x-168,7],'#a4e9ff69');
 line([x-128,2,x,0,x+32,-22],'#eeffff',2.5);
 end()}
}
function fluid(z,q,r){
 if(z.type==='drop'){
   if(z.y<F+5){c.rotate(atan2(z.vy,z.vx));oval(0,0,r*2.6*q,r*.49,z.col)}
 }else if(z.type==='wake'){
   c.scale(z.vx<0?1:-1,1);fade(q);
   poly([-r,4,-r*1.52,-r*.31,-r*.81,-4,-r,-r*.23,-r*.37,-4,0,7], '#c8f6ff99');
   halo(-r*.51,-3,r,'#5394a6',.7,r*.32)
 }else if(z.type==='pressure'){
   oval(0,5,r,9,null,'#adfaff',2.8*q)
 }else if(z.type==='shock'){
  let a=r*(1-q*q);
  halo(0,0,r,z.col,.96*q);halo(0,0,r*1.4,z.col,q,5+q*8);
  arc(0,0,a,-2.2,.47,z.col,q*4);arc(0,0,a*.86,.7,3.5,'#fffbdf',q*3)
 }else if(z.type==='chip'){
 c.rotate(atan2(z.vy,z.vx));box(-q*26,-r*.5,26*q,r,z.col);box(-6,-r*.36,6,r*.72,paper)
 }else if(z.type==='steam'||z.type==='smoke'){
   fade(q*(z.type==='steam'?.64:.84));let a=r*(1.6-.85*q);
   img(z.type==='steam'?vapor:soot,-a,-a,a*2,a*2)
 }else if(z.type==='armor'){
 c.rotate(q*8+z.vx);img(fragment,-r,-r*.62,r*2,r*1.24)
 }else return false;
 return true
}
function haze(color){
return cache(144,144,()=>{let R=rng(291);
for(let i=0;i<39;i++){let a=R()*TAU,l=R()*47,x=72+cos(a)*l,y=72+sin(a)*l,r=14+R()*17;
dot(x,y,r,grad(c.createRadialGradient(x,y,0,x,y,r),[color+'7a',color+'44',color+'00']))}})
}
const soot=haze('#172236'),vapor=haze('#d5e2df');
const fragment=cache(104,64,()=>{panel([2,14,64,1,102,18,87,26,91,45,51,61,20,53],steel,4);stripes(28,17,49,20,'#ffa82c',14);bolt(12,17,4);weather(104,64,44)},1.5);


// 蓄炮与落雷分属两个时机。玩家可用机炮打断橙色蓄能，也可以离开炮线。
function prepareAim(w){
 w.charge=0;w.aim=p.x;w.taken=false;w.need=S.lines?5:3;
 w.trigger=S.lines?1.94:2.06;
 if(w.kind==='leg'){sound('prime');S.primes=(S.primes||0)+1}
}
function counter(w,t){
 if(w.kind!=='leg'||w.taken)return;
 if(t<w.trigger-.94)w.aim=p.x;
 if(t>=w.trigger){
 w.taken=true;w.fired=T;S.fired=(S.fired||0)+1;sound('beam',.68);
 shockFloor(w.aim,.61);shake=6;
 if(abs(p.x-w.aim)<97&&p.y>F-133)hurt(w.aim)
 }
}
function repel(b){
 let w=warning;if(!w||w.kind!=='leg'||w.taken)return;
 w.charge+=b.missile?2:1;
 if(w.charge>=w.need){
  w.taken=true;w.cut=T;let z=pose();S.suppressed=(S.suppressed||0)+1;
  strikeMetal(z.x-213,z.y,'shield',-1);ventSteam(z.x-190,z.y-36,-1);
  sound('intercept');shake=5;S.jolt=T
 }
}
function drawSight(z){
 let w=warning;if(!w||w.kind!=='leg')return;
 let t=T-w.t,ox=z.x-220*cos(z.tilt),oy=z.y-220*sin(z.tilt)-4;
 if(!w.taken){
  let n=sat(t/w.trigger);
  let c1=t>w.trigger-.94?'#ff7547':'#ffc869';
  line([ox,oy,w.aim,F-27],'#ff9d3166',8);line([ox,oy,w.aim,F-27],c1,2);
  oval(w.aim,F,98,13,'#ff572334',c1,2);
  arc(ox,oy,66,-PI/2,-PI/2+n*TAU,c1,6);
  for(let i=0;i<w.need;i++){let u=ox-16*w.need+i*32;box(u,oy-96,28,12,ink);box(u+2,oy-94,24,8,i<w.charge?cyan:c1)}
  halo(ox,oy,141,'#ff5a00',n)
 }else if(w.fired&&T-w.fired<.25){
  begin();fade(1-(T-w.fired)*4);
  line([ox,oy,w.aim,F-18],'#fd4c23a9',34);
  line([ox,oy,w.aim,F-18],'#ffe49e',9);halo(w.aim,F-60,120,'#ff681f',.93);end()
 }else if(w.cut&&T-w.cut<1){
  begin();fade(min(1,(1-T+w.cut)*2));arc(ox,oy,65,0,TAU,cyan,5);
  box(ox-65,oy-103,130,32,ink);label('蓄炮中断',ox,oy-86,18,cyan,700,'center');end()
 }
}
function ventSteam(x,y,dir=1){
 sound('steam',.76);
 for(let j=0;j<14;j++){
 let s=seed();puff(x+dir*s*62,y-s*22,dir*(66+seed()*105),-99-seed()*95,.52+s*.71,19+s*63,'#d0e2ed','steam',-45)
 }
}
function loadCycle(){
 let s=pose();
 if(!S.boss||S.boss==='off'&&cam>CENTER+1200)return;
 if(S.n%5===0&&S.lines<2){
 let port=mod(S.n/5,3),x=86+port*58;
 puff(s.x+x*cos(s.tilt)+146*sin(s.tilt),s.y-140*cos(s.tilt)+x*sin(s.tilt),55+seed()*49,-84-seed()*79,1.12,20+seed()*24,'#1e2b3b','smoke',-15)
 }
 if(S.lines>0&&S.n%6===0){
 let x=LEFT-87,y=482+sin(T*3)*6;
 puff(x,y,52+seed()*53,-56-seed()*83,1.41,29+seed()*41,ink,'smoke',-20);
 if(S.n%24===0)burst(x,y,3,'#ff7733',166)
 }
 if(S.boss==='breach'&&S.age>.99&&!S.kneel){
 S.kneel=true;shockFloor(S.lines?RIGHT:LEFT,.92);shake=9;sound('strain');ventSteam(s.x+s.side*149,s.y-38,s.side)
 }
 if(S.boss==='sever'&&S.lines===2&&S.age>1.86&&!S.endThunk){
 S.endThunk=true;sound('plate',.81);shake=4;burst(s.x-313,F-9,16,gold,322)
 }
}
function wreck(x){
 for(let i=0;i<7;i++){
 let sign=i%2?1:-1;
 puff(x+sign*24,512+i*15,sign*(125+seed()*277),-221-seed()*326,1.03,16+seed()*26,gold,'armor',1088)
 }
 ventSteam(x,493,x< CENTER?-1:1);sound('strain',.8)
}
// 机身重心转移、液压回弹、弹着点冲击三项叠加。准星和碰撞共用 pose。
function balance(b,a,bend,side){
 let d=S.stompX===LEFT?-1:1;
 let h=stepLift(S.stompX||0)/189;
 let press=S.quake?T-S.quake:10,jolt=S.jolt?T-S.jolt:10;
 let hit=S.spark?T-S.spark:10;
 let r=press<.82?Math.exp(-press*5)*sin(press*19)*(S.weight||1):0;
 let recoil=hit<.29?sin(hit*39)*Math.exp(-hit*13):0;
 let rock=jolt<.77?sin(jolt*19)*Math.exp(-jolt*5):0;
 let shift=sin(T*1.75)*12*(1-bend),stall=b==='breach'?max(0,a-.84):7;
 let fall=sin(stall*17)*Math.exp(-stall*4.2);
 if(b==='off')return [0,0,0];
 return [shift-d*h*41+rock*13-side*recoil*15, -h*26+r*26+fall*48-recoil*10+rock*7,
    -.105*h*d+.00085*shift+rock*.031+fall*.089*side+d*.04*r]
}
function backFoot(z,i,d){
 // 四条后腿错拍抬升，在落脚阶段保持脚钉接地。
 let q=mod(T*.43+(i===2?.46:0)+(d<0?.25:.75),1),raise=sin(PI*min(1,q/.32))**2;
 let load=(1-z.bend)*(S.lines<2?1:0);
 return [load*(i===2?-1:1)*raise*27*d,load*raise*(i===2?52:72)]
}
function cableRun(z,d,kx,ky){
 let a=z.x+d*153,b=z.y+21+z.tilt*d*158;
 for(let i=0;i<3;i++){
 let drop=98+i*18+sin(T*5+i)*6-z.bend*44;
 rope(a,b+i*9,kx,ky+16,drop,'#060e19',10);
 rope(a,b+i*9-2,kx,ky+14,drop,['#6b8591','#8d4732','#334857'][i],4)
 }
}
function rimJet(z){
 if(S.lines===2)return;
 begin(z.x,z.y,z.tilt);
 for(let i=0;i<3;i++){
 let x=81+i*64;
 halo(x,-144,54,'#fd3a00',.47+.19*sin(i+T*6),22);
 line([x-13,-154,x+12,-154],'#ff974e',2)
 }
 for(let i=0;i<3;i++){
 let x=126+i*20;line([x,-44,x+21,-36,x+17,-9],'#06101b',4);bolt(x,-44,2.5)
 }
 line([-250,-82,-143,-107,-105,-130],'#ffe2ac99',3);
 line([93,-111,205,-105,302,-41],'#ffd88a96',3);
 if(S.spark&&T-S.spark<.105){
  let d=S.lines===2?1:z.side;halo(72*d,6,167,'#ff4c13',.63);
 }
 end()
}

