import { FastifyInstance } from 'fastify'

export async function graphRoutes(app: FastifyInstance) {
  app.get('/', async () => ({ nodes: [], edges: [] }))
}