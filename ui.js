// Partes que se repetem em todas as telas: ícones, menu lateral, cabeçalho, faixa da data e aviso rápido.
// Abrir uma tela com ?print na URL deixa ela no tamanho exato usado nos prints da apresentação.
if (location.search.indexOf('print') !== -1) document.documentElement.classList.add('print');

const ICONES = {
  painel: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  eventos: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  retirada: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  parceiros: '<path d="M3 16V7h11v9M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  fechamento: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
  equipe: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.8 2.6 2.6 3 5.2"/>',
  cardapio: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  relatorios: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  seta: '<path d="M6 9l6 6 6-6"/>',
  sino: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  mais: '<path d="M12 5v14M5 12h14"/>',
  compartilhar: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  enviar: '<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
  alerta: '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.5"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  computador: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  celular: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  baixar: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  direita: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  dinheiro: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  busca: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  microfone: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  tendencia: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  grafico: '<path d="M3 17l5-5 4 3 5-7 4 4"/>',
  filtro: '<path d="M4 5h16l-6 8v5l-4 2v-7z"/>',
  ajuste: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  pontos3: '<circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/>',
  fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
  sair: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
  editar: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  maquininha: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><rect x="8.5" y="5" width="7" height="5" rx="1"/><path d="M9 14h.01M12 14h.01M15 14h.01M9 17h.01M12 17h.01M15 17h.01"/>',
  pix: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M8 12h8"/>',
};
function icone(nome) {
  return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + ICONES[nome] + '</svg>';
}
document.querySelectorAll('i[data-i]').forEach(el => { el.outerHTML = icone(el.dataset.i); });

// Menu lateral: [id, nome, endereço]. Sem endereço = "em breve" nesta demonstração.
const MENU = [
  'Antes do evento',
  ['eventos', 'Eventos', 'eventos.html'],
  ['cardapio', 'Cardápio', 'cardapio.html'],
  'Durante',
  ['painel', 'Painel', 'painel.html'],
  ['retirada', 'Retirada', 'retirada.html'],
  'Depois',
  ['fechamento', 'Fechamento', 'fechamento.html'],
  ['parceiros', 'Parceiros', 'parceiros.html'],
  ['equipe', 'Equipe', 'equipe.html'],
  ['relatorios', 'Relatório', 'relatorio.html'],
];
const MENU_BAIXO = [
  ['celular', 'No celular', 'celular-app.html'],
];
const LOGO = '<a class="logo" href="index.html"><div class="logo-mark"><span style="height:7px"></span><span style="height:11px"></span><span style="height:16px"></span></div><div class="logo-name">Tauil System<small>Bar e food trucks</small></div></a>';
const itemMenu = ativo => item => { if (typeof item === 'string') return '<div class="nav-grupo">' + item + '</div>'; const [id, nome, href] = item; return href
  ? '<a class="nav' + (id === ativo ? ' on' : '') + '" href="' + href + '">' + icone(id) + nome + '</a>'
  : '<div class="nav off" data-acao="breve">' + icone(id) + nome + '<span class="soon">EM BREVE</span></div>'; };

const lado = document.getElementById('side');
if (lado) {
  const ativo = lado.dataset.on;
  lado.className = 'side';
  lado.innerHTML = LOGO + MENU.map(itemMenu(ativo)).join('') + '<div class="side-sep"></div>' + MENU_BAIXO.map(itemMenu(ativo)).join('') +
    '<div class="side-foot"><div class="side-nota">Demonstração com dados de exemplo. <button data-acao="restaurar">Recomeçar</button></div>' +
    '<a class="sair" href="index.html">' + icone('sair') + 'Sair</a></div>';

  const aviso = document.createElement('div');
  aviso.className = 'aviso-celular';
  aviso.innerHTML = icone('computador') + 'Esta é a tela do computador.<a href="celular-app.html">Ver a do celular</a>';
  document.body.prepend(aviso);
}

// Cabeçalho: saudação à esquerda; troca de fundo, nova retirada, pessoa e busca à direita.
const topo = document.getElementById('top');
if (topo) {
  topo.className = 'cabeca';
  const sub = topo.dataset.sub || '';
  topo.innerHTML =
    '<div class="cabeca-txt"><h1 class="saudacao">' + topo.dataset.titulo + '</h1>' +
    '<div class="saudacao-sub"><span class="chip live" data-chip-noite>AO VIVO</span><span class="chip demo">DADOS DE EXEMPLO</span>' + (sub ? '<span data-sub-noite>' + sub + '</span>' : '') + '</div></div>' +
    '<div class="cabeca-dir"><span data-fundo-troca></span><span class="sino-caixa" data-sino></span>' +
    '<button class="redondo" data-acao="nova-retirada" aria-label="Nova retirada" title="Nova retirada">' + icone('mais') + '</button>' +
    '<div class="pessoa"><div class="avatar">T</div><div><b>Tauil</b><span>Dono da operação</span></div></div>' +
    '<label class="busca">' + icone('busca') + '<input type="search" placeholder="Buscar no evento" aria-label="Buscar no evento" data-busca></label></div>';
}

// Faixa abaixo do cabeçalho: data do evento, as ações da tela, outros eventos e a pergunta.
const faixa = document.getElementById('faixa');
if (faixa) {
  faixa.classList.add('faixa');
  faixa.insertAdjacentHTML('afterbegin', '<div class="data"><div class="data-dia">22</div><div class="data-txt">Sábado,<span>Evento de exemplo</span></div></div><div class="faixa-sep"></div>');
  faixa.insertAdjacentHTML('beforeend', '<a class="redondo" href="eventos.html" aria-label="Outros eventos" title="Outros eventos">' + icone('eventos') + '</a>' +
    '<form class="perguntar" data-perguntar><input placeholder="Pergunte sobre a noite" aria-label="Pergunte sobre a noite"><button class="redondo sm" type="submit" aria-label="Perguntar">' + icone('direita') + '</button></form>');
}
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('[data-busca]')) { e.preventDefault(); avisar('A busca entra na versão completa do sistema.'); }
});

// Aviso rápido no rodapé da tela.
let avisoTimer = null;
function avisar(texto) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = icone('check') + '<span></span>';
  t.querySelector('span').textContent = texto;
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => t.remove(), 2800);
}

// Ações simples de demonstração (as da retirada ficam em demo.js; as de fechar a noite, em noite.js).
document.addEventListener('click', e => {
  const el = e.target.closest('[data-acao]');
  if (!el) return;
  const acao = el.dataset.acao;
  if (acao === 'breve') avisar('Essa parte entra na versão completa do sistema.');
  else if (acao === 'aviso') avisar(el.dataset.msg || 'Feito.');
  else if (acao === 'imprimir') window.print();
  else if (acao === 'nota') {
    el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === el)));
    avisar('Nota ' + el.textContent + ' registrada. Ela entra no relatório do evento.');
  }
});
// Telas com 3 setores ou mais ganham a barra de atalhos logo abaixo da faixa.
(() => {
  const setores = [...document.querySelectorAll('.main > .setor[id], .setores > .setor[id]')];
  const fx = document.getElementById('faixa');
  if (setores.length < 3 || !fx || document.querySelector('.atalhos')) return;
  const nav = document.createElement('nav');
  nav.className = 'atalhos';
  nav.setAttribute('aria-label', 'Setores da tela');
  nav.innerHTML = setores.map((st, i) => '<button data-ir="' + st.id + '"><span>' + (i + 1) + '</span>' + st.querySelector('h2').textContent + '</button>').join('');
  fx.after(nav);
})();

// Atalhos para os setores da tela: rola até o setor e acende a borda por um instante.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ir]');
  if (!b) return;
  const alvo = document.getElementById(b.dataset.ir);
  if (!alvo) return;
  alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
  alvo.classList.add('destaque');
  setTimeout(() => alvo.classList.remove('destaque'), 1400);
});

// Fundo creme ou preto: a escolha fica guardada no navegador de quem está usando.
function botaoFundo() {
  return '<div class="fundo-troca" role="group" aria-label="Cor do fundo">' +
    '<button type="button" data-fundo-op="claro"><span class="amostra claro"></span><span class="rotulo-fundo">Creme</span></button>' +
    '<button type="button" data-fundo-op="preto"><span class="amostra preto"></span><span class="rotulo-fundo">Preto</span></button></div>';
}
function marcarFundo() {
  const preto = document.documentElement.dataset.tema === 'preto';
  document.querySelectorAll('[data-fundo-op]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.fundoOp === 'preto') === preto)));
  const cor = document.querySelector('meta[name="theme-color"]');
  if (cor) cor.content = preto ? '#141414' : '#f7f2e8';
}
document.querySelectorAll('[data-fundo-troca]').forEach(el => { el.outerHTML = botaoFundo(); });
marcarFundo();
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fundo-op]');
  if (!b) return;
  if (b.dataset.fundoOp === 'preto') document.documentElement.dataset.tema = 'preto';
  else delete document.documentElement.dataset.tema;
  try { localStorage.setItem('tauil-tema', b.dataset.fundoOp); } catch (err) { /* sem armazenamento: vale só nesta tela */ }
  marcarFundo();
});
// Outra aba trocou o fundo: acompanha.
window.addEventListener('storage', e => {
  if (e.key !== 'tauil-tema') return;
  if (e.newValue === 'preto') document.documentElement.dataset.tema = 'preto'; else delete document.documentElement.dataset.tema;
  marcarFundo();
});

// ---------- Tabelas vivas: buscar, ordenar pelo título e "ver todos" ----------
// <table data-viva data-nome="pessoas" data-limite="8">; o contador fica em [data-contador] do mesmo setor.
function numeroDe(txt) {
  const t = txt.replace(/[R$\s.%]/g, '').replace('−', '-').replace(',', '.');
  return /^-?\d+(\.\d+)?$/.test(t) ? parseFloat(t) : null;
}
document.querySelectorAll('table[data-viva]').forEach(tab => {
  const corpo = tab.tBodies[0];
  const nome = tab.dataset.nome || 'linhas';
  const limite = +(tab.dataset.limite || 0);
  const setor = tab.closest('.setor') || document;
  const contador = setor.querySelector('[data-contador]');
  let todos = !limite, termo = '';

  const barra = document.createElement('div');
  barra.className = 'tab-barra no-print';
  barra.innerHTML = '<label class="busca">' + icone('busca') + '<input type="search" data-filtrar placeholder="Buscar em ' + nome + '" aria-label="Buscar em ' + nome + '"></label>';
  const caixa = tab.closest('.tabela') || tab;
  caixa.before(barra);
  const vazio = document.createElement('div');
  vazio.className = 'vazio';
  vazio.hidden = true;
  const pe = document.createElement('div');
  pe.className = 'tab-pe no-print';
  caixa.after(vazio, pe);

  function mostrar() {
    const linhas = [...corpo.rows];
    const casam = linhas.filter(l => !termo || l.textContent.toLowerCase().includes(termo));
    const cabem = todos || termo ? casam.length : Math.min(limite, casam.length);
    linhas.forEach(l => { l.hidden = true; });
    casam.slice(0, cabem).forEach(l => { l.hidden = false; });
    vazio.hidden = casam.length > 0;
    vazio.innerHTML = 'Nada encontrado para <b></b>. Confira se o nome está escrito certo.';
    vazio.querySelector('b').textContent = '"' + termo + '"';
    if (contador) contador.textContent = termo ? casam.length + ' de ' + linhas.length + ' encontradas' : 'Mostrando ' + cabem + ' de ' + linhas.length;
    pe.innerHTML = !limite || termo || linhas.length <= limite ? '' :
      '<button class="btn sm" type="button" data-ver-todos>' + (todos ? 'Mostrar menos' : 'Ver todas as ' + linhas.length + ' ' + nome) + '</button>';
  }
  barra.querySelector('input').addEventListener('input', e => { termo = e.target.value.trim().toLowerCase(); mostrar(); });
  pe.addEventListener('click', e => { if (e.target.closest('[data-ver-todos]')) { todos = !todos; mostrar(); } });

  [...tab.tHead.rows[0].cells].forEach((th, col) => {
    if (!th.textContent.trim()) return;
    th.classList.add('ordenavel');
    th.tabIndex = 0;
    th.setAttribute('role', 'button');
    th.title = 'Ordenar por ' + th.textContent.trim().toLowerCase();
    const ordenar = () => {
      const sobe = th.getAttribute('aria-sort') !== 'ascending';
      [...tab.tHead.rows[0].cells].forEach(c => c.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', sobe ? 'ascending' : 'descending');
      const chave = l => l.cells[col].textContent.trim();
      [...corpo.rows].sort((a, b) => {
        const x = numeroDe(chave(a)), y = numeroDe(chave(b));
        const d = x !== null && y !== null ? x - y : chave(a).localeCompare(chave(b), 'pt-BR');
        return sobe ? d : -d;
      }).forEach(l => corpo.appendChild(l));
      mostrar();
    };
    th.addEventListener('click', ordenar);
    th.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ordenar(); } });
  });
  mostrar();
});

// ---------- Números grandes sobem de zero até o valor ao abrir a tela ----------
(() => {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const DURA = 500;
  const alvos = [];
  document.querySelectorAll('.valor.num, .m-big.num').forEach(el => {
    if (el.dataset.ret || el.closest('[data-ret]')) return;
    const no = [...el.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.nodeValue));
    if (!no) return;
    const m = no.nodeValue.match(/^([^\d]*)([\d.]+)(,\d+)?([\s\S]*)$/);
    if (!m) return;
    const casas = m[3] ? m[3].length - 1 : 0;
    alvos.push({ no, texto: no.nodeValue, antes: m[1], depois: m[4], casas, fim: parseFloat(m[2].replace(/\./g, '') + (m[3] ? m[3].replace(',', '.') : '')) });
  });
  if (!alvos.length) return;
  let acabou = false;
  const fim = () => { if (acabou) return; acabou = true; alvos.forEach(a => { a.no.nodeValue = a.texto; }); };
  const t0 = performance.now();
  const passo = agora => {
    if (acabou) return;
    const p = Math.min(1, (agora - t0) / DURA), e = 1 - Math.pow(1 - p, 3);
    if (p >= 1) return fim();
    alvos.forEach(a => { a.no.nodeValue = a.antes + (a.fim * e).toLocaleString('pt-BR', { minimumFractionDigits: a.casas, maximumFractionDigits: a.casas }) + a.depois; });
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
  setTimeout(fim, DURA + 200); // aba em segundo plano não anima: garante o valor certo
  window.addEventListener('beforeprint', fim);
})();
