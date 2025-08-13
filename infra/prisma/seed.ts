import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const subjects = ['flamingo','desert','nebula','portrait','city','forest','ocean','totem','mandala','sunset']
const mediums = ['oil','acrylic','ink','digital','mixed']
const moods = ['serene','melancholic','vibrant','mystical','brooding','playful']

const hex = () => `#${Math.floor(Math.random()*0xffffff).toString(16).padStart(6,'0')}`
const rand = <T,>(a:T[], n:number)=>Array.from({length:n}, ()=>a[Math.floor(Math.random()*a.length)])

const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')

const embed=(d=128)=>JSON.stringify(Array.from({length:d}, ()=>Number((Math.random()*2-1).toFixed(6))))

async function main(){
  for(let i=0;i<50;i++){
    const title=`Seed Piece ${i+1}`
    const pal=[hex(),hex(),hex()]
    const slug=slugify(`${title}-${Date.now()}-${i}`)
    await prisma.artwork.create({data:{
      title, slug, description:'Seeded artwork',
      dominantHex: pal[0], 
      paletteHex: JSON.stringify(pal),
      mood: JSON.stringify(rand(moods,2)), 
      mediums: JSON.stringify(rand(mediums,1)), 
      subjects: JSON.stringify(rand(subjects,2)),
      originalUrl:`https://picsum.photos/seed/${slug}/2000/1400`,
      webUrl:`https://picsum.photos/seed/${slug}/1600/900`,
      thumbUrl:`https://picsum.photos/seed/${slug}/400/300`,
      aiTags: JSON.stringify(['seed','dev','preview']), 
      embeddings: embed(128)
    }})
  }
}

main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect())