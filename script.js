/* ===== CONFIGURAÇÃO: troque pelos dados do cliente ===== */
const CONFIG = {
  whatsapp: '5500000000000',                 // DDI + DDD + número, só dígitos
  instagram: 'https://instagram.com/SEU_USUARIO'
};

const RES = [
  ['Pintura interna', 'Salas, quartos, cozinhas e banheiros.'],
  ['Fachadas e áreas externas', 'Tinta resistente a sol e chuva.'],
  ['Massa corrida e acrílica', 'Parede nivelada e pronta para pintar.'],
  ['Textura e grafiato', 'Acabamentos que dão personalidade.'],
  ['Portas, janelas e madeiras', 'Verniz, esmalte e stain.'],
  ['Portões e grades', 'Proteção contra ferrugem.'],
  ['Forro, gesso e drywall', 'Reparo, lixa e pintura de teto.']
];
const COM = [
  ['Lojas e escritórios', 'Pintura rápida, com horário combinado.'],
  ['Galpões e pisos', 'Epóxi e tinta de demarcação.'],
  ['Condomínios e prédios', 'Fachadas, halls e garagens.'],
  ['Impermeabilização', 'Lajes, paredes e áreas com infiltração.'],
  ['Retoques e manutenção', 'Renovação sem parar a operação.'],
  ['Obras novas', 'Entrega para construtoras e reformas.']
];
const COLORS = [['Gelo', '#F2F0EA'], ['Areia', '#D9CBB2'], ['Concreto', '#A8AAA9'], ['Azul sereno', '#7FA3C7'], ['Sálvia', '#A9B79A'], ['Terracota', '#C47A5A'], ['Mel', '#E3B857'], ['Grafite', '#3E4247']];
const FAQ = [
  ['Como é feito o orçamento?', 'Combinamos uma visita para medir e ver o estado das paredes. Depois você recebe o valor, o prazo e o que está incluso, por escrito.'],
  ['Vocês fornecem a tinta?', 'Podemos fornecer ou usar a tinta que você já escolheu. Indicamos a linha certa para cada superfície.'],
  ['Preciso tirar os móveis?', 'Não é preciso esvaziar o local. Movemos e protegemos o que for necessário com lona e fita.'],
  ['Quanto tempo leva uma pintura?', 'Depende do tamanho, do estado das paredes e da tinta. O prazo vem no orçamento, depois da visita.'],
  ['Atendem empresas e condomínios?', 'Sim. Em locais comerciais combinamos horários que atrapalhem o mínimo o funcionamento.']
];

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const wa = `https://wa.me/${CONFIG.whatsapp}`;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

['fbWa', 'ctaWa', 'ftWa'].forEach(id => $('#' + id).href = wa);
['fbIg', 'ftIg'].forEach(id => $('#' + id).href = CONFIG.instagram);

/* Conteúdo */
const all = [...RES, ...COM];
$('#svc').innerHTML = all.map(([t, d]) => `<div class="sc rv tilt"><b>${t}</b><span>${d}</span></div>`).join('');
$('#chips').innerHTML = all.map(([t]) => `<label><input type="checkbox" name="servico" value="${t}"><span>${t}</span></label>`).join('');
$('#faq').innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const belt = all.map(([t]) => `<span>${t}</span>`).join('');
$('#belt').innerHTML = belt + belt;
$('#swatches').innerHTML = COLORS.map(([n, c], i) => `<button class="sw${i === 1 ? ' on' : ''}" style="background:${c}" data-c="${c}" data-n="${n}" aria-label="${n}"></button>`).join('');

/* Logo em 3D: camadas empilhadas */
const l3 = $('#logo3d');
for (let i = 0; i < 9; i++) {
  const s = document.createElement('i');
  s.style.cssText = `-webkit-mask:url(assets/mark.png) center/contain no-repeat;mask:url(assets/mark.png) center/contain no-repeat;transform:translateZ(${-i * 3}px)`;
  if (i === 0) s.style.background = '#000';
  l3.prepend(s);
}
l3.lastChild.style.transform = 'translateZ(0)';

/* Entrada depois da abertura com o logo */
setTimeout(() => document.body.classList.add('go'), still ? 0 : 1900);

/* Menu */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 30), { passive: true });
$$('.nav nav a').forEach(a => a.addEventListener('click', () => $('#mn').checked = false));

/* Inclinação 3D com mouse */
const tilt = (el, max, scene) => el.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || still) return;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  const t = scene ? el.firstElementChild : el;
  t.style.setProperty('--ry', (x * max).toFixed(1) + 'deg');
  t.style.setProperty('--rx', (-y * max).toFixed(1) + 'deg');
}), reset = (el, scene) => el.addEventListener('pointerleave', () => {
  const t = scene ? el.firstElementChild : el;
  t.style.removeProperty('--rx'); t.style.removeProperty('--ry');
});
$$('.tilt').forEach(el => { tilt(el, 10); reset(el); });
tilt($('#scene'), 26, true); reset($('#scene'), true);

