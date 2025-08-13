import Fastify from 'fastify'
import cors from '@fastify/cors'
import { jobsRoutes } from './routes/jobs'
import { artworksRoutes } from './routes/artworks'
import { graphRoutes } from './routes/graph'

const app = Fastify({ logger: true })

app.register(cors, { origin: true })
app.register(jobsRoutes, { prefix: '/api/jobs' })
app.register(artworksRoutes, { prefix: '/api/artworks' })
app.register(graphRoutes, { prefix: '/api/graph' })

app.get('/health', async () => ({ ok: true }))

app.listen({ port: 5179, host: '0.0.0.0' }).catch((e)=>{ app.log.error(e); process.exit(1) })