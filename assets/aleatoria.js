// Partida Aleatória: sorteia músicas das categorias escolhidas, sem repetição
var sorteadas = []; // músicas da partida atual

function comecar() {
  sorteadas = sortear(musicasDisponiveis(), Number($('#quantidade').val()));
  montarRodada(sorteadas);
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

$(function () {
  $('#opcoes').on('submit', (evento) => { evento.preventDefault(); comecar(); });
  $('#encerrar').on('click', encerrar);
  $('#de_novo').on('click', comecar);
  $('#mudar').on('click', mudarOpcoes);
  // termina sozinha quando a última música é acertada
  $('modulo').on('keyup', '.input', () => {
    if (contador === sorteadas.length) { encerrar(); }
  });
});
