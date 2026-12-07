const XP_POR_NIVEL = 1000; // o mesmo valor do Usuario.java

function calcularRank(nivel) {
  if (nivel < 5) return 'E';
  if (nivel < 10) return 'D';
  if (nivel < 20) return 'C';
  if (nivel < 30) return 'B';
  if (nivel < 50) return 'A';
  return 'S';
}

function preencherStatus(u) {
  const nome = (u.nomeUsuario ?? u.nome ?? 'JOGADOR').toUpperCase();
  const xp = u.experiencia ?? u.xp ?? 0;
  const nivel = u.nivel ?? u.nivelAtual ?? Math.floor(xp / XP_POR_NIVEL) + 1;
  const xpNoNivel = u.xpNoNivelAtual ?? u.xpNoNivel ?? xp % XP_POR_NIVEL;

  document.getElementById('autor-nome').textContent = nome;
  document.getElementById('status-nome').textContent = nome;
  document.getElementById('status-classe').textContent = `Estudante (Rank-${calcularRank(nivel)})`;
  document.getElementById('status-level').textContent = nivel;
  document.getElementById('status-xp').textContent = `${xpNoNivel} / ${XP_POR_NIVEL}`;
}

function criarCard(c, i) {
  const item = el('div', null, 'item');
  item.style.setProperty('--position', i + 1);

  const titulo = c.vazio ? c.titulo : (c.nomeInsignia ?? c.nome ?? c.titulo ?? 'Insígnia');
  const info = c.vazio
    ? 'Complete missões para ganhar insígnias'
    : (c.descricao ?? 'Conquista desbloqueada');

  const ach = el('div', null, 'ach');
  if (c.raridade) ach.classList.add('raridade-' + c.raridade.toLowerCase());

  
  if (!c.vazio && c.iconeUrl) {
    const img = document.createElement('img');
    img.src = c.iconeUrl;
    img.alt = titulo;
    img.className = 'ach-icon';
    img.loading = 'lazy';
    img.onerror = () => img.remove(); // se o link quebrar, não mostra imagem quebrada
    ach.append(img);
  }

  ach.append(
    el('b', titulo.toUpperCase()),
    el('small', info)
  );

  item.append(ach);
  return item;
}

function montarCarrossel(conquistas) {
  const slider = document.getElementById('slider');
  slider.innerHTML = '';

  const lista = conquistas.length
    ? conquistas
    : [{ titulo: 'Nenhuma conquista ainda', vazio: true }];

  slider.style.setProperty('--quantity', lista.length);
  slider.style.setProperty('--raio', Math.max(260, lista.length * 48) + 'px');
  slider.style.setProperty('--raio-mobile', Math.max(160, lista.length * 28) + 'px');

  lista.forEach((c, i) => slider.append(criarCard(c, i)));
}

async function carregarPerfil() {
  exigirLogin();

  try {
    const usuario = await api(`/usuarios/${idUsuario()}`);
    console.log('USUARIO:', usuario); // veja os nomes dos campos aqui
    preencherStatus(usuario);
  } catch (e) {
    console.error('Falha ao carregar o usuário:', e);
    const msg = e.erro || e.error || e.message || 'Erro ao carregar';
    document.getElementById('status-nome').textContent = (e.status ? e.status + ' - ' : '') + msg;
    return;
  }
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });
}
  // As insígnias são secundárias: se falharem, o resto da página continua funcionando
  try {
    const insignias = await api(`/usuarios/${idUsuario()}/insignias`);
    console.log('INSIGNIAS:', insignias);
    montarCarrossel(insignias);
  } catch (e) {
    console.error('Falha ao carregar as insígnias:', e);
    montarCarrossel([]);
  }
}

carregarPerfil();