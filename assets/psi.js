(function(){
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var rw=document.querySelector('.rw');
if(rw&&!rm){var w=JSON.parse(rw.getAttribute('data-w')),i=0;setInterval(function(){rw.classList.add('out');setTimeout(function(){i=(i+1)%w.length;rw.textContent=w[i];rw.classList.remove('out')},320)},2800)}
document.querySelectorAll('.card').forEach(function(c){
 function mv(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}
 c.addEventListener('pointermove',mv);
 c.addEventListener('pointerdown',function(e){mv(e);c.classList.add('on');setTimeout(function(){c.classList.remove('on')},900)})});
var fr=document.querySelector('.bandimg .fr');
if(fr&&!rm){var tk=0;function u(){tk=0;var r=fr.parentNode.getBoundingClientRect(),h=innerHeight;var p=Math.min(1,Math.max(0,(h-r.top)/(h*.8)));fr.style.setProperty('--p',p.toFixed(3))}
 function q(){if(!tk)tk=requestAnimationFrame(u)}
 addEventListener('scroll',q,{passive:true});addEventListener('resize',q);u()}
var cv=document.querySelector('.fx');if(!cv)return;
var gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
if(!gl){cv.remove();return}
function hx(n){var s=getComputedStyle(document.documentElement).getPropertyValue(n).trim().replace('#','');return [parseInt(s.substr(0,2),16)/255,parseInt(s.substr(2,2),16)/255,parseInt(s.substr(4,2),16)/255]}
function sh(t,src){var o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o}
var vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
var fs='precision mediump float;uniform vec2 r;uniform float t;uniform vec3 a,b,c;void main(){vec2 p=gl_FragCoord.xy/r;p.x*=r.x/r.y;vec2 q=p*1.5;for(int i=0;i<3;i++){q+=.35*vec2(sin(q.y*1.7+t*.15+float(i)),cos(q.x*1.5-t*.12+float(i)*1.3));}float n=.5+.5*sin(q.x*1.2+q.y*.9);vec3 col=mix(a,b,smoothstep(.15,.85,n));float g=smoothstep(.55,1.,.5+.5*sin(q.x*.8-q.y*1.1+t*.1));col=mix(col,c,g*.6);gl_FragColor=vec4(col,1.);}';
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.remove();return}
gl.useProgram(pr);
var bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
var U=function(n){return gl.getUniformLocation(pr,n)};
gl.uniform3fv(U('a'),hx('--bg'));gl.uniform3fv(U('b'),hx('--surface'));gl.uniform3fv(U('c'),hx('--glow'));
function size(){var s=.5;cv.width=Math.max(2,Math.round(cv.clientWidth*s));cv.height=Math.max(2,Math.round(cv.clientHeight*s));gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U('r'),cv.width,cv.height)}
size();addEventListener('resize',size);
function draw(t){gl.uniform1f(U('t'),t);gl.drawArrays(gl.TRIANGLES,0,3)}
draw(3);
if(rm)return;
var vis=true,last=0;
if('IntersectionObserver' in window){new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv)}
function loop(ts){requestAnimationFrame(loop);if(!vis||document.hidden||ts-last<33)return;last=ts;draw(ts/1000)}
requestAnimationFrame(loop);
})();
