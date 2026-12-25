// Escolha de categorias e sorteio, usados na Partida Aleatória e no Duelo
var todas = []; // todas as músicas do banco

// Embaralha uma cópia da lista (Fisher-Yates) e devolve as primeiras
function sortear(lista, quantidade) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, quantidade);
}

function musicasDisponiveis() {
  const marcadas = $('#categorias input:checked').map((_, campo) => campo.value).get();
  return todas.filter((musica) => marcadas.includes(musica.categoria_id));
}

function atualizarOpcoes() {
  const total = musicasDisponiveis().length;
  const pedidas = Number($('#quantidade').val());
  let aviso = `${total} músicas disponíveis.`;
  if (total === 0) {
    aviso = 'Escolha pelo menos uma categoria.';
  } else if (pedidas > total) {
    aviso = `Só há ${total} músicas disponíveis; todas serão usadas.`;
  }
  $('#disponiveis').text(aviso);
  $('#comecar').prop('disabled', total === 0);
}

function montarCategorias() {
  const categorias = new Map(todas.map((musica) => [musica.categoria_id, musica.categoria]));
  for (const [id, nome] of categorias) {
    const total = todas.filter((musica) => musica.categoria_id === id).length;
    $('#categorias').append(
      $('<label>').append(
        $('<input>', { type: 'checkbox', value: id }).prop('checked', true),
        document.createTextNode(` ${nome} (${total})`)
      )
    );
  }
}

// Zera o placar e monta os cartões, com a categoria de cada música
function montarRodada(musicas) {
  sb.stop();
  contador = 0;
  score = ` de ${musicas.length}`;
  $('modulo').empty().append(musicas.map((musica) =>
    criarCartao(musica).prepend($('<div>', { class: 'categoria', text: musica.categoria }))
  ));
  atualizarPlacar();
}

async function prepararOpcoes() {
  try {
    todas = await carregarMusicas();
    montarCategorias();
    atualizarOpcoes();
    $('#carregando').hide();
    $('#opcoes').show();
  } catch (erro) {
    mostrarErro(erro, '#carregando');
  }
}

$(function () {
  $('#opcoes').on('input change', atualizarOpcoes);
  prepararOpcoes();
});
