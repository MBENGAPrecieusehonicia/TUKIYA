import { PrismaClient } from '@prisma/client';

// Déclare une variable globale pour stocker l'instance de Prisma
declare global {
  var prisma: PrismaClient | undefined;
}

// Crée l'instance de Prisma, en la réutilisant si elle existe déjà (en développement)
const prisma = global.prisma || new PrismaClient();

// En environnement de développement, assigne l'instance à la variable globale
if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma;
}

export default prisma;