import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function UserDashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const reportsCount = await prisma.report.count({ where: { authorId: session.user.id } });
  const notificationsCount = await prisma.notification.count({ where: { userId: session.user.id, read: false } });

  return (
    <DashboardShell title="لوحة تحكم المستخدم" role="USER">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <p className="text-gray-400">بلاغاتي</p>
          <p className="text-2xl font-bold text-white">{reportsCount}</p>
        </Card>
        <Card>
          <p className="text-gray-400">إشعارات غير مقروءة</p>
          <p className="text-2xl font-bold text-white">{notificationsCount}</p>
        </Card>
      </div>
    </DashboardShell>
  );
}
