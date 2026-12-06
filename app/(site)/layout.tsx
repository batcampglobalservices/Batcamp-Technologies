import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileDock } from "@/components/layout/MobileDock";
import { CursorFollower, ScrollProgress } from "@/components/motion/Interactive";
import { Tracker } from "@/components/analytics/Tracker";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Header />
      {children}
      <Footer />
      <CursorFollower />
      <MobileDock />
      <Tracker />
    </>
  );
}
