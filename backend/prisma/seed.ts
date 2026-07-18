import { PrismaClient } from "@prisma/client";
import { seedPlans } from "../src/services/planService";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding plans...");
  await seedPlans();
  const count = await prisma.plan.count();
  console.log(`Seeded ${count} plans.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
