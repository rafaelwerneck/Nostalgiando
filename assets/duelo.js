// Duelo: dois jogadores, um depois do outro, com as mesmas músicas em ordens diferentes
var jogadores = []; // { nome, musicas, acertos, segundos }
var vez = 0;
var inicio = 0;
var relogio = null;

function mostrar(tela) {
  $('#opcoes, #passagem, #partida, #resultado').hide();
  $(tela).show();
  window.scrollTo(0, 0);
}

function segundosPassados() {
  return Math.floor((Date.now() - inicio) / 1000);
}

function formatarTempo(segundos) {
  return `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`;
}

function atualizarTempo() {
  $('#tempo').text(formatarTempo(segundosPassados()));
}

function lerNomes() {
  const nome1 = $('#jogador1').val().trim() || 'Jogador 1';
  let nome2 = $('#jogador2').val().trim() || 'Jogador 2';
  if (nome1.toLowerCase() === nome2.toLowerCase()) { nome2 += ' (2)'; }
  return [nome1, nome2];
}

// Mesmas músicas em outra ordem
function reordenar(musicas) {
  let outra = musicas;
  while (musicas.length > 1 && outra.every((musica, i) => musica === musicas[i])) {
    outra = sortear(musicas, musicas.length);
  }
  return outra;
}

function comecarDuelo() {
  const musicas = sortear(musicasDisponiveis(), Number($('#quantidade').val()));
  const [nome1, nome2] = lerNomes();
  jogadores = [
    { nome: nome1, musicas: musicas },
    { nome: nome2, musicas: reordenar(musicas) }
  ];
  vez = 0;
  $('#vez').text(`${nome1} começa!`);
  mostrar('#passagem');
}

function iniciarVez() {
  montarRodada(jogadores[vez].musicas);
  $('#jogando').text(`Vez de ${jogadores[vez].nome}`);
  inicio = Date.now();
  atualizarTempo();
  relogio = setInterval(atualizarTempo, 1000);
  mostrar('#partida');
}

function encerrarVez() {
  const jogador = jogadores[vez];
  clearInterval(relogio);
  sb.stop();
  jogador.segundos = segundosPassados();
  // o campo fica travado quando a resposta é aceita
  jogador.acertos = jogador.musicas.filter((musica) => $(`#${musica.id}_input`).prop('disabled'));
  $('modulo').empty(); // não deixa as respostas na tela para o próximo

  if (vez === 0) {
    vez = 1;
    $('#vez').text(`Agora é a vez de ${jogadores[1].nome}!`);
    mostrar('#passagem');
  } else {
    mostrarResultado();
  }
}

function pedirParaEncerrar() {
  const faltam = jogadores[vez].musicas.length - contador;
  if (confirm(`Encerrar a vez de ${jogadores[vez].nome}? Músicas sem resposta certa: ${faltam}.`)) {
    encerrarVez();
  }
}

// Devolve o jogador que venceu, ou null se houve empate
function definirVencedor([a, b]) {
  if (a.acertos.length !== b.acertos.length) {
    return a.acertos.length > b.acertos.length ? a : b;
  }
  if (a.acertos.length === 0 || a.segundos === b.segundos) { return null; }
  return a.segundos < b.segundos ? a : b;
}

function mostrarResultado() {
  const vencedor = definirVencedor(jogadores);
  const porTempo = vencedor && jogadores[0].acertos.length === jogadores[1].acertos.length;
  $('#vencedor').text(vencedor
    ? `${vencedor.nome} venceu${porTempo ? ' no tempo' : ''}!`
    : 'Empate!');

  jogadores.forEach((jogador, i) => {
    $(`.nome${i + 1}`).text(jogador.nome);
    $(`.acertos${i + 1}`).text(`${jogador.acertos.length} de ${jogador.musicas.length}`);
    $(`.tempo${i + 1}`).text(formatarTempo(jogador.segundos));
  });

  $('#comparacao').empty().append(jogadores[0].musicas.map((musica) =>
    $('<tr>').append(
      $('<td>').text(`${musica.nome} `).append($('<small>').text(musica.categoria)),
      jogadores.map((jogador) => {
        const acertou = jogador.acertos.includes(musica);
        return $('<td>', { class: acertou ? 'acertou' : 'nao_acertou', text: acertou ? '✓ acertou' : '✗ errou' });
      })
    )
  ));
  mostrar('#resultado');
}

$(function () {
  $('#opcoes').on('submit', (evento) => { evento.preventDefault(); comecarDuelo(); });
  $('#iniciar_vez').on('click', iniciarVez);
  $('#encerrar').on('click', pedirParaEncerrar);
  $('#revanche').on('click', comecarDuelo);
  $('#mudar').on('click', () => mostrar('#opcoes'));
  // termina sozinha quando a última música é acertada
  $('modulo').on('keyup', '.input', () => {
    if (contador === jogadores[vez].musicas.length) { encerrarVez(); }
  });
});
