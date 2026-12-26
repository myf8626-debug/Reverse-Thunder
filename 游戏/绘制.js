'use strict';
const cv=document.querySelector('canvas'), main=cv.getContext('2d',{alpha:false});
let c=main, T=0,cam=0;
const PI=Math.PI,TAU=PI*2,{sin,cos,abs,min,max,sqrt,hypot,atan2,floor,pow}=Math;
const sat=x=>max(0,min(1,x)),clamp=(x,a,b)=>max(a,min(x,b)),mix=(a,b,t)=>a+(b-a)*t, smooth=t=>(t=sat(t),t*t*(3-2*t)),mod=(x,k)=>((x%k)+k)%k;
function rng(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}
function begin(x=0,y=0,r=0,w=1,h=w){c.save();c.translate(x,y);if(r)c.rotate(r);if(w!=1||h!=1)c.scale(w,h)}
function end(){c.restore()}
function fade(k){c.globalAlpha*=sat(k)}
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function line(a,f,w=1,close=false){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);if(close)c.closePath();c.strokeStyle=f;c.lineWidth=w;c.stroke()}
function poly(a,f,s,w=1){c.beginPath();c.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function oval(x,y,r,h,f,s,w=1){c.beginPath();c.ellipse(x,y,r,h,0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function dot(x,y,r,f,s,w){oval(x,y,r,r,f,s,w)}
function arc(x,y,r,a,b,col,w){c.beginPath();c.arc(x,y,r,a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function rope(x,y,u,v,h,col,w=2){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,(y+v)/2+h,u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
function grad(g,colors){colors.forEach((z,i)=>Array.isArray(z)?g.addColorStop(...z):g.addColorStop(i/(colors.length-1),z));return g}
function V(y,h,...colors){return grad(c.createLinearGradient(0,y,0,y+h),colors)}
function H(x,w,...colors){return grad(c.createLinearGradient(x,0,x+w,0),colors)}
// 发光纹理只做一次，循环绘制时按需缩放。
const lights=new Map();
function halo(x,y,r,col,k=1,h=r){
 if(r<.25||k<.01||h<=0)return;
 let im=lights.get(col);
 if(!im){
 im=cache(144,144,()=>box(0,0,144,144,grad(c.createRadialGradient(72,72,0,72,72,72),[col,[.32,col+'61'],col+'00'])));
 lights.set(col,im)
 }
 let op=c.globalCompositeOperation,alpha=c.globalAlpha;
 c.globalAlpha=alpha*sat(k);c.globalCompositeOperation="lighter";
 img(im,x-r,y-h,2*r,2*h);c.globalCompositeOperation=op;c.globalAlpha=alpha
}
// 给离屏材质添加定向擦痕和局部金属蚀斑，保留原有透明轮廓。
function weather(w,h,n,seed=704){
 let r=rng(seed);begin();c.globalCompositeOperation='source-atop';
 box(0,0,w,h,grad(c.createLinearGradient(0,0,w*.46,h),['#ffde9448','#fffdf405','#06336225','#020b1a86']));
 for(let i=0;i<n;i++){
 let x=r()*w,y=r()*h,l=(.9+r()**5*19),a=r()*.53;
 line([x,y,x-l,y+l*.42],i%5?'#010b1c38':'#ffedbb65',.3+a);
 if(i%6===0)line([x,y+1,x-l,y+1+l*.42],'#b4ddff40',.55)
 }
 end()
}
function label(s,x,y,z,f='#edfaff',weight=700,align='left',font='"Bahnschrift","Microsoft YaHei",sans-serif'){
c.fillStyle=f;c.font=weight+' '+z+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function cache(w,h,fn,k=1){let im=document.createElement('canvas'),old=c;im.width=Math.ceil(w*k);im.height=Math.ceil(h*k);c=im.getContext('2d');c.scale(k,k);fn();c=old;return im}
function img(a,x,y,w=a.width,h=a.height){c.drawImage(a,x,y,w,h)}
function repeat(im,dx,y,w=im.width,h=im.height){for(let x=-mod(dx,w);x<1600;x+=w)img(im,x,y,w,h)}
const ink='#08131f',cyan='#61f3ff',gold='#ffbb34',paper='#f3f3e0',alarm='#ff4a37';
function bolt(x,y,r=2){dot(x,y,r+.5,ink);dot(x-.4,y-.6,r*.68,'#98adba');line([x-r*.5,y+r*.32,x+r*.5,y-r*.32],ink,.7)}
function stripes(x,y,w,h,col=gold,d=22){begin(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();for(let i=-d-h;i<w+h;i+=d)poly([i,0,i+d*.5,0,i+d*.5-h*.62,h,i-h*.62,h],col);end()}
function gear(x,y,r,a,z=10,col='#8997a0'){begin(x,y,a);dot(0,0,r,ink,col,r*.1);for(let i=0;i<z;i++){c.rotate(TAU/z);box(-r*.1,-r*.91,r*.2,r*.41,col)}dot(0,0,r*.48,'#18283b',col,r*.1);bolt(0,0,r*.21);end()}
function br(x,y,w,h,d,col,k=2){for(let i of [-1,1])for(let j of [-1,1])line([x+i*(w-d),y+j*h,x+i*w,y+j*h,x+i*w,y+j*(h-d)],col,k)}

