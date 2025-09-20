// server.js
import Fastify from 'fastify';
import { PrismaClient } from '@prisma/client';
import relatorio from './src/routes/relatorio.js';

const fastify = Fastify({ logger: true });
fastify.decorate('prisma', new PrismaClient());

fastify.register(relatorio);

fastify.listen({ port: 3000 }, err => {
  if (err) throw err;
});
