(()=>{
const root=document.getElementById('hero-art');
root.innerHTML='<img src="assets/hero.webp" alt="Golden hand holding a chrome wireframe sphere"><canvas width="640" height="640" aria-hidden="true"></canvas>';
const c=root.querySelector('canvas').getContext('2d'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let mode=0, visible=false, seen=false, frame, last=0;
const {sin,cos,PI}=Math;
function draw(ms){
 if(!visible||!mode)return;
 if(!motion.matches)frame=requestAnimationFrame(draw);
 if(ms && ms-last<33)return;
 last=ms;
 const t=ms*.0003, pts=[];
 c.clearRect(0,0,640,640);
 const n=mode===1?2400:1600;
 for(let i=0;i<n;i++){
  let a=i/n*2*PI,x,y,z;
  if(mode===1){
   let h=2*i/n-1,b=i*2.399963;
   let r=Math.sqrt(1-h*h)*(260+23*cos(8*h+t*3+3*b));
   x=r*cos(b);y=h*277;z=r*sin(b);
  }else{
   const b=2*PI*(i%20)/20;
   a=Math.floor(i/20)/80*2*PI;
   let r=180+59*cos(3*a)+50*cos(b);
   x=r*cos(2*a);y=r*sin(2*a);z=90*sin(3*a)+50*sin(b);
  }
  let u=x*cos(t)+z*sin(t),v=z*cos(t)-x*sin(t);
  pts.push([320+u,320+y*.87-v*.49,y*.49+v*.87,i]);
 }
 const indexed=pts.slice();
 for(let [x,y,z,i] of pts.sort((a,b)=>a[2]-b[2])){
  const gold=mode===1,light=Math.min(98,54+z*.13+12*sin(i*.04+t));
  c.fillStyle=c.strokeStyle='hsl('+(gold?'39 86% ':'202 16% ')+light+'%)';
  if(gold){c.beginPath();c.arc(x,y,3.3+z*.007,0,2*PI);c.fill()}
  else{c.lineWidth=1.6+z*.004;c.beginPath();for(let j of [(i+20)%n,i%20===19?i-19:i+1]){c.moveTo(x,y);c.lineTo(...indexed[j].slice(0,2))}c.stroke()}
 }
}
new IntersectionObserver(([entry])=>{
 cancelAnimationFrame(frame);visible=entry.isIntersecting;
 if(visible){seen=true;draw(0)}
 else if(seen&&entry.boundingClientRect.bottom<=0){
  seen=false;mode=(mode+1)%3;root.classList.toggle('changed',mode!==0);
  root.querySelector('img').alt='Golden hand holding a '+['chrome wireframe sphere','gold particle sculpture','silver wireframe knot'][mode]
 }
}).observe(root);
motion.addEventListener('change',()=>{cancelAnimationFrame(frame);draw(0)});
})();