/* Entrada suave ao rolar */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 });
$$('.rv').forEach(el => io.observe(el));

/* Simulador de cor: o rolo pinta a parede */
const wall = $('#wall'), room = $('#room');
let painting = false;
$$('.sw').forEach(b => b.addEventListener('click', () => {
  if (painting || b.classList.contains('on')) return;
  $$('.sw').forEach(o => o.classList.toggle('on', o === b));
  $('#pick').textContent = b.dataset.n;
  const layer = document.createElement('i');
  layer.style.background = b.dataset.c; wall.appendChild(layer);
  painting = true; room.classList.add('painting');
  const end = () => {
    wall.style.setProperty('--c', b.dataset.c); $$('i', wall).forEach(x => x.remove());
    room.classList.remove('painting'); wall.classList.remove('wet'); void wall.offsetWidth; wall.classList.add('wet'); painting = false;
  };
  if (still) return end();
  const h = e => { if (e.target !== room) return; room.removeEventListener('animationend', h); end(); };
  room.addEventListener('animationend', h);
}));

/* Barra de progresso */
addEventListener('scroll', () => document.documentElement.style.setProperty('--sp', (scrollY / (document.documentElement.scrollHeight - innerHeight || 1)).toFixed(3)), { passive: true });

/* Galeria 3D (coverflow) */
const cf = $('#cf'), figs = $$('figure', cf);
let idx = 0, timer;
const flow = () => {
  const mid = cf.scrollLeft + cf.clientWidth / 2;
  let best = 0, dist = Infinity;
  figs.forEach((f, i) => {
    const o = (f.offsetLeft + f.offsetWidth / 2 - mid) / f.offsetWidth;
    f.style.setProperty('--o', Math.max(-1.6, Math.min(1.6, o)).toFixed(2));
    f.style.setProperty('--a', Math.min(1, Math.abs(o)).toFixed(2));
    if (Math.abs(o) < dist) { dist = Math.abs(o); best = i; }
  });
  idx = best;
};
const goTo = i => { idx = (i + figs.length) % figs.length; const f = figs[idx]; cf.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - cf.clientWidth / 2, behavior: 'smooth' }); };
cf.addEventListener('scroll', () => requestAnimationFrame(flow), { passive: true });
const restart = () => { clearInterval(timer); if (!still) timer = setInterval(() => goTo(idx + 1), 5000); };
$('#prev').onclick = () => { goTo(idx - 1); restart(); };
$('#next').onclick = () => { goTo(idx + 1); restart(); };
cf.addEventListener('keydown', e => { if (e.key === 'ArrowRight') goTo(idx + 1); if (e.key === 'ArrowLeft') goTo(idx - 1); });
let down = false, sx = 0, sl = 0;
cf.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = cf.scrollLeft; cf.classList.add('drag'); });
addEventListener('pointermove', e => { if (down) cf.scrollLeft = sl - (e.clientX - sx); });
addEventListener('pointerup', () => { if (!down) return; down = false; cf.classList.remove('drag'); goTo(idx); });
cf.addEventListener('mouseenter', () => clearInterval(timer)); cf.addEventListener('mouseleave', restart);
addEventListener('load', () => { goTo(0); flow(); }); addEventListener('resize', flow);
flow(); restart();

/* FAQ: abre um por vez */
$$('#faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('#faq details').forEach(o => o !== d && (o.open = false)); }));

/* Tipo: clicar de novo desmarca */
$$('input[name=tipo]').forEach(r => r.addEventListener('click', () => {
  if (r.dataset.was === '1') { r.checked = false; r.dataset.was = ''; }
  else { $$('input[name=tipo]').forEach(o => o.dataset.was = ''); if (r.checked) r.dataset.was = '1'; }
}));

/* Envio para o WhatsApp */
const field = $('#nome').closest('.field');
$('#nome').addEventListener('input', () => field.classList.remove('bad'));
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const nome = $('#nome').value.trim();
  if (!nome) { field.classList.add('bad'); $('#nome').focus(); return; }
  const tipo = ($('input[name=tipo]:checked') || {}).value;
  const sv = $$('input[name=servico]:checked').map(i => i.value), msg = $('#msg').value.trim();
  const l = ['*Novo pedido de orçamento*', `Nome: ${nome}`];
  if (tipo) l.push(`Tipo: Pintura ${tipo.toLowerCase()}`);
  if (sv.length) l.push(`Serviços: ${sv.join(', ')}`);
  if (msg) l.push(`Mensagem: ${msg}`);
  $('#send').textContent = 'Abrindo o WhatsApp...';
  $('#ok').textContent = 'Pronto! Falta só tocar em enviar no WhatsApp.';
  window.open(`${wa}?text=${encodeURIComponent(l.join('\n'))}`, '_blank', 'noopener');
  setTimeout(() => $('#send').textContent = 'Enviar pelo WhatsApp', 2500);
});
