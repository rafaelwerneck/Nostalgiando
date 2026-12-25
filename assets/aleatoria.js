// Partida Aleatória: sorteia músicas das categorias escolhidas, sem repetição
var todas = [];     // todas as músicas do banco
var sorteadas = []; // músicas da partida atual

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

function comecar() {
  sb.stop();
  sorteadas = sortear(musicasDisponiveis(), Number($('#quantidade').val()));
  contador = 0;
  score = ` de ${sorteadas.length}`;

  $('modulo').empty().append(sorteadas.map((musica) =>
    criarCartao(musica).prepend($('<div>', { class: 'categoria', text: musica.categoria }))
  ));
  atualizarPlacar();
  $('#opcoes, #resultado').hide();
  $('#partida, #encerrar').show();
  window.scrollTo(0, 0);
}

function encerrar() {
  sb.stop();
  for (const musica of sorteadas) {
    const campo = $(`#${musica.id}_input`);
    if (!campo.prop('disabled')) {
      campo.val(musica.nome).prop('disabled', true).addClass('nao_acertou');
      $(`#${musica.id}_img`).attr('src', musica.imagem);
    }
  }
  $('#mensagem').text(contador === sorteadas.length
    ? 'Parabéns, você acertou todas!'
    : 'Fim da partida! As que faltaram estão em vermelho.');
  $('#encerrar').hide();
  $('#resultado').show();
  window.scrollTo(0, 0);
}

function mudarOpcoes() {
  sb.stop();
  $('#partida').hide();
  $('#opcoes').show();
  window.scrollTo(0, 0);
}

async function prepararPartida() {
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
  $('#opcoes')
    .on('input change', atualizarOpcoes)
    .on('submit', (evento) => { evento.preventDefault(); comecar(); });
  $('#encerrar').on('click', encerrar);
  $('#de_novo').on('click', comecar);
  $('#mudar').on('click', mudarOpcoes);
  // termina sozinha quando a última música é acertada
  $('modulo').on('keyup', '.input', () => {
    if (contador === sorteadas.length) { encerrar(); }
  });
  prepararPartida();
});
