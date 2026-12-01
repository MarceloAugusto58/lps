const d=document.getElementById('dock');addEventListener('scroll',()=>d.classList.toggle('on',scrollY>innerHeight*.8),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv,.svc').forEach(el=>io.observe(el));
