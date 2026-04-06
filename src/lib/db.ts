import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";
import "../env"; // Validate environment variables (especially DATABASE_URL)

interface Global {
  prisma: PrismaClient;
}

declare const global: Global;

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma =
  global.prisma ||
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV === "development") global.prisma = prisma;

export { prisma as db };
