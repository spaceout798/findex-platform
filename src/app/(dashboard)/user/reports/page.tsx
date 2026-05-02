import { DashboardShell } from "@/components/layout/DashboardShell";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { redirect } from "next/navigation";

export default async function UserReportsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const reports = await prisma.report.findMany({
    where: { authorId: session.user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <DashboardShell title="بلاغاتي" role="USER">
      <div className="mb-6">
        <Link href="/user/reports/new">
          <Button variant="gold">إنشاء بلاغ جديد</Button>
        </Link>
      </div>
      {reports.length === 0 ? (
        <p className="text-gray-400">لا توجد بلاغات بعد.</p>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <Card key={report.id}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-white">{report.title}</h3>
                  <p className="text-sm text-gray-400 mt-1">
                    {report.type === "LOST" ? "مفقود" : report.type === "FOUND" ? "معثور" : report.type === "STOLEN" ? "مسروق" : "قيم"} · {report.area}، {report.governorate}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{report.createdAt.toLocaleDateString("ar-EG")}</p>
                </div>
                <Badge>{report.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
