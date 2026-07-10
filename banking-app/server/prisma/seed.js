import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../src/utils/auth.js';

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.user.findUnique({
    where: { email: 'admin@bankapp.com' },
  });

  if (existing) {
    console.log('Admin user already exists');
    return;
  }

  const passwordHash = await hashPassword('AdminPassword123!');

  await prisma.user.create({
    data: {
      email: 'admin@bankapp.com',
      password: passwordHash,
      firstName: 'System',
      lastName: 'Admin',
      role: 'ADMIN',
    },
  });

  console.log('Admin user seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
