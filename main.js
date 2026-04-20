// 스크롤 reveal 애니메이션
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.15 }
);

document.querySelectorAll('.card, .curriculum-item, .target-item, .cta-box, .section h2, .section-desc')
  .forEach(el => { el.classList.add('reveal'); observer.observe(el); });

// 네비게이션 스크롤 효과
window.addEventListener('scroll', () => {
  document.querySelector('.nav').style.background =
    window.scrollY > 40 ? 'rgba(15,14,23,0.97)' : 'rgba(15,14,23,0.85)';
});
