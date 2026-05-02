import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Bell } from "lucide-react";
import { redirect } from "next/navigation";

export default async function NotificationsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const notifications = await prisma.notification.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardShell title="الإشعارات" role="USER">
      {notifications.length === 0 ? (
        <div className="text-gray-400 text-center py-12">
          <Bell className="mx-auto mb-4" size={32} />
          لا توجد إشعارات
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => (
            <Card key={notif.id} className="flex items-start gap-4">
              <Bell className="text-gold-400 mt-1" size={20} />
              <div className="flex-1">
                <p className="font-medium text-white">{notif.title}</p>
                <p className="text-sm text-gray-400">{notif.message}</p>
                <p className="text-xs text-gray-500 mt-1">{formatDate(notif.createdAt)}</p>
              </div>
              {!notif.read && <span className="w-2 h-2 bg-gold-500 rounded-full mt-1" />}
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
