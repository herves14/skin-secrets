import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('BismidAdmin2025!', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@bismidSkin Secrets.com' },
    update: {},
    create: {
      nom: 'Admin',
      email: 'admin@bismidSkin Secrets.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin créé :', admin.email)
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => await prisma.$disconnect())