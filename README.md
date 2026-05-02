# Findex Platform

Arabic-first anti-theft and recovery platform focused on jewelry and gold shops in Egypt.

## Requirements

- Node.js 20+
- PostgreSQL database, or a hosted PostgreSQL service such as Neon or Supabase

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create your environment file:

```bash
cp .env.example .env
```

3. Put your PostgreSQL connection string in `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/findex"
NEXTAUTH_SECRET="change-this-secret"
NEXTAUTH_URL="http://localhost:3000"
```

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Push/migrate database schema:

```bash
npx prisma db push
```

or:

```bash
npx prisma migrate dev --name init
```

6. Seed demo data:

```bash
npm run db:seed
```

7. Start development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Demo Accounts

All seeded accounts use this password:

```text
password123
```

- Admin: `admin@findex.com`
- Moderator: `moderator@findex.com`
- User: `user@findex.com`
- Shop: `shop@findex.com`

## Important Notes

- This is an MVP/prototype codebase generated from file-by-file code prompts.
- Manual payment and AI features are placeholders for future real integrations.
- For production, replace local upload storage with S3, Cloudinary, Supabase Storage, or another managed file storage service.
- For production, connect a real payment gateway such as Paymob, Fawry, Stripe, or another provider.
