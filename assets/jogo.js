// Monta a página da categoria indicada em <modulo data-categoria="...">
var score = ''; // total de músicas, usado no placar

function criarCartao(musica) {
  const img = $('<img>', { id: `${musica.id}_img`, src: 'imagens/desconhecido.png' });
  const input = $('<input>', { id: `${musica.id}_input`, class: 'input', placeholder: musica.pergunta })
    .on('keyup', () => resposta(musica));
  const tocar = $('<button>', { class: 'btn btn-dark play', value: musica.audio, text: 'Tocar' });
  const parar = $('<button>', { class: 'btn btn-dark stop', text: 'Parar' });

  return $('<div>', { class: 'box' }).append(
    img,
    input,
    $('<div>', { class: 'float_l' }).append(tocar),
    $('<div>', { class: 'px10' }),
    $('<div>', { class: 'float_r' }).append(parar)
  );
}

function mostrarErro(erro, onde) {
  console.error(erro);
  $(onde).text(location.protocol === 'file:'
    ? 'Abra o jogo por um servidor local, como o Live Server do VS Code.'
    : 'Não foi possível carregar as músicas. Recarregue a página.');
}

async function iniciar() {
  const modulo = $('modulo');
  try {
    const musicas = await carregarMusicas(modulo.data('categoria'));
    score = ` de ${musicas.length}`;
    modulo.append(musicas.map(criarCartao));
    atualizarPlacar();
  } catch (erro) {
    mostrarErro(erro, '#placar');
  }
}

// o jQuery 2 ignora funções async passadas direto para $()
$(function () { if ($('modulo').data('categoria')) { iniciar(); } });
