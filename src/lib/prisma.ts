// lib/prisma.ts
import { PrismaClient } from "../../generated/prisma/client";

const prismaClientSingleton = () => {
  const prisma = new PrismaClient();

  // Note: $use middleware was deprecated in Prisma 5.0+ and removed in later versions
  // If you need auto-generation of occurrenceId, implement it in your application logic
  // or use Prisma's @default() with a custom function in your schema

  return prisma;
};

const globalForPrisma = global as unknown as {
  prisma: ReturnType<typeof prismaClientSingleton>;
};
export const prisma = globalForPrisma.prisma || prismaClientSingleton();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
