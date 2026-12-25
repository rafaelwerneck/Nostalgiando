# Nostalgiando Desenhos
Este projeto é inspirado em um jogo que joguei lá pelos anos de 2010. O objetivo é tocar trechos de áudio com as trilhas correspondente a desenhos animados antigos que marcaram a infância de muita gente. O jogo original, que não está mais disponível, era feito em [Flash](https://pt.wikipedia.org/wiki/Adobe_Flash) e não encontrei nenhuma informação sobre o autor. O pouco que encontrei foram as reportagens abaixo.

## Link
[https://periclessavio.github.io/Nostalgiando/](https://periclessavio.github.io/Nostalgiando/)

## Autores
- [Péricles S. G. Marques](https://github.com/PericlesSavio): criador do projeto.
- [Rafael Werneck](https://github.com/rafaelwerneck): melhorias da versão 1.2 e novidades da versão 1.3.

## O jogo (original) na mídia
- [G1](https://g1.globo.com/Noticias/Tecnologia/0,,MUL166680-6174,00-WEBGAME+HOMENAGEIA+DESENHOS+ANIMADOS.html)
- [Olhar Digital](https://www.youtube.com/watch?v=O8BRVvyF9aE)

## Conhecimento utilizado
 - HTML
 - CSS + Bootstrap
 - JavaScript
 - SQLite (lido no navegador com [sql.js](https://sql.js.org))

## Banco de dados
As músicas ficam em `dados/nostalgiando.db`, que pode ser editado com o [DB Browser for SQLite](https://sqlitebrowser.org):
- `categorias`: nome da categoria e a pergunta mostrada no campo de resposta.
- `musicas`: categoria, nome exibido ao acertar e caminhos do áudio e da imagem.
- `respostas`: respostas aceitas para cada música, uma por linha, em maiúsculas.

Para testar no computador, abra a pasta com um servidor local, como a extensão Live Server do VS Code. Abrir o HTML com dois cliques não funciona, porque o navegador bloqueia a leitura do banco.

## Partida Aleatória
Em `aleatoria.html`, o jogador escolhe as categorias e a quantidade de músicas (20 por padrão), que são sorteadas sem repetição.

## Duelo
Em `duelo.html`, dois jogadores fazem uma rodada cada um, no mesmo computador, com as mesmas músicas em ordens diferentes. Vence quem acertar mais e, no empate, quem levar menos tempo.

## Versão 1.3
- [x] Músicas e respostas guardadas em um banco de dados SQLite, no lugar do JavaScript.
- [x] Partida Aleatória: sorteio de músicas sem repetição, com escolha de categorias e quantidade.
- [x] Duelo: dois jogadores, um depois do outro, competem com as mesmas músicas.
- [x] Respostas parecidas da mesma categoria não são mais confundidas (Dragon Ball e Dragon Ball Z, por exemplo).

## Versão 1.2
- [X] Melhoria feita por pull requests

## Versão 1.1
- [x] Categorias adicionadas (animes e tokusatsus)
- [x] Correção de bugs

## Versão 1.0
- [x] Definir um nome oficial pro projeto.
- [x] Corrigir o áudio do desenho #6.
- [x] Definir um tema (CSS).
- [x] Inserir um placar.
- [x] Impedir a sobreposição de áudios tocados.
- [x] Atualizar as imagens dos desenhos quando é identificado.
- [x] Simplificar a adição de novos desenhos.
- [x] Revelar o nome oficial do desenho no Brasil quando acertar.

## Melhorias futuras
- [ ] Encriptar as respostas.
- [ ] Mimificar os arquivos .js
- [ ] Expandir as categorias
