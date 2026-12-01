(function () {
    var st = document.getElementById('stage'), tl = document.getElementById('tl');
    st.addEventListener('pointermove', function (e) { var r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tl.style.transform = 'rotateX(' + (-y * 22) + 'deg) rotateY(' + (x * 28) + 'deg)' });
    st.addEventListener('pointerleave', function () { tl.style.transform = '' });
    document.querySelectorAll('.card').forEach(function (c) {
        c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = 'rotateX(' + (-y * 12) + 'deg) rotateY(' + (x * 12) + 'deg)' });
        c.addEventListener('pointerleave', function () { c.style.transform = '' })
    });
    var io = new IntersectionObserver(function (a) { a.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('on'); io.unobserve(i.target) } }) }, { threshold: .12 });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el) });
    var hero = document.querySelector('.hero');
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); hero.style.setProperty('--x', (e.clientX - r.left) + 'px'); hero.style.setProperty('--y', (e.clientY - r.top) + 'px') });
    st.addEventListener('pointermove', function (e) { var r = st.getBoundingClientRect(); st.style.setProperty('--mx', (e.clientX - r.left) / r.width - .5); st.style.setProperty('--my', (e.clientY - r.top) / r.height - .5) });
    document.querySelectorAll('.btn').forEach(function (b) { b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .28 - 2) + 'px)' }); b.addEventListener('pointerleave', function () { b.style.transform = '' }) });
    var bar = document.getElementById('bar'), hd = document.getElementById('hd');
    function sc() { var h = document.documentElement, p = h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1); bar.style.transform = 'scaleX(' + p + ')'; hd.classList.toggle('sc', h.scrollTop > 10) }
    addEventListener('scroll', sc, { passive: true }); sc();
    document.getElementById('f').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var n = document.getElementById('n').value.trim(), s = document.getElementById('s').value, m = document.getElementById('m').value.trim(), e = document.getElementById('e');
        if (!n || !s) { e.textContent = 'Preencha seu nome e escolha o tipo de serviço.'; return }
        e.textContent = '';
        var t = 'Olá, Maurício! Meu nome é ' + n + '.\nTenho interesse em: ' + s + '.' + (m ? '\nMensagem: ' + m : '');
        window.open('https://wa.me/5541997234743?text=' + encodeURIComponent(t), '_blank', 'noopener');
    });
})();