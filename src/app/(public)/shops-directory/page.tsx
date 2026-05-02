import { prisma } from "@/lib/db";
import { Card } from "@/components/ui/Card";
import { VerifiedBadge } from "@/components/ui/Badge";
import { Store } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default async function ShopsDirectoryPage() {
  const shops = await prisma.jewelryShop.findMany({
    where: { verified: true },
    include: { user: { select: { name: true } } },
  });

  return (
    <>
      <Navbar />
      <section className="max-w-6xl mx-auto py-20 px-4">
        <h1 className="text-3xl font-bold text-gold-400 text-center font-arabic">دليل المحلات الموثوقة</h1>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {shops.map((shop) => (
            <Card key={shop.id} className="text-center">
              <Store className="mx-auto text-gold-400 mb-3" size={32} />
              <h3 className="font-bold text-white">{shop.shopName}</h3>
              <p className="text-sm text-gray-400">{shop.area}، {shop.governorate}</p>
              {shop.verified && <VerifiedBadge className="mt-2" />}
            </Card>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}