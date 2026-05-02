import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/db";

export default async function AdminDashboard() {
  const users = await prisma.user.count();
  const shops = await prisma.jewelryShop.count();
  const reports = await prisma.report.count();

  return (
    <DashboardShell title="لوحة تحكم الإدارة" role="ADMIN">
      <div className="grid grid-cols-3 gap-6">
        <Card><p>المستخدمين</p><p className="text-2xl font-bold">{users}</p></Card>
        <Card><p>المحلات</p><p className="text-2xl font-bold">{shops}</p></Card>
        <Card><p>البلاغات</p><p className="text-2xl font-bold">{reports}</p></Card>
      </div>
    </DashboardShell>
  );
}