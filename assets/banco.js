// Leitura do banco SQLite (dados/nostalgiando.db) no navegador, com a sql.js
const SQLJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/';
const BANCO_URL = 'dados/nostalgiando.db';

async function abrirBanco() {
  const [SQL, arquivo] = await Promise.all([
    initSqlJs({ locateFile: (nome) => SQLJS_URL + nome }),
    // no-cache: confere se o banco mudou antes de usar a cópia do navegador
    fetch(BANCO_URL, { cache: 'no-cache' })
  ]);
  if (!arquivo.ok) {
    throw new Error(`Não foi possível ler ${BANCO_URL} (${arquivo.status})`);
  }
  return new SQL.Database(new Uint8Array(await arquivo.arrayBuffer()));
}

function consultar(banco, sql, parametros) {
  const consulta = banco.prepare(sql, parametros);
  const linhas = [];
  while (consulta.step()) {
    linhas.push(consulta.getAsObject());
  }
  consulta.free();
  return linhas;
}

// Devolve as músicas de uma categoria (ou todas, sem categoria), cada uma com a lista de respostas aceitas
async function carregarMusicas(categoria = null) {
  const banco = await abrirBanco();
  try {
    const musicas = consultar(banco,
      `SELECT m.id, m.nome, m.audio, m.imagem, m.categoria_id,
              c.nome AS categoria, c.pergunta
         FROM musicas m JOIN categorias c ON c.id = m.categoria_id
        WHERE ?1 IS NULL OR c.id = ?1 ORDER BY c.nome, m.id`, [categoria]);
    const respostas = consultar(banco,
      `SELECT r.musica_id, r.texto
         FROM respostas r JOIN musicas m ON m.id = r.musica_id
        WHERE ?1 IS NULL OR m.categoria_id = ?1`, [categoria]);

    for (const musica of musicas) {
      musica.respostas = respostas
        .filter((r) => r.musica_id === musica.id)
        .map((r) => r.texto);
    }
    // respostas das outras músicas da categoria, para não confundir nomes parecidos
    for (const musica of musicas) {
      musica.concorrentes = musicas
        .filter((m) => m.id !== musica.id && m.categoria_id === musica.categoria_id)
        .flatMap((m) => m.respostas);
    }
    return musicas;
  } finally {
    banco.close();
  }
}
