// эффект переключения канала при уходе на другую страницу
const st = document.getElementById('static');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('nav a[href], .channel[href]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (reduced || !href || href.startsWith('#') || href.startsWith('http')) return;
    e.preventDefault();
    st.classList.add('on');
    setTimeout(() => { location.href = href; }, 240);
  });
});
