'use strict';
// 云层只在装载时采样。横向风切与背光边缘使用同一高度场。
function storm(){
const r=rng(17),a=Float32Array.from({length:65536},r);
function n(x,y){let i=floor(x),j=floor(y),p=smooth(x-i),q=smooth(y-j),b=(j&255)*256,d=(j+1&255)*256,l=i&255,h=i+1&255;return mix(mix(a[b+l],a[b+h],p),mix(a[d+l],a[d+h],p),q)}
function noise(x,y){let f=0,t=.52;for(let i=0;i<7;i++){f+=t*n(x,y);x=x*2.07+6;y=y*2.07-2;t*=.498}return f}
let im=c.createImageData(1800,620),data=im.data;
for(let y=0,k=0;y<620;y++)for(let x=0;x<1800;x++){
 let u=(x-1010)/760,v=(y-357)/210,U=x+y*.24,warp=n(x/173,y/96)*.64;
 let cloud=noise(U/330+24,y/145+warp*.34),low=noise(U/276,y/64+40+warp*.28);
 let h=v+.31-1.11*u*u+(cloud-.51)*2.7-(low-.5)*.4;
 let brk=smooth(h*2.6),edge=Math.exp(-abs(h)*9),glow=Math.exp(-u*u*1.88-v*v*.79),sun=Math.exp(-u*u*27-v*v*6);
 let under=smooth((v-.13+(low-.5)*2.3)*5);
 let t=brk*glow*(1-under*.75),b=glow*(.43+cloud*.38)+.4*cloud+.16*low+.14*v;
 let rim=(edge*.63+smooth((low-.56)*6)*.29)*glow;
 let dust=(r()-.5)*5+8*n(U/3,y/2);
 data[k++]=5+b*97+165*t+sun*148+rim*165+dust;
 data[k++]=21+b*117+74*t+sun*117+rim*80+dust;
 data[k++]=41+b*123-t*29+sun*79+rim*36+dust;
 data[k++]=255
}
c.putImageData(im,0,0);
for(let i=0;i<34;i++){let x=660+r()*700,h=250+r()*130;poly([x,h,x+10+r()*60,h,x-95,590,x-195,590],'#ffe39e06')}
halo(1003,364,347,'#fe5b0b',.47,184);halo(1003,364,180,'#ff8926',.72);dot(1003,364,39,'#fffbd5');
for(let i=0;i<90;i++){let x=250+r()*1400,y=326+r()*150,w=30+r()*441;poly([x,y,x+w*.6,y-r()*9,x+w,y,x+w*.4,y+3],r()<.6?'#553a430f':'#fff6bb30')}
box(0,0,1800,163,V(0,163,'#03182b99','#0a223000'));box(0,431,1800,185,V(431,185,'#fdd7a400','#ffd79980'))
}
function truss(x,y,u,v,w,d,f,k=3){
 let L=hypot(u-x,v-y),m=Math.ceil(L/d);begin(x,y,atan2(v-y,u-x));box(0,-w/2,L,k,f);box(0,w/2,L,k,f);
 for(let i=0;i<m;i++){let q=i*L/m;line([q,-w*.5,q+L/m*.5,w*.5,q+L/m,-w*.5],f,k*.67)}
 end()
}
function crane(x,y,s,flip,f,hi){
begin(x,y,0,s*flip,s);
truss(-95,0,-29,-183,24,23,f,6);truss(88,0,27,-182,21,17,f,6);
box(-82,-64,164,12,f);box(-147,-209,397,16,f);
truss(-149,-228,274,-228,21,28,f,4);truss(-45,-210,-10,-329,15,17,f,4);
line([-144,-216,-12,-336,207,-234],f,4);line([93,-228,-10,-325,272,-238],f,2);line([-10,-329,40,-216],f,8);box(-18,-353,4,32,f);
box(-137,-245,70,32,f);box(-48,-260,64,51,f);box(32,-214,39,34,f);
for(let i=0;i<4;i++)box(36+i*8,-204,6,7,hi);
for(let i=0;i<2;i++){box(164+i*24,-215,2,136,f);line([164+i*24,-79,176,-71],f,3)}
box(151,-78,53,9,f);box(174,-73,5,11,f);
for(let k of [[-16,-353],[271,-239],[-142,-245]]){dot(...k,3,'#ff7c45');halo(...k,12,'#ff3c20',.59)}
end()
}
function city(){
let r=rng(74);
for(let j=0;j<3;j++){
let f=['#786e79','#455568','#253e53'][j];
begin();fade(.56+j*.09);
for(let i=0;i<122;i++){
let x=r()*2080,y=560-r()**3*(147-j*40)-j*4,w=r()*69+12;
box(x,y,w,582-y,f);box(x+w*.2,y-6,w*.6,17,f);if(r()<.25){box(x+w*.4,y-34,3,45,f);dot(x+w*.4,y-34,1.7,'#ff9f67')}
for(let h=y+6;h<560;h+=8)for(let a=3;a<w-3;a+=6)if(r()<.27)box(x+a,h,3,2,r()<.46?'#ffc878':'#e5eff0')
}end()
}
for(let i=0;i<7;i++)crane(160+i*323,577,.33+r()*.32,i%3==0?-1:1,'#475262','#ffd39b');
box(0,488,2080,99,V(488,99,'#ffba7d00','#ffbe7a44'))
}
function mill(x,y,s){begin(x,y,0,s);let f='#616b75';poly([-5,0,-2,-143,2,-143,6,0],f);begin(0,-143,T*.29+x);for(let i=0;i<3;i++){c.rotate(TAU/3);poly([0,0,6,-27,0,-106,-2,-21],f)}dot(0,0,5,'#f7d3a5');end();end()}
function ship(){
let r=rng(7);
for(let a of [162,242]){box(a,26,6,47,'#1c3749');box(a-14,27,30,2,ink);box(a-7,22,19,5,'#9daeb3');dot(a+3,22,2,alarm);rope(a,34,337,62,11,ink,1)}
poly([295,81,277,27,326,27,351,78],'#283244',ink,2);box(280,34,48,10,'#b54c31');stripes(296,45,32,14,'#d1834d',9);
for(let i=0;i<5;i++){
let x=109-i*11,y=53+i*11,w=165+i*50;
poly([x,y,x+w,y,x+w+13,y+12,x-6,y+12],V(y,11,'#e6c6a5','#526479'));
box(x+6,y+3,w-9,7,'#142331');
for(let j=10;j<w-7;j+=8){box(x+j,y+4,5,4,r()<.86?'#ffdd87':'#5e7376');if(r()<.2)halo(x+j,y+5,13,'#ff8819',.48)}
}
for(let i=0;i<7;i++){box(i*72,103,2,12,ink);dot(i*72+1,103,1.6,'#fff1a3')}
line([0,104,433,104,484,94],ink,1);
poly([0,110,385,110,503,93,455,165,44,165],V(94,67,'#465768','#112338','#172f41'),ink,2);
poly([12,122,385,120,480,110,469,118,381,128,17,128],'#d16739');
for(let i=0;i<35;i++){dot(32+11*i,135,1.6,'#ffe5a1');if(i%6==1)halo(32+11*i,135,10,'#ff9940',.41)}
label('白  鹭   //  06',382,141,12,'#efe9d4');line([24,154,462,154],'#fb973e',4);halo(479,97,26,'#ff921d',.8);
for(let i=0;i<500;i++){
 let x=r()*459+22,d=r()**2*110;box(x,166+d,1+r()*27,.6+r()*2,r()>.32?'#0c1d314d':'#ffb7615a')
}
}
function ocean(){let r=rng(10);box(0,0,1850,235,V(0,185,'#648493','#29556b','#112f47','#061323'));
for(let i=0;i<6300;i++){let x=r()*1850,y=r()*235,g=abs(x-1000)<(1-y*.001)*r()**2*470;box(x,y,r()*60+1,.5+r()*2,g?(r()>.5?'#fff2b486':'#ff973b84'):r()>.55?'#97dae734':'#05112550')}}
function gantry(){
let r=rng(291);
crane(283,643,1.19,1,'#193448','#ffad50');crane(1690,620,.8,-1,'#294256','#ffca60');
for(let x of [45,1379,1858]){
 let h=x===1379?301:458,y=642-h,f='#112b40';
 truss(x,y,x,650,42,40,f,6);
 for(let i=0;i<4;i++){let u=y+i*92;box(x-44,u,89,8,f);line([x-41,u,x-41,u-17,x+41,u-17,x+41,u],f,2);box(x-20,u-3,29,3,'#feb653');halo(x-8,u,28,'#ff9823',.55)}
 box(x-7,y-96,6,110,f);box(x+8,y-53,5,72,f);dot(x-4,y-95,3,alarm);halo(x-4,y-95,16,'#ff4214');rope(x,y-26,x+510,y+121,185,f,3);rope(x,y-26,x+510,y+117,208,f)
}
for(let i=0;i<2;i++){
let x=i?1430:0,w=i?490:551;
box(x,595,w,28,'#12283d');
for(let j=0;j<w;j+=62){box(x+j,621,14,145,'#0b253c');line([x+j,622,x+j+48,660],ink,6);let h=r()*56;box(x+j,595-h,59,h,'#20394d');box(x+j+2,597-h,41,2,'#768a93');box(x+j,600,13,3,'#ffa045');halo(x+j,601,18,'#ff650f',.55)}
}
}
function deck(){
let r=rng(441),w=640;
box(0,0,w,180,V(0,145,'#82aabc','#15263a','#041020','#122638','#06111a'));
box(0,0,w,22,V(0,23,'#182e3f','#537388','#a6c2c1','#1c3245'));
for(let i=0;i<20;i++){let x=i*32;line([x,0,x-16,22],'#132436',2);box(x,3,14,2,'#81adbd')}
box(0,23,w,8,'#060e18');box(0,24,w,2,'#bcd6d4');
box(0,33,w,11,'#23374a');stripes(20,34,163,9,'#f4ad31',25);stripes(458,34,162,9,'#e39c2d',25);
box(0,45,w,3,'#537082');box(213,34,213,8,ink);for(let x=218;x<422;x+=8)box(x,34,3,8,'#51697b');
for(let x=0;x<w;x+=160){
 poly([x,52,x+155,52,x+155,96,x+137,113,x+14,113,x,97],V(52,60,'#263c4b','#07111f'),ink,3);
 for(let i=0;i<7;i++){box(x+47+i*10,64,7,21,'#030b13');box(x+47+i*10,64,1,21,'#516174')}
 for(let b of [12,141])bolt(x+b,64,3);box(x+30,96,92,2,'#253849');
 line([x+21,113,x+52,169,x+102,169,x+143,113],'#273949',11)
}
for(let x of [31,395]){box(x,58,48,15,ink);box(x+6,61,36,5,'#ffba51');halo(x+24,62,55,'#f46419',.67,22)}
for(let i=0;i<2600;i++){let x=r()*640,y=r()**2*155;box(x,y,r()*29,.4+r(),r()<.54?'#040e1d39':'#8cd4e523')}
}
const sky=cache(1800,620,storm),far=cache(2080,590,city),water=cache(1850,235,ocean),mid=cache(1920,766,gantry),ferry=cache(520,285,ship,1.35),road=cache(640,180,deck,1.2);
function seaView(){
img(sky,-cam*.012,0);begin();c.globalCompositeOperation='lighter';fade(.66);img(sunset,-cam*.012,0);end();capeView();repeat(far,cam*.103,0);
for(let i=0;i<6;i++)mill(mod(739+i*363-cam*.188,2090)-128,570,.55+mod(i*.41,.56));
repeat(water,cam*.013+sin(T)*4,574);begin();fade(.89);repeat(mist,cam*.24+T*31,445);end();
let sx=shipX();img(ferry,sx,431+sin(T*1.62)*2,520,285);
for(let i=0;i<53;i++){let d=mod(T*23+i*77,135);box(sx+48-d,593+i%12+sin(T*5+i)*2,12+d*.19,1.5,'#d6ffff57')}
begin();fade(1-.74*smooth((cam-14420)/800));repeat(mid,cam*.39,0);end();box(0,514,1600,226,V(514,226,'#4c889600','#76cbd325','#2b709300'));
begin();fade(.47);repeat(mist,cam*.49+T*45,531);end();if(cold>0){begin();fade(cold);box(0,0,1600,900,V(0,716,'#0c385485','#135073bf','#23788899'));end()}
}
function rain(){
begin();c.lineWidth=1;
for(let j=0;j<3;j++){c.beginPath();for(let i=j*131;i<(j+1)*131;i++){
let x=mod(i*151.11-T*(235+j*77)-cam*(.35+j*.26),1680)-24,y=mod(i*i*3.23+T*(690+j*222),940)-40;c.moveTo(x,y);c.lineTo(x-4-j*2,y+12+j*6)
}c.strokeStyle=['#d6faff24','#c2ecff30','#bbddee45'][j];c.stroke()}end()
}


// 分层日照、码头雾带和近景。灯光分开缓存，雨港和引雷时共用几何。
const sunset=cache(1770,760,()=>{
 let r=rng(426);
 for(let i=0;i<26;i++){
 let x=724+r()*524,y=261+r()*79,dx=140+r()*131,w=r()*103;
 poly([x,y,x+w,y,x+w-dx*1.38,710,x-dx*1.58,710],V(y,710-y,'#ffbb6900','#ffb05513','#ff9b3800'))
 }
 halo(1003,372,355,'#ff5610',.33,156);
 halo(996,360,538,'#ffdf92',.22,9);
 halo(995,360,420,'#ff841a',.29,29);
});
const mist=cache(1550,225,()=>{
 let r=rng(772);
 for(let i=0;i<90;i++){
  let x=r()*1550,y=82+r()*72,a=r()*167+21;
  for(let X of [x-1550,x,x+1550]){if(X+a<0||X-a>1550)continue;
   begin(X,y,0,1,.35);dot(0,0,a,grad(c.createRadialGradient(0,0,0,0,0,a),['#9cd5de22','#82aec800']));end()}
 }
});
const edgeTone=cache(800,450,()=>{
 box(0,0,800,450,grad(c.createRadialGradient(409,238,182,409,238,473),['#04101d00','#010c1910','#020c2359']));
 box(0,0,800,69,V(0,69,'#02142887','#07152300'))
});
const rail=cache(470,133,()=>{
 line([0,91,58,91,71,78,340,78,434,92,470,92],'#0b1b2a',12);
 box(0,95,470,31,'#050e1d');box(66,69,284,4,'#344450');
 for(let i=0;i<3;i++){
 let x=i*211;box(x,15,35,112,'#07101a');box(x+6,18,3,95,'#263440');
 box(x-5,4,45,25,'#051321');box(x,8,35,6,'#416277');box(x+3,14,30,6,'#e68632');halo(x+18,16,35,'#ff5510',.7,14)
 }
 rope(16,33,227,33,112,'#040d17',5);rope(227,33,438,33,62,'#040c14',7)
});
function nearView(){
 begin();fade(S.boss?.44:.85);
 for(let j=0;j<2;j++){let x=mod(640+j*1540-cam*1.42,3080)-472;if(x<1600)img(rail,x,815+j*19)}
 end();img(edgeTone,0,0,1600,900)
}
function wetLight(){
 let u=1003-cam*.012+cam;
 if(ground(u)&&!(u>EDGE&&u<EDGE+LEN&&S.bridge<1)){
  halo(u,F,207,'#ff9231',.37*(1-cold),11);
  for(let j=0;j<14;j++)box(u-162+mod(j*39+T*11,257),F+sin(T*4+j)*6,14+j*3,1,'#ffdb9582')
 }
 if(p.g){
  halo(p.x-p.face*62,p.y+5,114,'#0071ce',p.dash?.96:.45,8);
  halo(p.x+p.face*57,p.y+5,98,'#ff6a16',p.kick*.61,8)
 }
 if(S.boss&&S.lines<2){let u=S.lines?RIGHT:LEFT;
 halo(u,F+3,146,'#ffa234',.6,10);halo(u,F+18,49,'#ea7323',.49,28)}
 for(let j=0;j<62;j++){
  let q=mod(T*3.12+j*.274,1),x=cam+mod(j*j*15.066+197*j-cam,1600);
  if(ground(x)&&q<.6&&!(x>EDGE&&x<EDGE+LEN&&S.bridge<1)){
   let y=F-4+mod(17*j,14);line([x-4*q,y-6*q,x,y,x+8*q,y-3*q],'#c0fbff72',1.35)
  }
 }
}


// 回声岬。岩脉和灯塔在装载时分别生成，低云、海鸟和扫光按游戏时间运动。
function escarpment(points,seed,colors,detail){
 const random=rng(seed),edge=[points[0],points[1]];
 function divide(x,y,u,v){
  if(u-x<5){edge.push(u,v);return}
  let q=.38+random()*.24,a=mix(x,u,q),b=mix(y,v,q)+(random()-.5)*Math.pow(u-x,.74)*.94;
  divide(x,y,a,b);divide(a,b,u,v)
 }
 for(let i=2;i<points.length;i+=2)divide(...points.slice(i-2,i+2));
 let fin=edge[edge.length-2];
 poly([...edge,fin,588,edge[0],588],V(241,330,...colors));
 begin();c.clip();
 for(let i=2;i<edge.length;i+=4){
  let x=edge[i],y=edge[i+1],w=2+random()*33,h=10+random()**2*165,dir=x<980?1:-1;
  let k=h*(random()*.62+.25)*dir;
  poly([x,y-3,x+w,y-2,x+w*.7-k*.4,y+h*.57,x-k,y+h,x-k*.28,y+h*.41],random()<.38?'#ffe4b12b':'#0e234523');
  if(detail&&random()<.6){
   for(let j=0;j<7;j++){
    let u=x-random()*39,v=y+6+random()**2*46;
    line([u,v,u-random()*20,v+random()*42],random()<.65?'#b4d5e633':'#101a3259',.4+random()*2)
   }
  }
 }
 end();line(edge,'#ffc89369',1.55)
}
const mountains=cache(2260,590,()=>{
 escarpment([0,308,140,277,248,309,336,282,416,322,477,291,572,344,623,327,810,412,959,460,1077,431,1268,401,1393,372,1511,335,1598,279,1650,295,1754,233,1930,285,2030,257,2260,315],851,['#728099','#af9494','#ffd69a'],false);
 escarpment([0,289,171,356,234,338,329,396,427,354,490,378,567,372,607,405,677,387,953,485,1202,472,1336,445,1414,402,1511,419,1756,323,1872,315,1970,356,2131,290,2260,327],121,['#29445e','#6e7e91','#f7c298'],true);
 box(0,418,2260,151,V(418,151,'#ffdfba00','#ffd6aa99','#718aab33'))
});
const headland=cache(830,570,()=>{
 escarpment([0,553,79,500,104,486,160,419,226,406,253,372,302,350,373,353,433,396,525,405,569,416,690,483,778,519,830,560],397,['#354760','#334961','#8796aa'],true);
 const R=rng(110);for(let i=0;i<80;i++){let x=155+R()*348,y=387+abs(x-340)*.39+R()*38;box(x,y,R()*6+1,2,R()>.62?'#ffc382':'#ffe7ba71')}
 // 山脊上的挡浪墙、检修步道与电缆承台
 poly([203,357,247,347,411,345,481,378,516,392,433,429,309,393,196,415],V(345,79,'#29394c','#42546b','#45526900'));
 for(let i=0;i<23;i++){let x=238+i*8,y=352+R()*8;
  poly([x,y,x+6,y,x-12-R()*19,y+13+R()*42],i%4?'#14263b44':'#ffd3a838')}
 box(253,342,163,12,'#30394c');box(253,345,149,2,'#897877');
 begin(330,198);
 let dark='#22364d',warm='#ffcd86';
 box(-68,150,141,7,dark);box(-46,139,80,13,'#637688');
 for(let i of [-1,1]){
  begin(i*39,141,0,i,1);box(0,-19,33,25,'#394c63');box(0,-22,32,4,'#824538');
  poly([-3,-22,11,-30,22,-30,37,-22],'#29394a');box(5,-15,6,10,warm);box(16,-15,3,10,warm);end()
 }
 for(let i=0;i<5;i++){
  let w=13+i*2,y=24+i*24;
  let col=i%2?['#f3a170','#ad5444','#773e43','#394058']:['#ffedbd','#d3c0a6','#89949f','#455571'];
  poly([-w,y,w,y,w+2,y+25,-w-2,y+25],H(-w,w*2,...col));
  box(3,y+6,4,9,dark);box(3,y+7,2,6,warm)
 }
 for(let i of [20,140]){
  box(-26,i,52,6,dark);box(-27,i,35,1,warm)
 }
 box(-16,-17,32,37,dark);box(-14,-14,28,26,H(-14,28,'#ff973c','#fffacf','#ffa64d'));
 for(let i=-1;i<=1;i++)box(i*11,-15,2,29,dark);
 box(-21,-19,42,4,dark);poly([-20,-19,-6,-29,5,-29,20,-19],H(-20,40,'#d8734a','#5e4151','#25364c'));
 box(-1,-47,2,20,dark);dot(0,-47,2.2,'#ffa562');
 for(let i=-25;i<27;i+=6)box(i,6,1.7,15,dark);
 line([-26,5,26,5],dark,2);line([-26,12,26,12],dark,1.3);
 for(let j=0;j<2;j++){
  let x=77+26*j,y=61+34*j;box(x,y,2.4,111-j*19,dark);
  box(x-6,y+9,15,2,dark);rope(x,y+10,x+84,205,29,dark,1.3);
  dot(x+1,y,2.2,'#ffa26b')
 }
 end()
});
function capeView(){
 img(mountains,-cam*.034,0);
 let dx=1240-cam*.061;
 begin();fade(.89-.26*cold);img(headland,dx-330,0);end();
 let a=T*.77-1.02,ray=sin(a),lamp=(1-cold*.65)*(.72+smooth(S.exit)*.27);
 begin(dx,198);fade(lamp);c.globalCompositeOperation='lighter';
 begin(0,0,.058*ray,ray<0?-1:1,1);
 let w=5+abs(ray)*680;
 poly([0,-4,w,-50,w,49,0,5],H(0,w,'#ffbf6261','#ffd48c22','#ffe8c000'));
 end();halo(0,0,49,'#ff8426',.75);halo(0,0,92+130*cos(a)**8,'#ffc568',.74,6);dot(0,0,6,'#fffae4');end();
 begin();fade(.28);repeat(mist,cam*.086+T*18,303);end();
 begin();fade(.77-.29*cold);
 for(let i=0;i<8;i++){
  let x=mod(749-i*43+T*52-cam*.09,2140)-129;
  let y=207+sin(.84*i)*19+sin(T*.9+i*.5)*11+i*3;
  let wing=Math.sin(T*5.6-i*.8)*(.27+.73*smooth(sin(.95*T+i*.7)))+.12;
  begin(x,y,-.12,.49+mod(i*.27,.65));
  for(let j of [-1,1]){begin(0,0,0,j,1);poly([-1,1,5,-3-4*wing,16,-2-10*wing,6,-1-3*wing,1,3],'#213249');end()}
  end()
 }
 end()
}
