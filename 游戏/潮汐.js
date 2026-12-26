'use strict';
// 独立的瞬发动作。护盾仅拦截接触和炮击，落雷与坠落保持原判定。
const jade='#68ffbc',iris='#c8a4ff';
function tideInit(){
 Object.assign(p,{u:0,i:0,cut:3,shell:3,blocked:3,cutDir:1,bubble:0});
 Object.assign(S,{blades:0,guards:0,parries:0,strikes:0,cleave:false})
}
function tideInput(){
 for(let k of ['u','i','bubble'])p[k]=max(0,p[k]-dt);
 p.cut+=dt;p.shell+=dt;p.blocked+=dt;
 if(tap('KeyU')&&!p.u){
  p.cut=0;p.u=5.4;p.cutDir=p.face;p.rig.rv+=98;S.blades++;S.cleave=false;
  sound('sickle');if(S.tip.includes('螳刃'))S.tipEnd=0
 }
 if(tap('KeyI')&&!p.i){
  p.i=7.5;p.shell=0;p.bubble=1.65;S.guards++;sound('whale');if(S.tip.includes('鲸盾'))S.tipEnd=0
 }
}
function rebound(x){
 p.blocked=0;p.bubble=0;p.immune=.46;p.rig.dv+=152;S.parries++;
 shake=max(shake,5);sound('parry');burst(p.x,p.y-105,28,iris,526);
 for(let z of drones)if(z.hp>0&&z.t>=0&&hypot(z.x-p.x,z.y-p.y+100)<225){z.hp=0;S.kills++;boom(z.x,z.y,.78)}
}
function bladeRadius(t){return 81+539*smooth((t-.076)/.405)}
function bladeTick(){
 if(p.cut<.08||p.cut>.5)return;
 const r=bladeRadius(p.cut),x=p.x,y=p.y-110;
 for(let z of drones){
  if(z.t<0||z.hp<=0||hypot(z.x-x,z.y-y)>r+32)continue;
  z.hp=0;S.strikes++;S.kills++;strikeMetal(z.x,z.y,'hull',Math.sign(z.x-x));boom(z.x,z.y,.85);
  shards(z.x,z.y,jade);sound('slice')
 }
 if(S.cleave||!S.boss||S.lines>=2||S.boss==='arrive')return;
 let z=bossTarget(false);
 if(!z||hypot(z.x-x,z.y-y)>r+24)return;
 S.cleave=true;
 if(S.boss==='breach'&&S.age>.81&&p.y<F-82){
  bossHit({x:z.x,y:z.y,vx:z.x-x,air:true,blade:true});shards(z.x,z.y,jade);sound('slice');S.strikes++
 }else{strikeMetal(z.x,z.y,'shield',Math.sign(z.x-x));sound('clank')}
}
function shards(x,y,col){
 for(let i=0;i<14;i++){
  let a=i*2.4,r=177+143*sin(i*39.28);
  puff(x,y,cos(a)*r,sin(a)*r,.39,.9+i%4,col,'chip',183)
 }
}
function sickleArm(s,q){
 begin(0,0,0,s,1);
 let reach=sin(q*PI),a=-.84+.68*reach;
 begin(27,-40,a);
 ram(0,0,84,0,11);
 poly([-5,-12,69,-22,96,-9,79,3,24,8],H(0,93,'#052c35','#1e876a','#063941'),jade,2);
 line([6,-7,58,-13,85,-8],'#caffd6',3);
 for(let j=0;j<4;j++)line([23+j*11,-5,28+j*11,1],jade,1.7);
 begin(81,-5,-1.33+2.95*smooth(q*1.8)-.73*smooth((q-.59)*3));
 let g=V(-130,218,'#defef0','#65fca2','#0d907f','#052c43');
 poly([-7,13,-47,-51,-54,-105,-25,-184,-24,-97,3,-33,13,0],g,jade,2.6);
 line([-10,2,-36,-55,-41,-102,-25,-181],'#f2ffe1',4.3);
 poly([-3,-17,-26,-61,-24,-96,-14,-54,-6,-63],jade);
 for(let j=0;j<3;j++)poly([-6-j*6,-23-j*12,-1-j*7,-44-j*12,0-j*6,-31-j*12],jade);
 gear(0,0,15,q*8,8,jade);dot(0,0,6,'#e4ffbc');halo(0,0,28,'#0aff91',.6);end();end();end()
}
function mantis(x,y,t){
 const q=sat(t/.78),f=smooth(t/.09)*(1-smooth((t-.48)/.3));
 begin(x,y-110);fade(f);
 const r=bladeRadius(t),a=TAU*(.92*smooth((t-.045)/.52)-.24);
 // 外缘为实际判定半径，压低远端亮度，避免遮盖红色预警。
 begin();fade(1-smooth((t-.385)/.255));
 for(let s of [-1,1]){
  begin(0,0,a+(s<0?PI:0),1,1);
  for(let j=0;j<18;j++){
   let b=-j*.118,w=1-j/18;
   arc(0,0,r,b-.128,b+.005,'rgba(95,255,178,'+(.78*w)+')',1+10*w);
   arc(0,0,r-11,b-.128,b+.005,'rgba(219,255,228,'+(.94*w)+')',1+2*w);
   if(j%3)arc(0,0,r-31,b-.09,b,'#8efadd65',2)
  }
  halo(r,0,60,'#05e496',.67);poly([r,-28,r+7,2,r-20,53,r-8,-3],'#ecffda');
  end()
 }
 end();
 begin(0,-89-18*sin(q*PI),0,.77+.24*sin(q*PI));
 halo(0,0,132,'#0fc87e',.36);
 poly([-23,-34,0,-56,23,-34,47,42,0,116,-47,42],'#0d4249ee',jade,2);
 for(let i=0;i<4;i++)line([-22-i*4,10+i*13,0,22+i*13,22+i*4,10+i*13],jade,2);
 for(let s of [-1,1]){
  begin(0,0,0,s,1);
  for(let j=0;j<2;j++){
   let u=87-j*16+7*sin(q*6+j),v=9+26*j,tx=141-j*30,ty=56+33*j-22*sin(q*PI);
   poly([18,-11+21*j,u,v-7,tx,ty,tx-10,ty-4,u-4,v+7,21,1+22*j],'#134f51',jade,2);
   line([22,-5+21*j,u-3,v-1,tx-12,ty-7],'#97ffba',1.4);gear(u,v,7,q*4,7,jade)
  }
  end();sickleArm(s,q);
  begin(0,0,0,s,1);
  line([14,-39,39,-96,83,-122-10*sin(t*17)],jade,2.4);
  dot(83,-122-10*sin(t*17),3,paper);end()
 }
 poly([-49,-53,-12,-47,0,-62,12,-47,49,-53,34,-23,0,-2,-34,-23],V(-62,59,'#45ec9a','#113342','#052d32'),jade,3);
 for(let s of [-1,1]){
  begin(0,0,0,s,1);poly([7,-30,42,-47,31,-27,16,-19],'#eaffae');
  poly([3,-4,13,-14,26,-18,15,3,3,11,10,0],jade);line([2,-54,12,-40,35,-45],'#b6ffcd',1.6);
  halo(24,-33,29,'#16fa9a',.67,12);end()
 }
 end();end()
}
// 鲸背由分段金属骨架支撑，尾鳍和胸鳍与护盾分别运动。
function whale(x,y,t){
 let q=sat(t/1.65),swim=sin(t*5.1);
 begin(x-99+192*smooth(q),y-255-24*sin(q*PI),-.132+.135*swim,.87,.87);
 fade(smooth(t/.18)*(1-smooth((q-.54)/.44))*(p.bubble?1:1-smooth(p.blocked/.26)));
 let rim='#e6daff';
 begin(-142,14,.48*swim-.2);
 poly([13,-10,-39,-12,-92,-41,-128,-44,-89,-11,-58,1,-87,29,-114,61,-65,47,-30,16,10,10],H(-120,120,'#513f98','#8d70e1','#42388c'),iris,3);
 line([-113,-37,-41,-3,-92,47],rim,1.6);end();
 poly([-152,6,-77,-9,-67,-38,-36,-22,29,-50,96,-53,151,-30,188,-5,169,26,107,54,38,56,-48,27,-105,18,-152,24],
 V(-52,115,'#dcc7ff','#8768d8','#292d77','#3f518b'),iris,3);
 poly([-93,6,-44,-9,68,-36,147,-23,96,-9,40,19,-33,13],'#29295ca8');
 poly([4,32,95,28,181,2,162,28,102,54,46,53],V(12,49,'#d2fdff','#cabadf','#534e9c'),iris,1.4);
 for(let j=0;j<6;j++)line([65+j*16,35-j*3,56+j*17,50-j*j*.88],'#444889',2);
 for(let j=0;j<5;j++)line([-88+j*24,-5-j*6,-75+j*24,7,-75+j*24,19+j*6],'#c8c8ffab',2.6);
 begin(-8,13,.31*swim);poly([37,-5,14,31,-28,63,-83,71,-47,38,-18,2],V(0,78,'#837de6','#332874'),iris,3);
 line([23,0,-24,49,-68,66],'#96eaff',2);end();
 line([92,13,138,6,177,-4],rim,2.2);poly([73,3,109,-4,99,6,79,9],'#e2faff');
 halo(93,2,36,'#67baff',.8,14);
 for(let j=0;j<10;j++){let tx=-110+j*26,ty=-30-mod(j*29+t*64,63);dot(tx,ty,1+j%3,null,iris,1.6)}
 end()
}
function shield(x,y){
 const q=p.bubble?1-smooth((p.shell-1.4)/.25):1-smooth(p.blocked/.47);
 if(!q)return;
 const r=163*smooth((p.shell+.035)/.165)+(p.bubble?0:159*smooth(p.blocked/.46));
 begin(x,y-111);fade(q);begin(0,0,0,1.04,.97);
 let edge=grad(c.createRadialGradient(0,0,r*.36,0,0,r),['#7878f500','#6154ed13','#796bfc46','#e7dfff77']);
 dot(0,0,r,edge,iris,2.4);arc(0,0,r+8,-PI/2,-PI/2+TAU*p.bubble/1.65,'#e5d6ff',3.5);
 for(let i=0;i<12;i++){
  begin(0,0,i*PI/6+T*.53);
  line([r*.94,-r*.18,r*.98,0,r*.94,r*.18],'#e1d4ffad',3);
  if(i%2===0){line([r*.94,-r*.18,r*.82,-r*.27,r*.78,-r*.39],'#caaeff87',2);halo(r,0,29,'#9d6dff',.44)}
  if(p.bubble){
   let w=r*.086;
   begin(r*.786,0,.5);
   let oct=[];for(let k=0;k<6;k++)oct.push(cos(k*PI/3)*w,sin(k*PI/3)*w);
   poly(oct,i%3===0?'#9881ff33':'#a27eff0c','#deceff77',1.1);end()
  }
  if(!p.bubble)poly([r-8,0,r+9,-8,r+56,1,r+3,7],'#efddff');end()
 }
 end();end()
}

const emblems=[
 [[-21,-21,-4,-10,6,-24,15,-6,28,0,11,9,-7,20,-12,7,-24,11,-14,-2],[-12,-7,11,0,3,3]],
 [[-28,-20,-6,-10,0,-17,6,-10,28,-20,22,0,4,16,0,23,-19,3],[-21,-9,0,5,21,-9]],
 [[-23,-22,-15,-4,0,6,15,-4,23,-22,27,-3,11,9,23,23,0,14,-23,23,-11,9,-27,-3],[-12,5,0,11,12,5]],
 [[-26,-12,-17,-9,-11,-17,-10,-3,9,-14,21,-12,29,-4,21,4,4,8,-9,19,-5,7,-16,4],[-3,1,19,-4]]
];
function suite(){
 const list=[['K','雷狼突进',cyan,p.k,1.86],['L','隼翼齐射',gold,p.l,6.2],['U','螳刃回旋',jade,p.u,5.4],['I','鲸盾回响',iris,p.i,7.5]];
 for(let i=0;i<4;i++){
  const [key,name,col,wait,dur]=list[i],ready=wait===0,q=1-wait/dur;
  begin((i%2)*167,64+(i>>1)*46);
  poly([0,0,162,0,153,41,0,41],H(0,157,'#061526f7','#081b2be6'));
  poly([0,0,162,0,153,41,0,41],null,'#94c4dd44',1);
  box(0,39,153*q,2,col);
  if(ready){begin();fade(.12+.06*cos(T*3+i));box(0,0,62,37,H(0,62,col,col+'00'));end()}
  box(7,8,24,23,ready?col:'#36495b');label(key,19,20,17,ready?ink:paper,900,'center');
  begin(51,19,0,.57);fade(ready?1:.53);
  poly(emblems[i][0],col);line(emblems[i][1],ink,3);end();
  label(name,74,ready?20:13,16,ready?paper:'#c0cfdb',750);
  if(!ready)label((Math.ceil(wait*10)/10).toFixed(1)+' s',74,29,13,col);
  end()
 }
}
// 上方细云投下的斜光。把亮部留给技能，天气变化时同步衰减。
function sprayLight(){
 const warm=1-.93*cold;
 begin();fade(warm*(S.boss&&S.lines<2?.44:.78));
 let x=1004-cam*.012;
 for(let i=0;i<3;i++){
  let a=x+i*95-103+sin(T*.2+i)*11;
  poly([a,286,a+49,287,a-192,654,a-337,655],V(288,370,'#ffdaad00','#ffbd5f14','#ffce8500'))
 }
 for(let j=0;j<37;j++){
  let a=mod(j*.407+T*.34,1),u=x-417+mod(j*103.14-cam*.11+T*13,736);
  let v=590-a*327+13*sin(T+j);
  begin();fade(sin(a*PI)*.58);dot(u,v,.7+j%3*.48,'#ffecbf');end()
 }
 end()
}
