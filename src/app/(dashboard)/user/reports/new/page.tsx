import { DashboardShell } from "@/components/layout/DashboardShell";
import { ReportForm } from "@/components/forms/ReportForm";

export default function NewReportPage() {
  return (
    <DashboardShell title="إنشاء بلاغ جديد" role="USER">
      <ReportForm />
    </DashboardShell>
  );
}