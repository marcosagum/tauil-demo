// Fechar a noite em 4 passos + "Pergunte sobre a noite".
// O andamento fica guardado no navegador, como as retiradas, para valer em todas as telas.
const CHAVE_NOITE = 'tauil-demo-noite';
function lerNoite() {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE_NOITE) || 'null');
    if (s && typeof s === 'object') return s;
  } catch (e) { /* navegador sem armazenamento: segue do começo */ }
  return {};
}
let noite = Object.assign({ extratos: false, pix: false, aprovado: false }, lerNoite());
function salvarNoite() {
  try { localStorage.setItem(CHAVE_NOITE, JSON.stringify(noite)); } catch (e) { /* ignora */ }
}

function passosDaNoite() {
  return [
    { nome: 'Conferir maquininhas', feito: true, det: '3 de 3 · 1 diferença explicada', href: 'fechamento.html' },
    { nome: 'Enviar extratos', feito: noite.extratos, det: noite.extratos ? '2 de 2 enviados' : '1 de 2 enviados', href: 'parceiros.html' },
    { nome: 'Pagar a equipe', feito: noite.pix, det: noite.pix ? 'Lista de Pix gerada' : 'R$ 3.200 · 18 pessoas', href: 'equipe.html' },
    { nome: 'Aprovar e gerar relatório', feito: noite.aprovado, det: noite.aprovado ? 'Relatório pronto' : 'Libera o relatório da noite', href: noite.aprovado ? 'relatorio.html' : 'fechamento.html' },
  ];
}
function faltando() {
  return passosDaNoite().filter(p => !p.feito).map(p => p.nome.toLowerCase());
}

function desenharPassos() {
  const passos = passosDaNoite();
  const feitos = passos.filter(p => p.feito).length;
  const agora = passos.findIndex(p => !p.feito);
  const html =
    '<div class="passos-titulo"><b>Fechar a noite</b><span>' + (feitos === 4 ? 'Noite fechada' : feitos + ' de 4 passos') + '</span>' +
    '<div class="bar-track"><div class="bar-fill" style="width:' + feitos * 25 + '%"></div></div></div>' +
    passos.map((p, i) =>
      '<a class="passo ' + (p.feito ? 'feito' : i === agora ? 'agora' : 'depois') + '" href="' + p.href + '">' +
      '<span class="passo-n">' + (p.feito ? icone('check') : i + 1) + '</span>' +
      '<span class="passo-txt"><b>' + p.nome + '</b><small>' + p.det + '</small></span></a>').join('');
  document.querySelectorAll('[data-passos]').forEach(el => { el.className = 'passos'; el.innerHTML = html; });
}

// Deixa cada tela de acordo com o que já foi feito.
function aplicarNoite() {
  if (noite.extratos) {
    document.querySelectorAll('[data-acao="enviar-link"]').forEach(b => {
      const chip = document.createElement('span');
      chip.className = 'chip ok';
      chip.textContent = 'Enviado';
      b.replaceWith(chip);
    });
    const cont = document.querySelector('[data-extratos]');
    if (cont) cont.textContent = '2 de 2';
    const med = document.querySelector('[data-medidor-extratos]');
    if (med) medidor(med, 100);
    const todos = document.querySelector('[data-acao="enviar-todos"]');
    if (todos) { todos.disabled = true; todos.innerHTML = icone('check') + 'Extratos enviados'; }
  }
  if (noite.pix) {
    const b = document.querySelector('.btn[data-acao="pix"]');
    if (b) { b.disabled = true; b.innerHTML = icone('check') + 'Lista de Pix gerada'; }
  }
  if (noite.aprovado) {
    const b = document.querySelector('[data-acao="aprovar"]');
    if (b) { b.disabled = true; b.innerHTML = icone('check') + 'Fechamento aprovado'; }
    const st = document.querySelector('[data-aprovacao]');
    if (st) { st.className = 'chip ok'; st.innerHTML = icone('check'); }
  }
  const situacao = document.querySelector('[data-situacao-relatorio]');
  if (situacao) {
    situacao.className = 'chip ' + (noite.aprovado ? 'ok' : 'warn');
    situacao.textContent = noite.aprovado ? 'Fechamento aprovado' : 'Prévia · falta aprovar o fechamento';
  }
  const doc = document.querySelector('[data-doc-situacao]');
  if (doc) doc.textContent = noite.aprovado ? 'Fechamento aprovado' : 'Prévia, falta aprovar';
  depoisDoEvento();
  desenharPassos();
  desenharSino();
}

// Depois de aprovado, o sistema deixa de falar "ao vivo" e o painel abre com o resumo da noite.
function depoisDoEvento() {
  const chip = document.querySelector('[data-chip-noite]');
  if (chip) {
    chip.className = 'chip ' + (noite.aprovado ? 'ok' : 'live');
    chip.textContent = noite.aprovado ? 'NOITE FECHADA' : 'AO VIVO';
  }
  const ev = document.querySelector('[data-situacao-evento]');
  if (ev) { ev.className = 'chip ' + (noite.aprovado ? 'ok' : 'live'); ev.textContent = noite.aprovado ? 'Fechado' : 'Ao vivo'; }
  const lado = document.getElementById('side');
  if (!lado || lado.dataset.on !== 'painel') return;
  const sub = document.querySelector('[data-sub-noite]');
  if (sub) sub.textContent = noite.aprovado ? 'fechamento aprovado · relatório pronto' : 'atualizado há 1 minuto';
  const pico = document.querySelector('[data-nota-pico]');
  if (pico) pico.textContent = noite.aprovado ? 'Pico às 22h · no próximo evento, reforçar o bar das 21h às 23h' : 'Pico às 22h · reforçar o bar das 21h às 23h';
  let faixa = document.querySelector('.fechada');
  if (!noite.aprovado) { if (faixa) faixa.remove(); return; }
  if (faixa) return;
  const onde = document.querySelector('.atalhos') || document.querySelector('.setores');
  if (!onde) return;
  faixa = document.createElement('section');
  faixa.className = 'fechada';
  faixa.setAttribute('aria-label', 'Resumo da noite fechada');
  faixa.innerHTML =
    '<div class="fechada-txt"><span class="chip ok">' + icone('check') + '</span><div><h2>Noite fechada</h2><p>Maquininhas conferidas, extratos enviados, equipe paga e fechamento aprovado.</p></div></div>' +
    '<div class="fechada-nums">' +
    [['Faturamento', '84.320'], ['Ficou com você', '58.848'], ['Repasse aos parceiros', '25.472'], ['Equipe paga', '3.200']].map(n =>
      '<div><div class="rotulo">' + n[0] + '</div><b class="num"><span class="moeda">R$ </span>' + n[1] + '</b></div>').join('') + '</div>' +
    '<div class="fechada-botoes"><a class="btn coral" href="relatorio.html">' + icone('relatorios') + 'Abrir o relatório</a>' +
    '<a class="btn" href="eventos.html">' + icone('eventos') + 'Preparar o próximo evento</a></div>';
  onde.before(faixa);
}

// A faixa dos passos entra sozinha nas telas de depois do evento.
(() => {
  const lado = document.getElementById('side');
  const fx = document.getElementById('faixa');
  if (!lado || !fx) return;
  const tela = lado.dataset.on;
  if (['fechamento', 'parceiros', 'equipe', 'relatorios'].includes(tela) && !document.querySelector('[data-passos]')) {
    const nav = document.createElement('nav');
    nav.dataset.passos = '';
    nav.setAttribute('aria-label', 'Passos para fechar a noite');
    fx.after(nav);
  }
  if (tela === 'relatorios') {
    const sub = document.querySelector('.saudacao-sub');
    if (sub) sub.insertAdjacentHTML('beforeend', '<span data-situacao-relatorio></span>');
  }
})();

document.addEventListener('click', e => {
  const el = e.target.closest('[data-acao]');
  if (!el) return;
  const acao = el.dataset.acao;
  if (acao === 'enviar-link' || acao === 'enviar-todos') {
    noite.extratos = true;
    salvarNoite();
    aplicarNoite();
    avisar(acao === 'enviar-link' ? 'Extrato enviado por link ao parceiro.' : 'Extratos enviados por link para todos os parceiros.');
  } else if (acao === 'pix') {
    noite.pix = true;
    salvarNoite();
    aplicarNoite();
    avisar('Lista de Pix gerada: 17 pessoas prontas, 1 sem chave Pix.');
  } else if (acao === 'aprovar') {
    const falta = faltando().filter(n => !n.startsWith('aprovar'));
    if (falta.length) { avisar('Antes de aprovar, falta: ' + falta.join(' e ') + '.'); return; }
    noite.aprovado = true;
    salvarNoite();
    aplicarNoite();
    avisar('Fechamento do Bar aprovado. O relatório já está pronto.');
  }
});
window.addEventListener('storage', e => {
  if (e.key !== CHAVE_NOITE) return;
  noite = Object.assign({ extratos: false, pix: false, aprovado: false }, lerNoite());
  aplicarNoite();
});

// ---------- Alertas da noite (sino) ----------
function alertasDaNoite() {
  const lista = [];
  const pct = Math.round(retiradas.reduce((t, r) => t + valor(r), 0) / LIMITE * 100);
  if (pct >= 100) lista.push(['bad', 'Retirada da produção passou do limite', pct + '% do combinado', 'retirada.html']);
  else if (pct >= 80) lista.push(['warn', 'Retirada da produção perto do limite', pct + '% do combinado', 'retirada.html']);
  if (!noite.extratos) lista.push(['warn', 'Extrato do Espetinho ainda não enviado', 'R$ 10.352 de repasse', 'parceiros.html']);
  if (!noite.pix) lista.push(['warn', 'Felipe Nunes está sem chave Pix', '17 de 18 pessoas prontas', 'equipe.html']);
  if (noite.extratos && noite.pix && !noite.aprovado) lista.push(['ok', 'Tudo pronto para aprovar o fechamento', 'Falta só o último passo', 'fechamento.html']);
  lista.push(['', 'Caixa 2 com diferença de −R$ 50', 'Já explicada: estorno', 'fechamento.html']);
  return lista;
}
function desenharSino() {
  const el = document.querySelector('[data-sino]');
  if (!el) return;
  const aberto = !!el.querySelector('.alertas:not([hidden])');
  const lista = alertasDaNoite();
  const pendentes = lista.filter(a => a[0] === 'warn' || a[0] === 'bad').length;
  el.innerHTML =
    '<button class="redondo" type="button" data-abrir-sino aria-expanded="' + aberto + '" aria-label="Alertas da noite: ' + pendentes + ' pedem atenção" title="Alertas da noite">' + icone('sino') +
    (pendentes ? '<span class="sino-n">' + pendentes + '</span>' : '') + '</button>' +
    '<div class="alertas"' + (aberto ? '' : ' hidden') + '><div class="sub-titulo">Alertas da noite</div>' +
    lista.map(a => '<a class="alerta" href="' + a[3] + '"><span class="alerta-pt ' + a[0] + '"></span><span><b>' + a[1] + '</b><small>' + a[2] + '</small></span></a>').join('') + '</div>';
}
document.addEventListener('click', e => {
  const caixa = document.querySelector('[data-sino] .alertas');
  if (!caixa) return;
  const botao = e.target.closest('[data-abrir-sino]');
  if (botao) { caixa.hidden = !caixa.hidden; botao.setAttribute('aria-expanded', String(!caixa.hidden)); }
  else if (!e.target.closest('.alertas')) caixa.hidden = true;
});

// ---------- Pergunte sobre a noite ----------
const totalRetirado = () => retiradas.reduce((s, r) => s + valor(r), 0);
const RESPOSTAS = {
  espetinho: () => ({ valor: 'R$ 10.352', texto: 'O Espetinho vendeu R$ 12.940. Tirando a sua comissão de 20% (R$ 2.588), o repasse é de R$ 10.352.' + (noite.extratos ? ' O extrato já foi enviado.' : ' O extrato ainda não foi enviado.'), href: 'parceiros.html', link: 'Abrir Parceiros' }),
  hamburguer: () => ({ valor: 'R$ 15.120', texto: 'O Hambúrguer vendeu R$ 18.900. Tirando a sua comissão de 20% (R$ 3.780), o repasse é de R$ 15.120. O extrato foi enviado às 01:20.', href: 'parceiros.html', link: 'Abrir Parceiros' }),
  pico: () => ({ valor: '22h', texto: 'Às 22h entraram R$ 16.900 em uma hora, o pico da noite. Vale reforçar o bar das 21h às 23h no próximo evento.', href: 'relatorio.html', link: 'Ver no relatório' }),
  retirada: () => {
    const t = totalRetirado();
    return { valor: brl(t), texto: 'São ' + retiradas.length + ' retiradas, ' + Math.round(t / LIMITE * 100) + '% do limite combinado de ' + brl(LIMITE) + '.', href: 'retirada.html', link: 'Abrir a Retirada' };
  },
  fica: () => ({ valor: 'R$ 58.848', texto: 'São R$ 52.480 do Bar mais R$ 6.368 de comissão dos parceiros. Depois das taxas das maquininhas, o Bar deixa R$ 51.487.', href: 'relatorio.html', link: 'Ver no relatório' }),
  falta: () => {
    const f = faltando();
    return f.length
      ? { valor: f.length + (f.length === 1 ? ' passo' : ' passos'), texto: 'Falta ' + f.join(', ') + '.', href: passosDaNoite().find(p => !p.feito).href, link: 'Ir para o próximo passo' }
      : { valor: 'Nada', texto: 'A noite está fechada e o relatório está pronto.', href: 'relatorio.html', link: 'Abrir o relatório' };
  },
  equipe: () => ({ valor: 'R$ 3.200', texto: 'São 18 pessoas: R$ 2.920 de diárias, R$ 400 de horas extras e R$ 120 de consumo descontado. Falta a chave Pix de 1 pessoa.', href: 'equipe.html', link: 'Abrir a Equipe' }),
  produto: () => ({ valor: 'Cerveja lata', texto: 'Foram 2.140 unidades e R$ 21.400. Em seguida vêm o hambúrguer artesanal (R$ 17.280) e o drink da casa (R$ 15.250).', href: 'painel.html', link: 'Ver no painel' }),
};
const PRONTAS = [
  ['espetinho', 'Quanto devo ao Espetinho?'],
  ['pico', 'Qual foi a hora mais forte?'],
  ['retirada', 'Quanto a produção já retirou?'],
  ['fica', 'Quanto fica comigo hoje?'],
  ['falta', 'O que falta para fechar a noite?'],
];
const PISTAS = [
  ['espetinho', /espet/], ['hamburguer', /hamb/], ['falta', /falta|fechar|pend/], ['retirada', /retir|produ[cç]|limite|camarim/],
  ['pico', /hora|pico|forte|movimento/], ['equipe', /equipe|pix|pagar|di[aá]ria/], ['produto', /mais vend|produto|cerveja|vendeu mais/],
  ['fica', /fica|lucro|comigo|ganh|receb|fatur/],
];
function entender(texto) {
  const t = texto.toLowerCase();
  const achou = PISTAS.find(([, re]) => re.test(t));
  return achou ? achou[0] : null;
}

const formPergunta = document.querySelector('[data-perguntar]');
if (formPergunta) {
  const caixa = document.createElement('section');
  caixa.className = 'respostas';
  caixa.hidden = true;
  caixa.setAttribute('aria-label', 'Perguntas sobre a noite');
  caixa.innerHTML =
    '<div class="respostas-topo"><span class="rotulo">Perguntas prontas</span><button class="redondo sm" type="button" data-fechar-respostas aria-label="Fechar">' + icone('fechar') + '</button></div>' +
    '<div class="respostas-prontas">' + PRONTAS.map(([id, txt]) => '<button type="button" class="filtro" data-pergunta-pronta="' + id + '">' + txt + '</button>').join('') + '</div>' +
    '<div data-resposta role="status" aria-live="polite"></div>';
  document.getElementById('faixa').after(caixa);
  const campo = formPergunta.querySelector('input');
  const saida = caixa.querySelector('[data-resposta]');

  const responder = (id, pergunta) => {
    caixa.hidden = false;
    if (!id) {
      saida.innerHTML = '<div class="resposta"><div class="rotulo"></div><p>Essa eu ainda não sei responder na demonstração. Tente uma das perguntas prontas acima.</p></div>';
      saida.querySelector('.rotulo').textContent = pergunta;
      return;
    }
    const r = RESPOSTAS[id]();
    saida.innerHTML = '<div class="resposta"><div class="rotulo"></div><div class="valor lg num"></div><p></p><a class="link-coral" href="' + r.href + '">' + icone('direita') + r.link + '</a></div>';
    saida.querySelector('.rotulo').textContent = pergunta;
    saida.querySelector('.valor').textContent = r.valor;
    saida.querySelector('p').textContent = r.texto;
  };

  ['focus', 'click'].forEach(ev => campo.addEventListener(ev, () => { caixa.hidden = false; }));
  formPergunta.addEventListener('submit', e => {
    e.preventDefault();
    const texto = campo.value.trim();
    if (!texto) { caixa.hidden = false; return; }
    responder(entender(texto), texto);
  });
  caixa.addEventListener('click', e => {
    const b = e.target.closest('[data-pergunta-pronta]');
    if (b) { campo.value = b.textContent; responder(b.dataset.perguntaPronta, b.textContent); }
    if (e.target.closest('[data-fechar-respostas]')) { caixa.hidden = true; saida.innerHTML = ''; campo.value = ''; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !caixa.hidden) caixa.hidden = true; });
}

aplicarNoite();
