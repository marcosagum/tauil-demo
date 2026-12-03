// Gráficos da demonstração, desenhados em SVG a partir de atributos data-* (sem bibliotecas).
// medidor: disco escuro com arco coral | aneis: círculos um dentro do outro | pontos: grade de bolinhas
// linha: linha com pontos (e a do último evento, tracejada) | fios: barrinhas finas | comparar: dois marcadores numa grade
// selo: flor coral | dividida: uma barra repartida em fatias com legenda | barrasH: barras deitadas, uma por linha.

function medidor(el, pct) {
  const r = 52, volta = 2 * Math.PI * r;
  const cheio = Math.max(0, Math.min(100, pct));
  const rot = el.dataset.rotulo || '';
  el.innerHTML = '<svg viewBox="0 0 150 150" role="img" aria-label="' + pct + '% ' + rot + '">' +
    '<circle cx="75" cy="75" r="72" class="m-disco"/>' +
    '<circle cx="75" cy="75" r="' + r + '" class="m-trilho"/>' +
    '<circle cx="75" cy="75" r="' + r + '" class="m-arco' + (el.dataset.ret !== 'medidor' ? '' : pct >= 100 ? ' alto' : pct >= 80 ? ' perto' : '') + '" stroke-dasharray="' +
    (volta * cheio / 100).toFixed(1) + ' ' + volta.toFixed(1) + '" transform="rotate(-90 75 75)"/>' +
    '<text x="75" y="81" class="m-pct">' + pct + '%</text>' +
    '<text x="75" y="99" class="m-rot">' + rot + '</text></svg>';
}

function aneis(el) {
  const dados = JSON.parse(el.dataset.aneis);
  const R = [128, 103, 79, 54], H = 260;
  let s = '';
  dados.forEach((d, i) => { s += '<circle cx="130" cy="' + (H - R[i]) + '" r="' + R[i] + '" class="anel a' + i + '"/>'; });
  dados.forEach((d, i) => {
    const ultimo = i === dados.length - 1;
    const y = ultimo ? H - R[i] : ((H - 2 * R[i]) + (H - 2 * R[i + 1])) / 2;
    const cls = ultimo ? ' dentro' : '';
    s += '<text x="130" y="' + (y - 1) + '" class="anel-v' + cls + '">' + d[0] + '</text>' +
         '<text x="130" y="' + (y + 13) + '" class="anel-r' + cls + '">' + d[1] + '</text>';
  });
  el.innerHTML = '<svg viewBox="0 0 260 260" role="img" aria-label="' + dados.map(d => d[1] + ': ' + d[0]).join('; ') + '">' + s + '</svg>';
}

function pontos(el) {
  const total = +el.dataset.total, cheios = +el.dataset.cheios, col = +(el.dataset.colunas || 9), g = 15, r = 5;
  const linhas = Math.ceil(total / col);
  let s = '';
  for (let i = 0; i < total; i++) {
    s += '<circle cx="' + (r + (i % col) * g) + '" cy="' + (r + Math.floor(i / col) * g) + '" r="' + r + '" class="' + (i < cheios ? 'p-cheio' : 'p-vazio') + '"/>';
  }
  const w = (col - 1) * g + 2 * r, h = (linhas - 1) * g + 2 * r;
  el.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + cheios + ' de ' + total + '">' + s + '</svg>';
}

function linha(el) {
  const v = el.dataset.linha.split(',').map(Number);
  const dicas = el.dataset.dicas ? el.dataset.dicas.split('|') : null;
  const W = 300, H = 110, m = 8;
  const ant = el.dataset.anterior ? el.dataset.anterior.split(',').map(Number) : null;
  const max = Math.max(...v), min = Math.min(...v);
  const teto = Math.max(max, ...(ant || [])), piso = Math.min(min, ...(ant || []));
  const x = i => m + i * (W - 2 * m) / (v.length - 1);
  const y = n => m + (1 - (n - piso) / (teto - piso || 1)) * (H - 2 * m);
  let s = (ant ? '<polyline points="' + ant.map((n, i) => x(i).toFixed(1) + ',' + y(n).toFixed(1)).join(' ') + '" class="l-anterior"/>' : '') + '<polyline points="' + v.map((n, i) => x(i).toFixed(1) + ',' + y(n).toFixed(1)).join(' ') + '" class="l-traco"/>';
  v.forEach((n, i) => {
    const cls = n === max ? 'l-pico' : n === min ? 'l-min' : 'l-ponto';
    const dica = '<title>' + (dicas ? dicas[i] : ((18 + i) % 24) + 'h · R$ ' + Math.round(n * 1000).toLocaleString('pt-BR')) + '</title>';
    s += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(n).toFixed(1) + '" r="' + (n === max ? 5.5 : 3.6) + '" class="' + cls + '"/>' +
         '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(n).toFixed(1) + '" r="12" class="l-alvo">' + dica + '</circle>';
  });
  el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (el.dataset.rotulo || 'Linha') + '">' + s + '</svg>';
}

