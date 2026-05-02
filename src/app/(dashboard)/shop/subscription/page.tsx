import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Badge } from "@/components/ui/Badge";
import { redirect } from "next/navigation";

export default async function ShopSubscriptionPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const shop = await prisma.jewelryShop.findUnique({
    where: { userId: session.user.id },
    include: { subscription: { include: { plan: true } } },
  });

  const plans = await prisma.subscriptionPlan.findMany({ where: { active: true } });

  return (
    <DashboardShell title="الاشتراك" role="SHOP">
      {shop?.subscription?.status === "ACTIVE" ? (
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400">الباقة الحالية</p>
              <p className="text-xl font-bold text-white">{shop.subscription.plan.name}</p>
              <p className="text-sm text-gray-300">
                تنتهي في {shop.subscription.endDate.toLocaleDateString("ar-EG")}
              </p>
            </div>
            <Badge variant="gold">نشط</Badge>
          </div>
        </Card>
      ) : (
        <div>
          <p className="text-red-400 mb-6">لا يوجد اشتراك نشط. اختر باقة للاستمرار.</p>
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.id} className="text-center">
                <h3 className="font-bold text-lg text-white">{plan.name}</h3>
                <p className="text-2xl font-bold text-gold-400 my-2">
                  {plan.priceEGP} ج.م
                </p>
                <p className="text-sm text-gray-400">لكل {plan.durationDays} يوم</p>
                <Button variant="gold" size="sm" className="w-full mt-4">اشترك الآن</Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
