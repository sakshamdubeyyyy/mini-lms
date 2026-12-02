import 'dotenv/config'
import bcrypt from 'bcryptjs'
import prisma from '../src/config/database.js'

async function main() {
  const name = process.env.ADMIN_NAME
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD

  if (!name || !email || !password) {
    throw new Error('Admin environment variables are missing')
  }

  const hashedPassword = await bcrypt.hash(password, 12)

  const admin = await prisma.user.upsert({
    where: {
      email,
    },

    update: {
      name,
      role: 'ADMIN',
    },

    create: {
      name,
      email,
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log('Admin account seeded successfully')
  console.log('Admin email:', admin.email)
}

main()
  .catch((error) => {
    console.error('Seeding failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })