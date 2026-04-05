import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Testing InventoryItem.findMany()...');
  try {
    const items = await prisma.inventoryItem.findMany();
    console.log('Success!', items.length, 'items found.');
    console.log(items);
  } catch (err: any) {
    console.error('ERROR:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
