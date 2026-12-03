import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  console.log('Iniciando povoamento do banco...')
  await prisma.filme.deleteMany()

  const filmesIniciais = [
    { titulo: 'Matrix', genero: 'Ficção Científica', ano: 1999 },
    { titulo: 'O Poderoso Chefão', genero: 'Drama', ano: 1972 },
    { titulo: 'Interstellar', genero: 'Ficção Científica', ano: 2014 },
    { titulo: 'De Volta para o Futuro', genero: 'Aventura', ano: 1985 },
    { titulo: 'Pulp Fiction', genero: 'Crime', ano: 1994 },
    { titulo: 'O Senhor dos Anéis', genero: 'Fantasia', ano: 2001 },
    { titulo: 'Gladiador', genero: 'Ação', ano: 2000 },
    { titulo: 'Inception', genero: 'Sci-Fi', ano: 2010 },
    { titulo: 'Clube da Luta', genero: 'Drama', ano: 1999 },
    { titulo: 'Forrest Gump', genero: 'Drama', ano: 1994 }
  ]

  await prisma.filme.createMany({ data: filmesIniciais })
  console.log('Seed concluído com sucesso: 10 filmes inseridos.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })