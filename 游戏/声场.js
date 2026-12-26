'use strict';
// 所有声音均由包络、频率滑变、带限噪声与少量延迟在本地合成。
const hz=48000,samples={},voice=new Map();
let ac,out,rainNode,bus,offline=false,trace=null;
function make(id,len,build){
let r=rng(1953+Object.keys(samples).length*451),buf=new Float32Array(Math.ceil(len*hz));
function tone(at,d,f,to,amp,decay=5,color=0,rise=.003,waver=0){
let phase=0,start=Math.round(at*hz);
for(let j=0;j<d*hz&&start+j<buf.length;j++){
let t=j/hz,q=t/d;phase+=TAU/hz*(mix(to,f,(1-q)**3)+waver*sin(t*33));
let e=Math.min(1,t/rise)*Math.exp(-q*decay)*min(1,(1-q)*27);
buf[j+start]+=amp*e*(sin(phase)+color*(.47*sin(phase*2.014)+.22*sin(phase*3.96)+.12*sin(phase*7.2)))
}}
function hiss(at,d,lo,hi,amp,decay=5,rise=.001){
let a=0,b=0,k=1-Math.exp(-TAU*lo/hz),l=1-Math.exp(-TAU*hi/hz),start=Math.round(at*hz),norm=sqrt(1.7/l);
for(let j=0;j<d*hz&&j+start<buf.length;j++){
let v=r()*2-1;a+=(v-a)*k;b+=(v-b)*l;
let q=j/(d*hz);buf[j+start]+=(b-a)*norm*amp*min(1,j/(hz*rise))*Math.exp(-q*decay)*min(1,(1-q)*22)
}}
function metal(t,g,p=1){
hiss(t,.057,1350,11530,g*.65);for(let j of [517,1251,2288,3741])tone(t,.24,j*p*1.014,j*p,g*.17,8,.27)
}
function impact(at,g,rate=1){tone(at,.34,179*rate,39*rate,g*.66,6,.57);hiss(at,.39,70,822,g*.44,6);metal(at,g*.53,rate)}
build(tone,hiss,metal,impact,r);
for(let i=0;i<buf.length;i++)buf[i]=Math.tanh(buf[i]*1.15);
samples[id]=buf
}
make('rain',7,(t,n,m,h,r)=>{
n(0,7,2300,10730,.044,0,.3);n(0,7,90,513,.064,0,.27);
for(let i=0;i<157;i++){let x=r()*6.88;n(x,.057,1500,6410,r()*.044);t(x,.021,1800+r()*1600,1090,.009)}
n(.9,4,21,112,.093,2,.63);n(1.3,3.1,31,249,.042,4,.18)
});
make('gun',.31,(t,n,m,h)=>{t(0,.125,247,53,.23,5,.48);n(0,.087,260,3430,.21,6);n(.007,.15,329,830,.13);m(.062,.055,1.2)});
make('step',.34,(t,n,m,h)=>{h(0,.136,.84);m(.033,.062,.77);n(.054,.152,2523,8672,.049)});
make('land',.56,(t,n,m,h)=>{h(0,.39,.73);h(.041,.21);n(.06,.31,872,5164,.105)});
make('jump',.7,(t,n,m,h)=>{h(0,.25);t(.02,.44,128,631,.083,4,.67);n(.03,.59,1100,3720,.143,3,.05)});
make('servo',1.34,(t,n,m,h)=>{m(0,.33,.53);n(.03,1.16,850,2915,.18,3,.05);t(.09,1.09,311,116,.15,3,.7,.045,8)});
make('brake',.39,(t,n,m)=>{n(0,.34,1256,7320,.104);m(.1,.105,.78);t(0,.23,811,267,.033,5,.46)});
make('hit',.27,(t,n,m)=>{m(0,.17,1.53);n(.05,.15,412,960,.126)});
make('clank',.29,(t,n,m)=>{m(0,.152,.66);t(.003,.13,451,337,.091,8,.72)});
make('impact',.51,(t,n,m,h)=>{h(0,.35,.91);m(.022,.33,1.17);n(.031,.38,570,3193,.118)});
make('boom',1.14,(t,n,m,h)=>{h(0,.55,.68);n(0,.38,50,2309,.39,7);n(.03,1,21,277,.36);t(.02,.79,123,32,.22,6,.61);m(.16,.096)});
make('wolf',.97,(t,n,m,h)=>{h(0,.57);m(.036,.34,1.4);n(0,.57,440,6985,.27,5,.024);t(.03,.24,156,823,.147,1.2,.6,.025,21);t(.14,.62,841,241,.179,3,.8,.07,17);t(.13,.53,1670,376,.069,4,.2,.056,13);n(.1,.6,36,264,.33,5,.03);
for(let i=0;i<9;i++)n(i*.042,.023,4300,16000,.27)});
make('wings',1,(t,n,m,h)=>{m(0,.49);m(.084,.47,1.35);m(.156,.32,1.67);n(.044,.51,900,7650,.16,4,.046);t(.115,.33,2736,898,.084,3,.2,.025,66);t(.2,.46,3124,1670,.065,4,.4,.017,63);h(.133,.24)});
make('rocket',.74,(t,n,m,h)=>{h(0,.28,1.5);t(.02,.44,1460,118,.09,4,.42);n(.01,.66,470,4168,.208,4,.033)});
make('scan',.62,(t,n,m)=>{t(0,.32,401,708,.132);t(.24,.32,401,708,.109);m(.22,.1)});
make('lock',.84,(t,n,m,h)=>{m(0,.54,.93);h(.085,.45,1.55);m(.093,.38,1.6);t(.095,.48,1728,1708,.205,5,.37);t(.11,.35,870,866,.14)});
make('thunder',2.56,(t,n,m,h,r)=>{h(.028,.93,.56);n(0,.168,1400,16463,.69,6);n(.015,.71,250,5379,.52,6);n(.03,2.48,18,187,.61,4);t(0,1.1,165,36,.44,7,.9);for(let i=0;i<8;i++)n(r()*.39,.078,1300,7570,.37);n(.45,1.58,47,473,.23,4,.06)});
make('break',1.7,(t,n,m,h,r)=>{h(0,.9,.74);n(.02,.84,241,1243,.33);t(.04,.71,488,51,.21,4,.74);for(let i=0;i<17;i++)m(r()*.88,.27*r(),.43+r()*1.47)});
make('winch',3.5,(t,n,m,h)=>{t(.11,3.15,69,143,.16,.6,.98,.48,4);n(0,3.2,340,1162,.16,.65,.65);for(let i=0;i<21;i++){m(.42+i*.129,.146,.68);t(.42+i*.129,.08,111,77,.12)}});
make('stomp',1.36,(t,n,m,h)=>{h(0,.84,.56);h(.08,.44);t(.019,.82,77,29,.32,4,.63);n(.01,.84,39,393,.41);m(.09,.39,.3)});
make('charge',1.7,(t,n,m)=>{t(0,1.6,68,861,.23,.68,.61,1.32,3);n(0,1.58,640,3600,.12,0,1.57)});
make('beam',1.97,(t,n,m)=>{t(0,1.86,417,67,.21,1.36,1,.11,21);n(0,1.87,541,2851,.18,1,.11);t(.02,1.64,86,44,.2,1)});
make('arrival',2.8,(t,n,m,h)=>{n(0,2.6,22,274,.33,.34,1.29);t(0,2.6,149,44,.226,.46,1,.91,3);m(.63,.3,.39);m(1.5,.25,.61)});
make('hurt',.7,(t,n,m,h)=>{h(0,.64);t(.05,.56,319,89,.23,3,1);n(.02,.5,320,3463,.34)});
make('power',1.6,(t,n,m,h)=>{h(0,.48);t(.04,1.31,59,305,.224,3,.76,.15);n(.08,.75,541,5251,.19)});
make('ping',.55,(t,n,m)=>{m(0,.15);t(.01,.52,1231,1218,.118,6)});
make('horn',3.56,(t,n)=>{for(let a of [97.3,99,146,194.6,291.9])t(0,3.43,a*.92,a,a>150?.071:.159,1.38,.71,.29,.19);n(0,3.53,57,552,.134,2,.27)});
// 舱体传导的低频与码头两侧反射。将循环接缝重合一秒，避免雨声定期归零。
make('skid',.63,(t,n,m,h)=>{n(0,.45,513,7230,.254,4);t(.014,.31,1540,346,.063,5,.73);m(.074,.159,.71);h(.1,.33,.66)});
make('plate',1.29,(t,n,m,h)=>{h(0,.63,.42);n(.038,.93,43,341,.34);t(.04,.95,64,29,.33,4,.68);n(.12,.61,1550,7003,.137);m(.26,.24,.49)});
make('steam',1.08,(t,n,m)=>{n(0,.99,237,3816,.153,5,.044);n(.02,.71,2850,9794,.153,3,.11);m(.019,.17,.45)});
make('strain',1.54,(t,n,m)=>{t(0,1.33,91,30,.186,2,.85,.071,3);t(.01,1.09,330,56,.093,4,1,.14,7);n(.06,1.48,19,173,.21,4,.18);m(.38,.21,.44)});
make('prime',.82,(t,n,m)=>{t(0,.78,140,481,.122,1.17,.54,.54);m(.03,.133);n(.14,.46,571,2902,.075,1.3,.29)});
make('intercept',.49,(t,n,m,h)=>{t(0,.22,1738,291,.14,4,.66);n(0,.35,1742,11375,.224);h(.015,.34,1.24);m(.06,.23,1.67)});
make('plant',.39,(t,n,m,h)=>{m(0,.35,.74);h(.015,.21,1.22);t(.01,.25,591,168,.084,3,.28)});
make('drive',5,(t,n)=>{n(0,5,29,181,.115,.04,.28);t(0,5,43,43,.105,0,.9,.23,2.6);t(0,5,87,87,.04,0,.86,.16,2.1)});
for(let name of ['rain','drive']){
 let a=samples[name],n=a.length-hz;
 for(let i=0;i<hz;i++){let t=i/hz;a[i]=a[i]*sin(t*PI*.5)+a[n+i]*cos(t*PI*.5)}
 samples[name]=a.slice(0,n)
}
let echo,loops=[],thrust;
function wire(ctx,render=false){
 ac=ctx;offline=render;voice.clear();loops=[];
 bus=ac.createDynamicsCompressor();bus.threshold.value=-14;bus.knee.value=9;bus.ratio.value=6;bus.attack.value=.002;bus.release.value=.124;
 out=ac.createGain();out.gain.value=muted?0:.88;bus.connect(out).connect(ac.destination);
 echo=ac.createBiquadFilter();echo.type='lowpass';echo.frequency.value=3270;
 for(let [time,gain,w] of [[.071,.133,.65],[.126,.105,-.59],[.211,.059,.25]]){
 let d=ac.createDelay(.38),v=ac.createGain(),pan=ac.createStereoPanner();
 d.delayTime.value=time;v.gain.value=gain;pan.pan.value=w;echo.connect(d).connect(v).connect(pan).connect(bus)
 }
 rainNode=sound('rain',.81,0,-.46);sound('rain',.62,0,.53);sound('drive',.1,0,0)
}
function driveMix(){
 if(!ac||!thrust||S.n%12)return;
 let at=offline?T:ac.currentTime;
 let value=.066+(S.boss&&S.lines<2?.68:0)+abs(p.v)*.00046+(p.wolf<.38?.39:0)+(p.lift?.27:0);
 thrust.gain.setTargetAtTime(value,at,.091)
}
function sound(id,volume=1,when,pan){
 if(trace)trace.push([S.n,id]);if(!ac)return;
 let at=when??(offline?T:ac.currentTime),src=ac.createBufferSource(),g=ac.createGain();
 if(!voice.has(id)){let a=samples[id],b=ac.createBuffer(1,a.length,hz);b.copyToChannel(a,0);voice.set(id,b)}
 let back=['thunder','stomp','plate','strain','arrival','break','impact','horn','clank','steam'].includes(id);
 let where=back?(id==='thunder'&&flash?flash.x:id==='horn'?shipX()+cam+206:id==='plate'?S.quakeX:CENTER):p.x;
 let loc=ac.createStereoPanner();loc.pan.value=pan??(id==='lock'||id==='scan'?0:clamp((where-cam-800)/1150,-.71,.71));
 if(['gun','step','impact','clank','rocket'].includes(id))src.playbackRate.value=1+.066*sin(S.n*13.9);
 if(id==='gun')volume*=.72;
 if(id==='step')volume*=.81;
 src.buffer=voice.get(id);src.loop=id==='rain'||id==='drive';if(src.loop)loops.push(src);
 if(id==='drive')thrust=g;
 g.gain.value=volume;src.connect(g).connect(loc).connect(bus);
 if(!src.loop&&id!=='step'&&id!=='lock')loc.connect(echo);
 src.start(at,id==='rain'&&pan>0?2.483:0);return src
}
function silenceOld(){
 if(ac&&!offline){out.disconnect();for(let s of loops)s.stop();wire(ac)}
}
function unlock(){
if(!ac)wire(new AudioContext({sampleRate:hz,latencyHint:'interactive'}));if(!offline)ac.resume()
}
function controlSound(){
if(ac&&!offline){out.gain.setTargetAtTime(muted?0:.89,ac.currentTime,.009);if(paused)ac.suspend();else ac.resume()}
}

make('sickle',1.02,(t,n,m,h)=>{m(0,.27,1.33);m(.062,.26,1.57);t(.04,.42,346,1887,.084,2,.5,.102);n(.07,.38,1071,8826,.19,3,.09);t(.16,.58,1738,233,.115,4,.64,.024);n(.25,.53,300,1281,.32,5,.032);h(.26,.29,1.23)});
make('slice',.68,(t,n,m,h)=>{m(.006,.38,2.12);t(0,.38,2924,790,.109,5);n(.012,.32,1366,11523,.23);t(.04,.59,470,461,.083,4,.42)});
make('whale',1.8,(t,n,m,h)=>{h(0,.33,.61);n(.01,.82,1500,7720,.073,1,.34);for(let j of [1,2.01,3.02]){t(.02,1.63,116*j,264*j,.126/j,1.66,.19,.23,5);t(.59,1.13,262*j,127*j,.106/j,2,.36,.21,4)}for(let i=0;i<6;i++)t(.038+i*.064,.78,598+i*223,609+i*223,.057,5,.22)});
make('parry',1.2,(t,n,m,h)=>{h(0,.63,.77);m(.013,.39,1.29);n(.045,.44,329,4690,.29);for(let x of [391,587,784,1174])t(.047,.94,x*1.04,x,.076,3,.19)});
