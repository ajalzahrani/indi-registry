import { PrismaClient } from "../generated/prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("adminpassword", 10);

  // Create roles
  const adminRole = await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "Full system access",
    },
  });

  const employeeRole = await prisma.role.upsert({
    where: { name: "EMPLOYEE" },
    update: {},
    create: {
      name: "EMPLOYEE",
      description: "Basic access to report incidents and view own reports",
    },
  });

  const labUserRole = await prisma.role.upsert({
    where: { name: "LAB_USER" },
    update: {},
    create: {
      name: "LAB_USER",
      description: "Basic access patient entry",
    },
  });

  const InfecUserRole = await prisma.role.upsert({
    where: { name: "INFECTIOUS_DISEASE_USER" },
    update: {},
    create: {
      name: "INFECTIOUS_DISEASE_USER",
      description: "Basic access to infectious disease registry",
    },
  });

  // Create sample departments
  const itDepartment = await prisma.department.upsert({
    where: { name: "Information Technology" },
    update: {
      name: "Information Technology",
    },
    create: {
      name: "Information Technology",
    },
  });

  const labDepartment = await prisma.department.upsert({
    where: { name: "Laboratory" },
    update: {
      name: "Laboratory",
    },
    create: {
      name: "Laboratory",
    },
  });

  const InfecDepartment = await prisma.department.upsert({
    where: { name: "Infectious Disease" },
    update: {
      name: "Infectious Disease",
    },
    create: {
      name: "Infectious Disease",
    },
  });

  const diseaseCovid19 = await prisma.disease.upsert({
    where: { name: "COVID-19" },
    update: {
      name: "COVID-19",
      description:
        "COVID-19 is a respiratory disease caused by the SARS-CoV-2 virus.",
    },
    create: {
      name: "COVID-19",
      description:
        "COVID-19 is a respiratory disease caused by the SARS-CoV-2 virus.",
    },
  });

  const diseaseInfluenza = await prisma.disease.upsert({
    where: { name: "Influenza" },
    update: {
      name: "Influenza",
      description:
        "Influenza is a respiratory disease caused by the influenza virus.",
    },
    create: {
      name: "Influenza",
      description:
        "Influenza is a respiratory disease caused by the influenza virus.",
    },
  });

  const diseaseTuberculosis = await prisma.disease.upsert({
    where: { name: "Tuberculosis" },
    update: {
      name: "Tuberculosis",
      description:
        "Tuberculosis is a respiratory disease caused by the tuberculosis bacillus.",
    },
    create: {
      name: "Tuberculosis",
      description:
        "Tuberculosis is a respiratory disease caused by the tuberculosis bacillus.",
    },
  });

  const diseaseMalaria = await prisma.disease.upsert({
    where: { name: "Malaria" },
    update: {
      name: "Malaria",
      description:
        "Malaria is a parasitic disease caused by the Plasmodium parasite.",
    },
    create: {
      name: "Malaria",
      description:
        "Malaria is a parasitic disease caused by the Plasmodium parasite.",
    },
  });

  const diseaseHepatitis = await prisma.disease.upsert({
    where: { name: "Hepatitis" },
    update: {
      name: "Hepatitis",
      description: "Hepatitis is a viral disease that attacks the liver.",
    },
    create: {
      name: "Hepatitis",
      description: "Hepatitis is a viral disease that attacks the liver.",
    },
  });

  const diseaseDengueFever = await prisma.disease.upsert({
    where: { name: "DengueFever" },
    update: {
      name: "DengueFever",
      description:
        "Dengue Fever is a viral disease caused by the dengue virus.",
    },
    create: {
      name: "DengueFever",
      description:
        "Dengue Fever is a viral disease caused by the dengue virus.",
    },
  });

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      email: "admin@example.com",
      name: "Admin User",
      username: "admin",
      password: hashedPassword,
      roleId: adminRole.id,
    },
    create: {
      email: "admin@example.com",
      name: "Admin User",
      username: "admin",
      password: hashedPassword,
      roleId: adminRole.id,
    },
  });

  const labUser = await prisma.user.upsert({
    where: { email: "lab@id.com" },
    update: {
      email: "lab@id.com",
      name: "Lab User",
      username: "lab",
      password: hashedPassword,
      roleId: labUserRole.id,
      departmentId: labDepartment.id,
    },
    create: {
      email: "lab@id.com",
      name: "Lab User",
      username: "lab",
      password: hashedPassword,
      roleId: labUserRole.id,
      departmentId: labDepartment.id,
    },
  });

  const infecUser = await prisma.user.upsert({
    where: { email: "infec@id.com" },
    update: {
      email: "infec@id.com",
      name: "Infec User",
      username: "infec",
      password: hashedPassword,
      roleId: InfecUserRole.id,
      departmentId: InfecDepartment.id,
    },
    create: {
      email: "infec@id.com",
      name: "Infec User",
      username: "infec",
      password: hashedPassword,
      roleId: InfecUserRole.id,
      departmentId: InfecDepartment.id,
    },
  });

  const permissions = [
    // Admin permissions
    {
      code: "admin:all",
      name: "Manage All",
      description: "Ability to view all pages",
    },
    {
      code: "manage:management",
      name: "Manage System",
      description: "Ability to view management and users pages",
    },
    {
      code: "manage:users",
      name: "Manage users",
      description: "Ability to view users pages",
    },
    {
      code: "manage:roles",
      name: "Manage roles",
      description: "Ability to view roles pages",
    },
    {
      code: "manage:departments",
      name: "Manage Departments",
      description: "Ability to view departments pages",
    },
    {
      code: "manage:permissions",
      name: "Manage Permissions",
      description: "Ability to view permissions pages",
    },
    {
      code: "manage:reports",
      name: "Manage Reports",
      description: "Ability to view reports pages",
    },
    {
      code: "manage:dashboards",
      name: "Manage Dashboards",
      description: "Ability to view dashboards pages",
    },
    {
      code: "manage:lab",
      name: "Manage Lab",
      description: "Ability to view lab pages",
    },
    {
      code: "manage:diseases",
      name: "Manage Disease",
      description: "Ability to view disease pages",
    },
    {
      code: "manage:registry",
      name: "Manage Registry",
      description: "Ability to view registry pages",
    },
  ];

  console.log("Creating permissions...");
  const createdPermissions = [];

  for (const perm of permissions) {
    const permission = await prisma.permission.upsert({
      where: { code: perm.code },
      update: perm,
      create: perm,
    });
    createdPermissions.push(permission);
  }

  const rolePermissions = {
    ADMIN: ["admin:all"],
    EMPLOYEE: ["manage:employees", "manage:reports", "manage:dashboard"],
    LAB_USER: ["manage:lab", "manage:reports", "manage:dashboard"],
    INFECTIOUS_DISEASE_USER: [
      "manage:registry",
      "manage:diseases",
      "manage:dashboard",
    ],
  };

  console.log("Assigning permissions to roles...");

  // Clear existing role-permission associations first to avoid duplicates
  await prisma.rolePermission.deleteMany({});

  // Create role-permission associations
  for (const [roleName, permCodes] of Object.entries(rolePermissions)) {
    const role = await prisma.role.findUnique({
      where: { name: roleName },
    });

    if (!role) {
      console.log(`Role ${roleName} not found, skipping permission assignment`);
      continue;
    }

    for (const permCode of permCodes) {
      const permission = await prisma.permission.findUnique({
        where: { code: permCode },
      });

      if (!permission) {
        console.log(`Permission ${permCode} not found, skipping`);
        continue;
      }

      await prisma.rolePermission.create({
        data: {
          roleId: role.id,
          permissionId: permission.id,
        },
      });
    }
  }

  console.log("Permissions assigned successfully");

  console.log("Seeding completed successfully");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
