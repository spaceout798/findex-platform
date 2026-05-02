import { PrismaClient, Role, PaymentMethod, SubscriptionStatus, ReportType, ReportStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create roles (not stored in DB, but used in user seeding)
  const passwordHash = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@findex.com' },
    update: {},
    create: {
      email: 'admin@findex.com',
      passwordHash,
      name: 'Admin User',
      role: Role.ADMIN,
    },
  });

  const moderator = await prisma.user.upsert({
    where: { email: 'moderator@findex.com' },
    update: {},
    create: {
      email: 'moderator@findex.com',
      passwordHash,
      name: 'Moderator User',
      role: Role.MODERATOR,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@findex.com' },
    update: {},
    create: {
      email: 'user@findex.com',
      passwordHash,
      name: 'Fatima Ali',
      phone: '0100000001',
      role: Role.USER,
    },
  });

  const shopUser = await prisma.user.upsert({
    where: { email: 'shop@findex.com' },
    update: {},
    create: {
      email: 'shop@findex.com',
      passwordHash,
      name: 'Gold Palace',
      role: Role.SHOP,
    },
  });

  const shop = await prisma.jewelryShop.upsert({
    where: { userId: shopUser.id },
    update: {},
    create: {
      userId: shopUser.id,
      shopName: 'Gold Palace',
      address: '15 Tahrir St, Downtown',
      governorate: 'Cairo',
      area: 'Downtown',
      phone: '0100000002',
      verified: true,
      badgeActive: true,
    },
  });

  // Subscription plans
  const planBasic = await prisma.subscriptionPlan.upsert({
    where: { id: 'plan-basic' },
    update: {},
    create: {
      id: 'plan-basic',
      name: 'Basic',
      durationDays: 30,
      priceEGP: 500,
      features: ['basic alerts', 'limited reports'],
    },
  });

  const planPremium = await prisma.subscriptionPlan.upsert({
    where: { id: 'plan-premium' },
    update: {},
    create: {
      id: 'plan-premium',
      name: 'Premium',
      durationDays: 90,
      priceEGP: 1200,
      features: ['priority alerts', 'unlimited reports', 'badge'],
    },
  });

  const planEnterprise = await prisma.subscriptionPlan.upsert({
    where: { id: 'plan-enterprise' },
    update: {},
    create: {
      id: 'plan-enterprise',
      name: 'Enterprise',
      durationDays: 365,
      priceEGP: 4000,
      features: ['all features', 'dedicated support', 'multi-branch'],
    },
  });

  // Active subscription for shop
  await prisma.subscription.upsert({
    where: { shopId: shop.id },
    update: {},
    create: {
      shopId: shop.id,
      planId: planPremium.id,
      startDate: new Date(),
      endDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      status: SubscriptionStatus.ACTIVE,
    },
  });

  // Boost packages
  const boostPackages = [
    { days: 3, priceEGP: 100, description: 'Featured for 3 days' },
    { days: 7, priceEGP: 200, description: 'Featured for 7 days' },
    { days: 14, priceEGP: 350, description: 'Featured for 14 days' },
    { days: 30, priceEGP: 600, description: 'Featured for 30 days' },
  ];

  for (const pkg of boostPackages) {
    await prisma.boostPackage.upsert({
      where: { days: pkg.days },
      update: { priceEGP: pkg.priceEGP },
      create: pkg,
    });
  }

  // Sample lost report
  const report1 = await prisma.report.upsert({
    where: { id: 'demo-report-1' },
    update: {},
    create: {
      id: 'demo-report-1',
      type: ReportType.LOST,
      authorId: user.id,
      title: 'Lost Gold Bracelet',
      description: 'Lost a 21k gold bracelet with a small diamond charm near City Stars Mall.',
      location: 'City Stars Mall',
      governorate: 'Cairo',
      area: 'Nasr City',
      privacy: 'public',
      status: ReportStatus.PUBLISHED,
      items: {
        create: {
          itemType: 'bracelet',
          metalType: 'gold',
          approxWeight: 15.5,
          color: 'yellow',
          stones: 'diamond',
          engravings: 'Zainab',
          brand: 'Lazurde',
        },
      },
      media: {
        create: [
          { url: 'https://picsum.photos/400/300?random=1', type: 'photo' },
          { url: 'https://picsum.photos/400/300?random=2', type: 'photo' },
        ],
      },
    },
  });

  console.log('Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });