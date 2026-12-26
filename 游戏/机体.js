'use strict';
// 装甲从受光棱、色面、背面到关节依次变暗
const ivory=['#ffffff','#e1e3d9','#8899a2','#344257'],ochre=['#ffea84','#ffb420','#ae5613','#532d1c'],steel=['#b9d2db','#4e6679','#27394e','#101d30'],rust=['#ff9272','#ba4030','#682437','#341d29'];
function panel(a,p=steel,w=2){
 let low=9999,high=-9999;
 for(let i=1;i<a.length;i+=2){low=min(low,a[i]);high=max(high,a[i])}
 let h=high-low;
 let enamel=V(low,h,[0,p[0]],[.07,p[1]],[.43,p[1]],[.96,p[2]],[1,p[3]]);
 poly(a,enamel,ink,w*1.18);
 line(a.slice(0,6),p[0],w*.66);line(a.slice(-6),p[3],w*.72);
 if(h>21){
 c.save();c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.clip();
 let x=a[0],W=h*3;
 poly([x-W,low,x+W,low,x+W,low+h*.19,x-W,low+h*.63],'#cbeafa15');
 line([x-W,low+h*.63,x+W,low+h*.19],'#c3eff733',.85);
 c.restore()
 }
}
function ram(x,y,u,v,w=8){
let L=hypot(u-x,v-y);begin(x,y,atan2(v-y,u-x));
box(0,-w/2,L,w,ink);box(0,-w*.28,L,w*.56,V(-w*.3,w*.6,'#263c4f','#e1faff','#7e98a5','#1c2d35'));box(0,-w*.68,L*.51,w*1.36,ink);box(1,-w*.53,L*.46,w*1.03,V(-w*.5,w,'#849cb2','#34465a','#112232'));box(L*.43,-w*.58,w*.39,w*1.16,gold);end()
}
const boot=cache(68,35,()=>{
panel([4,19,8,5,25,3,37,13,55,16,61,27,55,30,3,30],ivory);
poly([4,19,24,17,36,24,60,23,63,30,3,32],ink);box(8,21,12,4,gold);
for(let i=0;i<6;i++)box(6+i*9,27,6,4,'#546578');gear(18,14,9,0);weather(68,35,13)
},2);
const shin=cache(56,62,()=>{
begin(27,2);ram(-9,4,-13,49,9);panel([-8,1,7,0,17,12,10,46,4,54,-9,50,-11,29],ivory);poly([6,6,17,13,10,45,6,49,2,31],'#87969c');panel([-7,0,11,1,19,9,17,20,2,17,-5,10],ochre);box(-6,22,6,17,ink);box(-5,23,4,7,cyan);bolt(4,45);end();weather(56,62,24)
},2);
const gun=cache(153,61,()=>{
begin(25,32);panel([-19,-7,-11,-21,20,-21,43,-9,46,10,21,22,-7,17],steel);
ram(2,13,68,13,8);box(42,-11,72,21,ink);box(44,-8,70,14,V(-8,14,'#92aab6','#33485e','#122433'));box(69,-4,42,3,'#101d2a');box(85,-12,13,23,ink);
panel([5,-21,36,-23,44,-16,76,-16,71,-2,55,7,21,7,6,-4],ivory);poly([26,-19,68,-14,67,-6,39,-9],ink);for(let i=0;i<4;i++)box(37+7*i,-15,4,4,cyan);
panel([95,-14,114,-14,121,-7,121,9,105,13,95,8],steel);box(102,-12,5,23,gold);box(118,-8,4,17,ink);
panel([18,10,55,7,54,19,34,25,17,20],steel);bolt(26,16);stripes(36,11,15,6,gold,6);gear(0,0,15,0);end();weather(153,61,63)
},2);
const shell=cache(140,130,()=>{
begin(72,103);
panel([-36,-53,-23,-60,24,-51,37,-36,24,-7,8,3,-20,-4,-38,-21],steel,3);
for(let i=0;i<4;i++)line([-20,-21+6*i,5,-18+6*i,17,-25+6*i],ink,4);
panel([-30,-54,-5,-61,20,-49,36,-53,41,-42,23,-18,3,-26,-10,-44,-35,-42],ivory);
poly([3,-35,38,-47,24,-22,16,-28],ivory[2]);box(22,-39,10,4,cyan);
end()},2);
const helmet=cache(92,66,()=>{
begin(29,110,0,1.18);box(-3,-57,21,19,ink);panel([-7,-64,2,-76,25,-75,32,-68,32,-50,20,-43,2,-49],steel);
poly([7,-66,34,-69,34,-54,19,-50,9,-56],ink);
poly([13,-61,35,-65,32,-59,19,-56],cyan);halo(25,-61,18,'#0cf7ff',.76,7);
panel([-11,-63,-3,-76,14,-81,27,-78,38,-69,15,-67,2,-57,-9,-54],ivory);
poly([-3,-75,15,-80,26,-76,8,-73,0,-65],gold);
line([-4,-61,-18,-86],ink,3);line([-4,-61,-19,-85],gold,1.5);gear(0,-57,7,1);line([18,-62,33,-64],paper,1.6);end()},2);
const pack=cache(140,130,()=>{begin(72,103);
panel([-51,-54,-41,-62,-27,-56,-24,-26,-46,-17,-61,-31],ochre);
box(-57,-41,22,15,ink);stripes(-56,-39,15,9,'#a4b8bf',6);end()
},2);
const shoulder=cache(91,77,()=>{
begin(39,41);
panel([-33,-13,-21,-30,16,-33,30,-25,42,-4,30,15,0,18,-25,11],ochre,3);
poly([-32,-12,18,-17,29,-25,42,-4,30,15,8,17,2,3,-26,4],'#d77a11');
poly([-26,-14,19,-18,32,3,5,7,-6,2,-31,4],'#ffbb1d');
line([-23,-15,18,-19,26,-8],'#ffe98c',2);
poly([-24,-25,9,-29,16,-25,-18,-21],ink);stripes(-14,-26,19,3,'#e4ac47',6);
bolt(20,-7);bolt(-23,-6);
line([15,-12,21,-14,18,-10,24,-11],'#fff1aa',1);box(14,10,14,3,ink);end();weather(91,77,47)
},2);
function turbine(x,y,a,d){begin(x,y,a);box(-20,-10,24,20,ink);box(-19,-7,15,14,V(-7,14,'#a5bbc2','#253648','#0e2030'));box(-20,-7,3,14,cyan);
if(d>0){
let w=d*(.91+sin(T*113)*.09);begin(-20,0);c.globalCompositeOperation='lighter';
for(let i=0;i<5;i++){let j=i-2;poly([0,-6,0,6,-w*(1-abs(j)*.16),j*w*.053+sin(T*91+i)*4],H(-w,w,'#0039ff00','#0076ff88','#5ae8ff'),null)}
poly([0,-5,0,5,-w*.71,0],'#e4ffff');halo(0,0,34,'#1ccaff');end()}end()}
function leg(x,y,u,v,tilt,far,yaw){
let d=hypot(u-x,v-y),a=atan2(v-y,u-x)-Math.acos(clamp(d/100,0,1)),kx=x+cos(a)*50,ky=y+sin(a)*50;
if(yaw<1){
 kx=mix((x+u)/2,kx,yaw);ky=mix((y+v)/2,ky,yaw);
 a=atan2(ky-y,kx-x)
}

begin(x,y,a-PI*.5,1,hypot(kx-x,ky-y)/50);ram(-8,0,-11,46);panel([-13,-7,9,-4,16,20,9,47,-8,44,-13,17],steel);panel([0,1,14,2,19,21,10,37,4,30],ivory);box(-8,11,4,13,gold);end();
begin(kx,ky,atan2(v-ky,u-kx)-PI*.5,1,hypot(v-ky,u-kx)/50);img(shin,-27,-2,56,62);end();gear(kx,ky,12,T*.6,8);begin(u,v,tilt,.62+.38*yaw,1);img(boot,-18,-14,68,35);end();
}
function K07(p,x,y,alpha){
const m=p.rig,face=m.upper>=0?1:-1,dir=m.yaw>=0?1:-1,j=!p.g,d=p.dash>0,spd=min(1,abs(m.speed)/337);
let lean=m.lean*face,recoil=m.recoil,yaw=smooth(abs(m.yaw)),twist=1-smooth(abs(m.upper));
let idle=(1-spd)*(1-m.air)*(1-m.brake),breath=sin(T*2.53)*idle;
let bob=m.heave+breath*1.28,hip=-99+bob+clamp(m.drop,-9,26)+m.brake*2;
let offset=lean*6+m.roll*1.6,roll=m.roll*face;
let ramp=p.x>EDGE&&p.x<EDGE+LEN?bridgeAngle():0;
function lower(i){
 let f=m.feet[i],s=i?1:-1,lift=mix(f.ph,f.h,alpha);
 let u=mix(f.px,f.x,alpha)-x;
 let toe=(mix(f.pt??f.tilt,f.tilt,alpha)+ramp)*dir;
 let rollUp=toe-ramp*dir;
 let sy=-18-max(lift,rollUp>0?41*sin(rollUp):14*sin(-rollUp))+u*Math.tan(ramp);
 begin(0,0,0,dir,1);
 if(!j&&lift<2)oval(u*dir+7,sy+18,30,2.5,'#010910cb');
 leg((m.lean*4+6*s+1.8*m.roll)*dir,hip+s*roll*2,u*dir,sy,toe,!i,yaw);
 if(!i){begin(u*dir,sy,toe);line([-11,13,34,13],'#0b192a90',5);end()}
 end()
}
begin(x,y);lower(0);
let pitch=lean*.191+(d?.097:0)-recoil*.009+roll*.036+m.air*(clamp(p.vy/850,-1,1)*.067)+breath*.009;
begin(0,0,0,face,1);
begin(offset-recoil*.6,hip,pitch,1-.24*twist,1);
panel([-14,-44,6,-49,44,-30,47,-1,26,8,22,-20,-17,-23],steel);gear(35,3,12,0);
let nozzle=-.21-m.air*(1.01+.12*sin(T*8))-m.brake*.52;
let jet=d?325:j?80+98*m.jet:19+spd*95;
turbine(-42,-34,nozzle,jet);turbine(-35,-17,nozzle-.15,jet*.7);
img(shell,-72,-103,140,130);
begin(-m.spool*.84,m.spool*.42,-m.shoulder*.28);
img(pack,-72,-103,140,130);
gear(-42,-46,20,-m.spin,12,'#a4bec9');dot(-42,-46,6,cyan);
arc(-42,-46,15,1.7,1.7+5.87*(1-p.k/1.86),cyan,2);
end();
panel([-26,-6,-2,-11,23,-6,16,14,-5,21,-28,12],steel);panel([-19,0,0,-4,8,9,-10,25,-27,18],ochre);
end();end();lower(1);
begin(0,0,0,face,1);
let sx=offset+lean*9+(d?8:0)-recoil*.55-roll*3,sy=hip-36+m.nod*.48+roll*2;
let fold=twist*(hold('KeyJ')?0:1);
begin(sx,sy,p.angle-recoil*.007+fold*.32+(!hold("KeyJ")?roll*.041+idle*.042:0),1-fold*.71,1);
let kick=recoil*.72+p.kick*6;
img(gun,-25-kick,-32,153,61);
begin(116-kick-p.kick*6,0);
box(-17,-10,24,20,ink);box(-15,-8,20,15,V(-8,15,'#e4ece7','#576e81','#192335'));box(-14,-7,4,14,gold);box(2,-8,6,16,ink);box(4,-5,3,10,p.kick>.35?'#fff5b3':'#824b2e');end();
if(p.kick>.17){begin(123-kick-p.kick*6,0,0,p.kick);halo(7,0,74,'#ff9820');poly([0,-7,27,-13,18,-4,85,1,16,5,21,14,0,8],'#fffbbc');end()}
end();
begin(offset+lean*6-recoil*.69,hip+m.nod,pitch*.42+min(0,p.angle)*.21+breath*.02,1-.23*twist,1);
img(helmet,-26,-121,92,66);halo(32,-82,22,'#22daff',.78,4);end();
begin(sx-recoil*.51,sy-2+m.spool*.65,m.shoulder+p.angle*.137);img(shoulder,-47,-38,91,77);begin(-5,-1,0,face,1);label('07',0,0,19,'#202839',900,'center','Impact');end();end();
end();end()
}
function droneArt(){
begin(80,48);
for(let i of [-1,1]){begin(0,0,0,i,1);panel([13,-13,47,-21,76,-39,65,-3,33,11,11,8],steel);poly([32,-6,68,-25,63,-10,42,0],rust[1]);box(37,3,20,9,ink);box(40,12,15,3,'#ff9b66');end()}
panel([-34,-6,-18,-22,18,-22,36,-7,22,14,0,25,-22,14],steel,3);poly([-28,-7,26,-7,13,14,-13,14],ink);dot(0,3,9,alarm);dot(0,3,5,'#ffefbf');halo(0,4,31,'#ff3010',.95,15);line([-13,-13,0,-19,13,-13],alarm,4);end()
}
const uav=cache(160,96,droneArt,1.4);


