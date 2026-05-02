import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function BrowseReportsPage() {
  const reports = await prisma.report.findMany({
    where: { status: "PUBLISHED", privacy: "public" },
    include: { items: true, media: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Navbar />
      <section className="max-w-6xl mx-auto py-20 px-4">
        <h1 className="text-3xl font-bold text-gold-400 text-center font-arabic">تصفح البلاغات</h1>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reports.map((report) => (
            <Card key={report.id} className="flex flex-col">
              {report.media[0] && (
                <img src={report.media[0].url} alt="" className="rounded-xl h-40 object-cover -m-6 mb-4" />
              )}
              <Badge variant="gold" className="self-start mb-2">
                {report.type === "LOST" ? "مفقود" : "معثور عليه"}
              </Badge>
              <h3 className="font-bold text-white text-sm">{report.title}</h3>
              <p className="text-xs text-gray-400 mt-1">{report.area}، {report.governorate}</p>
              <p className="text-xs text-gray-500 mt-2">{formatDate(report.createdAt)}</p>
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}