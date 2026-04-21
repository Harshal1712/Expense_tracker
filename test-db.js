import 'dotenv/config'
import { prisma } from './lib/prisma.ts'

async function testConnection() {
  try {
    await prisma.$connect()
    console.log('Database connected successfully!')
    // Try a simple query
    const users = await prisma.user.findMany()
    console.log('Users:', users)
    await prisma.$disconnect()
  } catch (error) {
    console.error('Database connection failed:', error)
  }
}

testConnection()