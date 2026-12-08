const POR_PAGINA = 4;   // 2 colunas x 2 linhas por página
let insignias = [];
let paginaAtual = 0;

function criarCartao(c) {
  const titulo = c.nomeInsignia ?? c.nome ?? c.titulo ?? 'Insígnia';
  const info = c.descricao ?? 'Conquista desbloqueada';

  const card = el('div', null, 'page-item flex items-center gap-4 p-4 rounded-2xl border border-cyan-500/30 bg-[rgba(13,13,26,0.6)]');

  // caixa do ícone
  const caixa = el('div', null, 'icon-box shrink-0 w-20 h-20 rounded-xl flex items-center justify-center bg-purple-950/40 border border-purple-500/30 overflow-hidden');
  if (c.iconeUrl) {
    const img = document.createElement('img');
    img.src = c.iconeUrl;
    img.alt = titulo;
    img.className = 'w-full h-full object-contain';
    img.loading = 'lazy';
    img.onerror = () => { // link quebrado: mostra uma medalha no lugar
      img.remove();
      caixa.append(el('i', null, 'fa-solid fa-medal text-3xl text-cyan-400'));
    };
    caixa.append(img);
  } else {
    caixa.append(el('i', null, 'fa-solid fa-medal text-3xl text-cyan-400'));
  }

  // textos
  const textos = el('div', null, 'min-w-0');
  textos.append(
    el('h3', titulo.toUpperCase(), 'font-ica text-sm tracking-wider text-white'),
    el('p', info, 'text-xs text-gray-400 mt-1')
  );
  if (c.raridade) {
    textos.append(el('span', '✦ ' + c.raridade.toUpperCase(), 'text-[10px] font-mono text-cyan-400'));
  }

  card.append(caixa, textos);
  return card;
}

function renderizar() {
  const container = document.getElementById('book-pages-container');
  const totalPaginas = Math.max(1, Math.ceil(insignias.length / POR_PAGINA));
  const inicio = paginaAtual * POR_PAGINA;

  // reinicia a animação de virar página
  container.classList.remove('page-turn-animation');
  void container.offsetWidth;
  container.classList.add('page-turn-animation');

  container.innerHTML = '';
  if (!insignias.length) {
    container.append(el('p', 'Complete missões para ganhar insígnias.', 'text-gray-400 text-sm col-span-full text-center self-center'));
  } else {
    insignias.slice(inicio, inicio + POR_PAGINA).forEach(c => container.append(criarCartao(c)));
  }

  document.getElementById('tomo-indicator').textContent = `Página ${paginaAtual + 1} de ${totalPaginas}`;
  document.getElementById('status-livro-txt').textContent = `EXIBINDO BLOCO ${paginaAtual + 1}`;
  document.getElementById('prev-page-btn').disabled = paginaAtual === 0;
  document.getElementById('next-page-btn').disabled = paginaAtual >= totalPaginas - 1;
}

function mudarPagina(delta) {
  const totalPaginas = Math.max(1, Math.ceil(insignias.length / POR_PAGINA));
  paginaAtual = Math.min(Math.max(paginaAtual + delta, 0), totalPaginas - 1);
  renderizar();
}

async function carregarGrimorio() {
  exigirLogin();

  try {
    insignias = await api(`/usuarios/${idUsuario()}/insignias`);
    console.log('INSIGNIAS:', insignias);
  } catch (e) {
    console.error('Falha ao carregar as insígnias:', e);
    insignias = [];
  }

  document.getElementById('contador-total').textContent = insignias.length;
  document.getElementById('contador-desbloqueadas').textContent = insignias.length;
  renderizar();
}

carregarGrimorio();