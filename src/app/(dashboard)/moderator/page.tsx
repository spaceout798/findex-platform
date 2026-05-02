import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/db";

export default async function ModeratorDashboard() {
  const flagged = await prisma.report.count({ where: { status: "FLAGGED" } });
  const claims = await prisma.claim.count({ where: { status: "SUBMITTED" } });

  return (
    <DashboardShell title="لوحة تحكم المراجعة" role="MODERATOR">
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <p className="text-gray-400">بلاغات معلّمة</p>
          <p className="text-2xl font-bold text-white">{flagged}</p>
        </Card>
        <Card>
          <p className="text-gray-400">مطالبات جديدة</p>
          <p className="text-2xl font-bold text-white">{claims}</p>
        </Card>
      </div>
    </DashboardShell>
  );
}