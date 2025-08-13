import { FastifyInstance } from 'fastify'

export async function jobsRoutes(app: FastifyInstance) {
  app.get('/:id', async (req) => ({ id: (req.params as any).id, status: 'stub' }))
  
  app.get('/:id/stream', async (_req, res) => {
    res.raw.setHeader('Content-Type', 'text/event-stream')
    res.raw.setHeader('Cache-Control', 'no-cache')
    res.raw.write(`event: message
data: {"status":"connected"}

`)
  })
}