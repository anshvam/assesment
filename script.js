const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("on")}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(x=>observer.observe(x));