// 雷狼。脊节沿背弧依次弯折，腕部先收回再向前送出。
const ion=['#dfffff','#64dcff','#1664b9','#082550'],feather=['#fffde0','#ffd35b','#cf5612','#7f3717'];
const spine=cache(48,64,()=>{
 poly([1,8,31,3,45,10,40,29,21,56,14,33],V(0,52,'#bcffff','#146ac3','#042452'),'#65e5ff',2);
 poly([6,10,28,9,39,14,26,19,22,33],'#0b3e89');line([26,31,37,18,40,21],cyan,3);bolt(16,15,3)
},2);
const lupine=cache(214,144,()=>{
 begin(58,103);
 let a=[-55,-76,0,-64,-9,-99,38,-73,45,-102,74,-72,92,-61,103,-39,145,-30,137,-14,85,-7,51,3,6,26,20,-4,-27,8,1,-28,-51,-21,-16,-45];
 poly(a,V(-101,132,'#d4ffff','#2877bb','#0a317b','#1a78d3'),'#87faff',4);
 poly([0,-88,37,-67,18,-56],'#122d6f');poly([49,-90,67,-71,51,-59],'#13346e');line([47,-101,76,-69,92,-61,101,-42],'#fbffff',3);
 poly([18,-59,48,-66,67,-59,50,-45,11,-45,-20,-30],'#062562');
 poly([55,-56,96,-44,106,-30,70,-34,55,-23,30,-23],ink);
 poly([62,-50,96,-42,82,-38,73,-40],paper);
 poly([72,-28,94,-31,123,-23,85,-13,70,1,45,6],'#72cfff');
 poly([85,-21,114,-23,132,-16,96,-12,80,-5],'#061d52');
 poly([120,-32,147,-30,138,-22,127,-22],ink);
 for(let i=0;i<3;i++)poly([97+i*11,-13-i,105+i*11,-14-i,100+i*11,-2-i*2],paper);
 line([8,-51,-21,-60,-7,-48],cyan,3);line([10,-29,-10,-15,11,-16],cyan,3);
 halo(82,-42,36,'#53ffff',1,10);end()
},1.6);
function wolf(x,y,dir,t){
 let q=t/.68,h=sin(PI*sat(q));if(q>=1)return;
 let spring=smooth((q-.12)*3.2),release=smooth((q-.57)*2.3);
 begin(x-dir*(228-141*q+28*release),y-110-62*h,-.135+.19*q,dir*(.81+.36*h),.81+.36*h);
 fade(smooth(q*12)*smooth((1-q)*3.7)*.94);
 halo(-41,0,241,'#005eff',.78,95);
 let tail=[-75,-3];
 for(let i=0;i<7;i++)tail.push(-134-i*38,-8-i*9+sin(i*2.34-t*25)*17);
 for(let i=0;i<3;i++){begin(0,i*12-11,.026*i);line(tail,'#108aff9a',11-2*i);line(tail,i===1?'#f1ffff':cyan,3-i*.5);end()}
 for(let i of [-1,1]){
  begin(-89,2,.35*i+.68-.75*spring+.24*release);
  poly([11,-27,-35,-10,-71,12,-116,12,-152,35,-123,35,-94,26,-62,31,-11,19,13,23],'#164d99df',cyan,3);
  line([-12,-4,-55,20,-104,16],'#a4faff',4);gear(-61,19,11,q*3,7,cyan);end();
  begin(30,4,.22*i+.67-.73*spring+.48*release);
  panel([-20,-14,14,-22,51,-4,59,13,44,27,6,21,-10,12],ion,3);
  begin(48,7,-.86*(1-spring)+.12*i);gear(0,0,14,2*q,8,cyan);
  poly([0,-8,62,3,79,19,59,21,10,13],V(-8,30,'#5efbff','#1756a5','#0b2951'),cyan,2);
  for(let j=0;j<3;j++){
   let extra=spring*(33-j*5),v=j*7;
   poly([59,v,79+extra,v+1,91+extra,v+13,77+extra,v+6,63,v+7],paper,cyan,1.6);
   if(q>.22&&q<.67)line([110+extra,v+12,90,v+8,61,v+9,24,v-3],'#7efaff65',3)
  }end();end()
 }
 poly([-144,-8,-96,-38,-42,-43,3,-67,68,-53,58,18,19,32,-38,7,-95,23,-131,17],'#082556d9',cyan,3.5);
 for(let i=0;i<5;i++){
  let a=sin(q*TAU*1.4+i*.74);
  begin(-114+i*28,-27-i*5+a*7,.21*a);img(spine,-23,-11,45,58);end()
 }
 gear(-97,0,19,-q*4,8,'#68d4fb');dot(-97,0,6,cyan);
 begin(0,0,-.11*h+.07*sin(t*19));
 img(lupine,-58,-103,214,144);
 begin(72,-6,-.16+.46*h);poly([0,0,58,-4,48,7,16,14,-9,7],'#2462ab',cyan,2.6);line([10,4,43,1,56,-4],paper,2);end();
 gear(29,-29,21,-t*8,9,cyan);halo(29,-29,31,'#57dcff',.9);dot(29,-29,6,paper);end();end()
}
// 隼翼。分级铰链驱动主羽和次羽，从背架延展到翼尖。
const plume=cache(194,52,()=>{
 poly([3,16,63,5,189,3,147,31,88,43,25,40,3,31],V(3,43,'#fffad0','#fbb333','#ad4915','#713717'),'#fff4a1',2.6);
 poly([13,24,113,9,161,8,106,19,62,25,42,33],'#fff4b9');line([33,35,85,30,141,21],'#ad4924',3);
 poly([0,14,62,10,38,21,0,28],'#a35513');line([1,12,52,10],paper,2);bolt(24,18,3)
},1.6);
function falcon(x,y,t,dir){
 let q=t/1.1;if(q>=1)return;
 let h=smooth(q*5)*smooth((1-q)*3.7),flap=sin(7.4*q-.57),dive=smooth((q-.49)/.38);
 begin(x,y-123,0,dir,1);
 for(let j of [-1,1]){
  begin(-14,7,0,j,1);begin(0,0,-.92*h-1.55*(1-h)+.14*sin(t*10));
  panel([0,-12,71,-16,99,-2,88,12,8,15],steel);ram(3,6,89,6,10);gear(84,0,14,t*8);
  for(let i=0;i<4;i++){let f=smooth((q-i*.043)*6)*smooth((1-q)*5);
   begin(86-i*9,i*3,(.05+i*.27)*f, .12+.88*f,1);
   panel([0,-6,72-i*10,-10,84-i*10,4,7,10],i%2?ivory:ochre);
   box(43-i*6,-5,17,5,ink);box(44-i*6,-4,13*f,3,gold);end()}
  end();end()}
 let side=clamp(54*h+202*dive,dir===1?280-x+cam:x-cam-1320,dir===1?1320-x+cam:x-cam-280);
 begin(side,-119*h+56*dive,.26*dive,1.02-.29*dive,h+.01);fade(h);
 halo(0,-24,265,'#ff8b11',.48,110);
 for(let j of [-1,1]){
  begin(0,0,0,j,1);begin(0,0,-.08-.23*flap+.1*dive);
  for(let i=6;i>=0;i--){
    let arm=smooth((q-i*.021)*6.2),pitch=-.38+i*.158-.25*flap+.08*sin(i*.64-q*12);
    begin(76-i*6,-42+i*5,pitch,arm*(1-i*.061),.83);
    img(plume,-5,-20,194,52);
    halo(153-i*6,-4,59,'#ff9211',.42,9);end()
  }
  poly([-4,-9,58,-61,133,-70,167,-51,101,-28,53,15,13,30],V(-63,93,'#fff4ac','#d6730e','#86421e'),'#fff8af',3.4);
  poly([20,-6,68,-48,119,-54,70,-35,42,2],'#6c361a');
  line([26,-2,63,-36,88,-43],'#ffe37e',4);gear(89,-45,14,j*t*7,9,gold);end();end()
 }
 for(let j of [-1,0,1]){begin(-5,19,-j*.42);poly([-16,-9,12,-8,9,47,0,62,-8,47],'#c2751f','#ffe78a',2.8);end()}
 begin(0,-6,-.13*flap);
 poly([-60,-4,-27,-23,5,-53,43,-59,63,-46,77,-41,84,-21,67,-29,46,-14,24,22,-3,59,-29,12],V(-59,118,'#fffee5','#f4b534','#cb660b','#6a3012'),'#fffbd1',3);
 poly([-32,-16,4,-48,31,-49,11,-40,31,-30,4,-27,-5,-15],paper);
 poly([13,-46,55,-42,41,-30,24,-33],ink);dot(39,-39,3.6,gold);halo(39,-39,21,'#fff2aa',.73,8);
 poly([56,-41,72,-42,84,-22,69,-28,47,-22],'#fbb42c','#fff4a2',2);
 line([-18,-12,7,-26,-5,1,24,-10,6,24],paper,4);end();end();end()
}
