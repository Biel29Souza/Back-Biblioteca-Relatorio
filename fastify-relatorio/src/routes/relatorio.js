// src/routes/relatorio.js
import { buscarUsuarios } from '../services/usuarios.js';
import { buscarLivros } from '../services/livros.js';
import { buscarEstoque } from '../services/estoque.js';
import { buscarAtrasos } from '../services/atrasos.js';
import { buscarMultas } from '../services/multas.js';

export default async function (fastify, opts) {
  fastify.get('/relatorio', async (request) => {
    const idUsuario = 1; // Exemplo fixo, pode vir de autenticação futuramente

    const [usuarios, livros, estoque, atrasos, multas] = await Promise.all([
      buscarUsuarios(),
      buscarLivros(),
      buscarEstoque(),
      buscarAtrasos(),
      buscarMultas()
    ]);

    const relatorio = {
      totalUsuarios: usuarios.length,
      totalLivros: livros.length,
      totalEstoque: estoque.reduce((acc, item) => acc + item.quantidade, 0),
      totalAtrasos: atrasos.length,
      totalMultas: multas.reduce((acc, m) => acc + m.valor, 0)
    };

    await fastify.prisma.historico.create({
      data: {
        idUsuario,
        nomeRelatorio: 'Relatório Geral',
        tipoRelatorio: 'consulta',
        dataGerado: new Date()
      }
    });

    return relatorio;
  });
}
