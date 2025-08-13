import { FastifyInstance } from 'fastify'
import { prisma } from '../lib/prisma'

export async function artworksRoutes(app: FastifyInstance) {
  app.get('/', async (req) => {
    const { q, limit = '120' } = (req.query as any) || {}
    const take = Math.min(Number(limit) || 120, 500)
    const items = await prisma.artwork.findMany({
      where: q ? { OR:[
        { title: { contains: q as string } },
        { subjects: { contains: q as string } },
        { aiTags: { contains: q as string } },
      ]} : undefined,
      orderBy: { uploadedAt: 'desc' },
      take,
      select: {
        id:true, slug:true, title:true, dominantHex:true, webUrl:true, thumbUrl:true,
        paletteHex:true, mood:true,
        variants:{ select:{ id:true, webUrl:true, thumbUrl:true, type:true }, take:1 },
      },
    })
    return { items: items.map(a=>({
      id:a.id, slug:a.slug, title:a.title ?? 'Untitled', color:a.dominantHex ?? '#8899aa',
      texture:a.webUrl, variantTexture:a.variants[0]?.webUrl,
      paletteHex: a.paletteHex ? JSON.parse(a.paletteHex) : [],
      mood: a.mood ? JSON.parse(a.mood) : [],
    })) }
  })

  app.get('/:slug', async (req, res) => {
    const { slug } = req.params as any
    const art = await prisma.artwork.findUnique({ where:{ slug }, include:{ variants:true, mockups:true, series:true } })
    if (!art) return res.code(404).send({ error: 'Not found' })
    return { artwork: art }
  })
}