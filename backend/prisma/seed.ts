import { PrismaClient } from "@prisma/client";
import {
  seedPlans,
  seedTrainers,
  seedSchedule,
} from "../src/services/planService";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding plans...");
  await seedPlans();
  await seedTrainers();
  await seedSchedule();
  const planCount = await prisma.plan.count();
  const trainerCount = await prisma.trainer.count();
  const classCount = await prisma.classSession.count();
  console.log(
    `Seeded ${planCount} plans, ${trainerCount} trainers, ${classCount} classes.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
