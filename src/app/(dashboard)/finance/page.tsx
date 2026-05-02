import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { prisma } from "@/lib/db";

export default async function FinanceDashboard() {
  const pending = await prisma.payment.count({ where: { status: "UNDER_REVIEW" } });
  const total = await prisma.payment.aggregate({ _sum: { amount: true }, where: { status: "SUCCESSFUL" } });

  return (
    <DashboardShell title="لوحة التحكم المالية" role="FINANCE">
      <div className="grid grid-cols-2 gap-6">
        <Card><p>مدفوعات قيد المراجعة</p><p className="text-2xl font-bold">{pending}</p></Card>
        <Card><p>إجمالي المدفوعات الناجحة</p><p className="text-2xl font-bold">{total._sum.amount ?? 0} ج.م</p></Card>
      </div>
    </DashboardShell>
  );
}