function fios(el) {
  const v = el.dataset.fios.split(',').map(Number);
  const H = 120, g = 13, w = 4;
  const max = Math.max(...v), media = v.reduce((a, b) => a + b, 0) / v.length;
  let s = '';
  v.forEach((n, i) => {
    const h = Math.max(12, n / max * (H - 6));
    s += '<rect x="' + i * g + '" y="' + ((H - h) / 2).toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" rx="2" class="' + (n >= media ? 'f-alto' : 'f-baixo') + '"/>';
  });
  el.innerHTML = '<svg viewBox="0 0 ' + ((v.length - 1) * g + w) + ' ' + H + '" role="img" aria-label="' + (el.dataset.rotulo || 'Barras') + '">' + s + '</svg>';
}

function comparar(el) {
  // data-comparar='[["Último",62],["Hoje",84]]' → altura em % do quadro
  const [a, b] = JSON.parse(el.dataset.comparar);
  const W = 100, H = 104, c = 13;
  let s = '';
  for (let x = 0; x <= W; x += c) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + H + '" class="c-grade"/>';
  for (let y = 0; y <= H; y += c) s += '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '" class="c-grade"/>';
  const marca = (d, x, t) => {
    const topo = H - d[1] / 100 * H;
    return '<line x1="' + x + '" y1="' + (topo + 14) + '" x2="' + x + '" y2="' + H + '" class="c-' + t + '"/>' +
      '<rect x="' + (x - 18) + '" y="' + topo + '" width="36" height="15" rx="7.5" class="c-p' + t + '"/>' +
      '<text x="' + x + '" y="' + (topo + 10.5) + '" class="c-t' + t + '">' + d[0] + '</text>';
  };
  s += marca(a, 26, 'a') + marca(b, 72, 'b');
  el.innerHTML = '<svg viewBox="-1 -1 ' + (W + 2) + ' ' + (H + 2) + '" role="img" aria-label="' + a[0] + ' contra ' + b[0] + '">' + s + '</svg>';
}

function selo(el) {
  let s = '';
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    s += '<circle cx="' + (40 + 21 * Math.cos(ang)).toFixed(1) + '" cy="' + (40 + 21 * Math.sin(ang)).toFixed(1) + '" r="12" class="s-petala"/>';
  }
  s += '<circle cx="40" cy="40" r="23" class="s-petala"/><circle cx="40" cy="40" r="9.5" class="s-miolo"/>';
  el.innerHTML = '<svg viewBox="0 0 80 80" width="66" height="66" aria-hidden="true">' + s + '</svg>';
}

const reais = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

function dividida(el) {
  // data-dividida='[["Bar",52480,"vendas próprias"], ...]' → fatias na ordem dada
  const dados = JSON.parse(el.dataset.dividida);
  const total = dados.reduce((t, d) => t + d[1], 0);
  const pct = d => d[1] / total * 100;
  el.classList.add('dividida');
  el.innerHTML =
    '<div class="div-barra" role="img" aria-label="' + dados.map(d => d[0] + ': ' + reais(d[1])).join('; ') + '">' +
    dados.map((d, i) => '<span class="div-seg d' + i + '" style="width:' + pct(d).toFixed(2) + '%" title="' + d[0] + ' · ' + reais(d[1]) + '"></span>').join('') + '</div>' +
    '<div class="div-leg">' + dados.map((d, i) =>
      '<div><span class="div-pt d' + i + '"></span><span><b>' + d[0] + '</b>' + (d[2] ? '<small>' + d[2] + '</small>' : '') + '</span>' +
      '<span class="num">' + reais(d[1]) + '<small>' + Math.round(pct(d)) + '%</small></span></div>').join('') + '</div>';
}

function barrasH(el) {
  // data-barras='[["Bar",52480,"Próprio"], ...]' → a maior barra ocupa a largura toda
  const dados = JSON.parse(el.dataset.barras);
  const max = Math.max(...dados.map(d => d[1])), total = dados.reduce((t, d) => t + d[1], 0);
  el.classList.add('barras-h');
  el.innerHTML = dados.map((d, i) =>
    '<div class="barra-h"><div class="barra-h-topo"><span><b>' + d[0] + '</b>' + (d[2] ? '<small>' + d[2] + '</small>' : '') + '</span>' +
    '<span class="num">' + reais(d[1]) + '</span></div>' +
    '<div class="bar-track"><div class="bar-fill' + (i ? ' leve' : '') + '" style="width:' + (d[1] / max * 100).toFixed(1) + '%"></div></div>' +
    '<small>' + Math.round(d[1] / total * 100) + '% das vendas</small></div>').join('');
}

document.querySelectorAll('[data-dividida]').forEach(dividida);
document.querySelectorAll('[data-barras]').forEach(barrasH);
document.querySelectorAll('[data-medidor]').forEach(el => medidor(el, +el.dataset.medidor));
document.querySelectorAll('[data-aneis]').forEach(aneis);
document.querySelectorAll('[data-total][data-cheios]').forEach(pontos);
document.querySelectorAll('[data-linha]').forEach(linha);
document.querySelectorAll('[data-fios]').forEach(fios);
document.querySelectorAll('[data-comparar]').forEach(comparar);
document.querySelectorAll('[data-selo]').forEach(selo);
