const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const email = "j.vance@saintethereal.med";
  const password = "admin"; // In production, hash this!
  
  const doctor = await prisma.doctor.upsert({
    where: { email },
    update: { password },
    create: {
      name: "Dr. Julian Vance",
      email,
      password,
      role: "Chief of Surgery",
      department: "Clinical Operations",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
    }
  });

  console.log("Verified clinical identity for:", doctor.name);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
