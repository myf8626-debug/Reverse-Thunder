'use strict';
const dt=1/120,F=750,PAD=8910,EDGE=9260,LEN=820,CENTER=13280,EXIT=15840,LEFT=CENTER-376,RIGHT=CENTER+376;
const keys=new Set(),press=new Set(),tap=k=>press.has(k),hold=k=>keys.has(k);
let p,S,fx,shots,drones,piles,warning,flash,cold,shake,seed,mode='start',paused=false,muted=false,prevCam=0;
const waves=[[400,1],[1410,1],[2440,3],[3730,2],[4960,3],[6420,2],[7450,3],[10520,2],[11500,1]];
function reset(){
keys.clear();press.clear();T=cam=prevCam=shake=cold=0;seed=rng(834);fx=[];shots=[];drones=[];piles=[];warning=flash=null;
p={x:296,y:F,px:296,py:F,v:0,vy:0,walk:0,hp:3,immune:0,g:true,dash:0,dashDir:1,face:1,lean:0,squat:0,angle:0,kick:0,fire:0,k:0,l:0,lift:0,wing:3,wolf:3,safe:296,air:false};
p.rig=rig();S={n:0,wave:0,msg:'',until:0,radio:'白鹭号',bridge:0,power:false,phase:0,boss:'',age:0,opened:0,lines:0,exit:0,tries:0,tip:'',tipEnd:0,scars:0,kills:0,round:0};
tideInit();paused=false;mode='play';say('七号，船上还有人。',4)
}
function say(s,n=3.3,from='白鹭号'){S.msg=s;S.until=T+n;S.radio=from}
function tell(s,n=2.6){S.tip=s;S.tipEnd=T+n}
function shipX(){return 671+119*sin(T*.117)-cam*.006+max(0,S.exit-.3)*96}
const reservoir=[];
function puff(x,y,vx,vy,life,r,col,type='streak',g=468){if(fx.length>=335)return;let f=reservoir.pop()||{};f.x=x;f.y=y;f.vx=vx;f.vy=vy;f.life=f.max=life;f.r=r;f.col=col;f.type=type;f.g=g;fx.push(f)}
function burst(x,y,n=20,col=gold,v=571){
for(let i=0;i<n;i++){let a=seed()*TAU,m=v*(.14+seed()*.86);
puff(x,y,cos(a)*m,sin(a)*m-110,.21+seed()*.46,1+seed()*3,i%3?col:paper)}
}
function boom(x,y,b=1){
burst(x,y,38*b,'#ff8921',610*b);puff(x,y,0,0,.38,106*b,'#ff9226','blast',0);
for(let i=0;i<12*b;i++)puff(x+seed()*43-21,y+seed()*58-29,seed()*181-90,-seed()*143,.73+seed()*.6,(22+seed()*51)*b,'#172335','smoke',-40);
for(let i=0;i<11*b;i++)puff(x+seed()*62-31,y+seed()*47-22,(seed()-.5)*630,-seed()*535,.98,5+seed()*10,'#40556b','shard',1050);
shake=max(shake,b*6);sound('boom',b)
}
function hurt(x,pierce=false){
if((p.immune>0&&!(pierce&&p.blocked<.46))||p.dash>0||mode!='play'||S.exit)return;
if(p.bubble>0&&!pierce){rebound(x);return}
p.hp--;p.rig.rv+=428;p.rig.dv+=203;p.immune=1.58;p.squat=.81;shake=12;burst(p.x,p.y-89,27,alarm);sound('hurt');
if(p.hp<=0){boom(p.x,p.y-80);mode='loss';S.out=T}
}
function bridgeAngle(){return -1.035*(1-S.bridge)}
function ground(x){return !(x>1800&&x<2005||x>4570&&x<4785||x>EDGE&&x<EDGE+LEN&&S.bridge<1&&(S.bridge===0||x>EDGE+LEN*cos(bridgeAngle())))}
function approach(a,b,k){return a+clamp(b-a,-k,k)}
function launch(){
if(S.tip.startsWith("按 L"))S.tipEnd=0;
let anchor=target(p.x,p.y-127,true);p.swoop=anchor?Math.sign(anchor.x-p.x)||p.face:p.face;p.wing=0;p.l=6.2;p.lift=p.g?0:.58;if(p.lift)p.vy=0;
sound('wings');burst(p.x,p.y-118,18,gold);S.volley=[.12,.25,.38]
}
function sprint(dir){
p.dash=.255;p.dashDir=dir;p.k=1.86;p.wolf=0;p.squat=.27;
piles.push({x:p.x,t:T,locked:!!warning&&warning.lock,dir});sound('plant');sound('wolf');burst(p.x,p.y-30,21,cyan);
if(S.lines===2&&abs(p.x-EXIT)<123&&!S.exit)finish()
}
function movement(){
let a=+hold('KeyD')-hold('KeyA'),old=p.v;
for(let k of ['k','l','fire','immune','lift','dash'])p[k]=max(0,p[k]-dt);
p.squat=max(0,p.squat-dt*3.7);p.kick=max(0,p.kick-dt*9.2);p.wing+=dt;p.wolf+=dt;
if(tap('Space'))p.bufferJmp=T+.085;
if(tap('KeyK')&&p.g&&p.k<.075)p.bufferK=T+.075;
if(p.bufferJmp>=T&&p.g&&!p.dash){p.bufferJmp=0;p.vy=-868;p.g=false;p.lift=0;sound('jump');burst(p.x,F-4,8,cyan,190)}
if(p.bufferK>=T&&p.g&&!p.k){p.bufferK=0;sprint(a||p.face)}
if(tap('KeyL')&&!p.l)launch();
if(S.volley&&S.volley.length&&p.wing>=S.volley[0]){let i=3-S.volley.length;S.volley.shift();let d=target(p.x,p.y-148,true,i);shots.push({x:p.x+(i-1)*64,y:p.y-156,vx:(i-1)*343,vy:-676,d,life:2.15,missile:true,age:0,dir:p.face});sound('rocket')}
p.v=approach(p.v,a*337,(a?2190:2790)*dt);
if(p.g&&abs(old)>170&&abs(p.v)<=170&&!p.dash){p.squat=.72;sound('brake')}
p.lean=approach(p.lean,p.dash?p.dashDir:p.v/337,dt*6);
let dx=p.dash?p.dashDir*1410*dt:p.v*dt;
let hi=!S.bridge?EDGE-16:S.bridge<1?EDGE-16+min(LEN*cos(bridgeAngle()),max(0,F-p.y+12)/max(.001,-Math.tan(bridgeAngle()))):S.lines<2?CENTER+709:EXIT+641;
let lo=S.boss&&S.lines<2?CENTER-714:62;
p.x=clamp(p.x+dx,lo,hi);
if(p.g&&!p.dash){
p.walk+=p.x-p.px;
}
if(!ground(p.x))p.g=false;
let level=p.x>EDGE&&p.x<EDGE+LEN?F+(p.x-EDGE)*Math.tan(bridgeAngle()):F;
if(p.g)p.y=level;
if(!p.g){
if(!p.lift){p.vy+=1750*dt;p.y+=p.vy*dt}
if(p.vy>=0&&p.py<=level&&p.y>=level&&ground(p.x)){p.g=true;p.vy=0;p.squat=1;p.y=level;sound('land');burst(p.x,F-8,12,'#bcefff',242)}
if(p.y>1020){p.x=p.px=p.safe;p.y=p.py=F;p.g=true;p.vy=p.v=0;hurt(p.x,true);tell('断轨前按空格起跳')}
}else if(ground(p.x-95)&&ground(p.x+95))p.safe=p.x;
if(p.g&&(abs(p.v)>75||p.dash)&&S.n%2===0){
let i=p.dash?p.dashDir:Math.sign(p.v);
for(let j=0;j<(p.dash?3:1);j++)puff(p.x-23*i,p.y-3,-i*(150+seed()*(p.dash?652:214)),-seed()*(p.dash?339:150),.29,seed()*3+1,'#c6faff','streak',930)}
if(S.boss&&cam<CENTER+1300&&['breach','sever','off'].includes(S.boss)&&S.n%6===0&&S.age>.2){let z=pose();puff(z.cx+seed()*92-46,z.cy-8,100+seed()*107,-130-seed()*106,1.41,31+seed()*51,'#273042','smoke',-24)}
if(p.wolf>.4&&p.wolf<.68&&S.n%2===0){
 let u=p.x-p.dashDir*(24+seed()*311);
 puff(u,p.y-125-seed()*116,(100+seed()*332)*p.dashDir,-293+seed()*415,.32,2.6,cyan,'chip',344)
}
if(p.wolf<.59&&S.n%2===0)puff(p.x-119*p.dashDir,F-123+seed()*82,-p.dashDir*seed()*410,-seed()*140,.41,2,cyan);
if(p.wing<.85&&S.n%2===0)puff(p.x+(seed()-.5)*401,p.y-215,-p.face*seed()*180,-seed()*130,.56,2,gold);
}
function squad(count){
for(let i=0;i<count;i++){
let cross=count===3&&i===1;
drones.push({x:p.x+(cross?-538:1020+i*96),y:384-i*75,t:cross?-.04:-i*.29,hp:4,i,tag:S.wave,hit:0,side:cross?-1:1,cross})}
if(S.wave===4)tell('U  ·  螳刃回旋，近身清场',3.3);
if(S.wave===1)tell('按住 J  ·  机炮自动瞄准',3.2);
if(S.wave===3){say('两侧都有俯冲机！',3,'堤防哨');tell('按 L  ·  展开隼翼拦截',4)}
}
function patrol(){
if(S.wave<waves.length&&p.x>=waves[S.wave][0])squad(waves[S.wave++][1]);
for(let z of drones){
z.t+=dt;z.hit-=dt;if(z.t<0)continue;
let q=mod(z.t+(z.cross?1.28:0),5),i=z.i;z.pitch=q;
if(q>1.48&&q<2.59&&S.n%3===0)puff(z.x,z.y-6,z.side*111,-153,.32,5,'#ff742e','trail',0);
if(q<1.48){z.x=mix(z.x,p.x+z.side*(z.cross?131:469+i*113),dt*2);z.y=mix(z.y,389-i*91+sin(T*4)*30,dt*2);if(q>1.44)z.ax=p.x+clamp(p.v,-206,206)*.7}
else if(q<2.59){z.x+=(z.ax-z.side*90-z.x)*dt*2.04;z.y+=dt*306;if(hypot(z.x-p.x,z.y-p.y+80)<87)hurt(z.x)}
else{if(q<2.61&&!z.turn){z.turn=true;z.side*=-1}z.x+=(p.x+z.side*524-z.x)*dt*1.3;z.y+=(272+i*50-z.y)*dt*1.6;if(q>4)z.turn=false}
}
drones=drones.filter(z=>z.hp>0&&p.x-z.x<1230&&p.x<PAD-100&&S.wave<8||z.hp>0&&S.wave>=8&&!S.boss||z.bridge&&z.hp>0&&warning&&!S.power)
}
function target(x,y,m=false,i=0){
let ds=drones.filter(z=>z.hp>0&&z.t>=0&&hypot(z.x-x,z.y-y)<1035).sort((a,b)=>hypot(x-a.x,y-a.y)-hypot(x-b.x,y-b.y));
return ds.length?ds[i%ds.length]:bossTarget(m)
}
function weapons(){
let d=target(p.x,p.y-125),aim=(hold("KeyJ")||p.wing<.94)&&d;
let side=aim?Math.sign(d.x-p.x)||p.face:p.dash?p.dashDir:abs(p.v)>48?Math.sign(p.v):p.face;
p.face=side;
p.rig.upper=approach(p.rig.upper,side,dt*(aim||hold('KeyJ')?39:p.dash?31:16));
let ax=p.x+side*(p.lean*side*14+(p.dash?9:0)),ay=p.y-132+p.squat*19+(p.dash?17:0);
let a=aim?atan2(d.y-ay,abs(d.x-ax)):p.g?0:-.18;
p.angle=approach(p.angle,a,dt*13);
if(hold('KeyJ')&&!p.fire){
let u=cos(p.angle)*side,v=sin(p.angle);
shots.push({x:ax+u*110,y:ay+v*110,vx:1940*u,vy:1940*v,life:.6,age:0,air:p.y<F-82});p.rig.rv+=294;p.kick=1;p.fire=.126;sound('gun');
if(aim&&hypot(d.x-ax,d.y-ay)<158&&abs(a-p.angle)<.2)shots.at(-1).x=d.x,shots.at(-1).y=d.y
}
for(let b of shots){
b.life-=dt;b.age+=dt;
if(b.missile){
if(!b.ribbon)b.ribbon=[];
if(S.n%2===0){b.ribbon.push([b.x,b.y]);if(b.ribbon.length>15)b.ribbon.shift()}
let d=b.d;if(!d||d.hp<=0||d.boss)d=b.d=target(b.x,b.y,true);
if(b.age>.12){
let a=d?atan2(d.y-b.y,d.x-b.x):b.dir>0?-.22:-PI+.22;
b.vx=mix(b.vx,1080*cos(a),dt*11);b.vy=mix(b.vy,1080*sin(a),dt*11)}
if(S.n%2===0)puff(b.x,b.y,-b.vx*.06,-b.vy*.06,.32,6,gold,'trail',0)}
b.x+=dt*b.vx;b.y+=dt*b.vy;
let z=drones.find(z=>z.hp>0&&z.t>=0&&hypot(b.x-z.x,(b.y-z.y)*1.21)<64);
if(z){b.life=0;z.hp-=b.missile?5:1;z.hit=.105;strikeMetal(b.x,b.y,'hull',Math.sign(b.vx));if(z.hp<=0){S.kills++;boom(z.x,z.y)}else sound('hit')}
else if(S.boss)bossHit(b);
if(b.y>F&&ground(b.x)){b.life=0;burst(b.x,F,4,gold,195)}
}
shots=shots.filter(b=>b.life>0)
}
function tick(){
if(paused||mode!='play')return;
p.px=p.x;p.py=p.y;prevCam=cam;T=++S.n*dt;
shake=max(0,shake-dt*31);
movement();stride();driveMix();tideInput();patrol();mission();bladeTick();if(S.boss)loadCycle();weapons();
for(let z of fx){z.life-=dt;z.vy+=z.g*dt;z.x+=z.vx*dt;z.y+=z.vy*dt}
let n=0;for(let i=0;i<fx.length;i++){let z=fx[i];if(z.life>0)fx[n++]=z;else reservoir.push(z)}fx.length=n;
while(piles.length&&T-piles[0].t>=2.12)piles.shift();
let goal=S.boss&&S.lines<2?CENTER-800:clamp(p.x-458,0,EXIT-500);
if(S.boss==='sever'&&S.lines===2)goal=max(CENTER-800,p.x-1395);
if(S.boss==='off')goal=max(p.x-1395,mix(CENTER-800,goal,smooth(S.age/1.65)));
if(S.bridge<1)goal=min(goal,PAD-404);
if(S.power&&S.bridge===1&&p.x<PAD+1530)goal=mix(min(goal,PAD-404),goal,smooth((T-S.energized-3.21)/1.25));
cam+=(goal-cam)*(1-Math.exp(-dt*6.2));
press.clear()
}

