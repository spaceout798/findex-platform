import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";

export default async function ShopDashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const shop = await prisma.jewelryShop.findUnique({
    where: { userId: session.user.id },
    include: { subscription: true },
  });

  return (
    <DashboardShell title="لوحة تحكم المحل" role="SHOP">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Card>
          <p className="text-gray-400">حالة الاشتراك</p>
          <p className="text-2xl font-bold text-white">
            {shop?.subscription?.status === "ACTIVE" ? "نشط" : "غير نشط"}
          </p>
        </Card>
        <Card>
          <p className="text-gray-400">البلاغات القريبة</p>
          <p className="text-2xl font-bold text-white">0</p>
        </Card>
      </div>
    </DashboardShell>
  );
}
