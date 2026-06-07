
window.addEventListener('scroll',()=>{
document.querySelectorAll('.project-card,.gallery-card,.stat-card').forEach(card=>{
card.style.transform='translateY(0px)';
});
});
