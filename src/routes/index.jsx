import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import Listings from "@/components/site/Listings";
import Guidance from "@/components/site/Guidance";
import Process from "@/components/site/Process";
import AboutJackie from "@/components/site/AboutJackie";
import RecentSales from "@/components/site/RecentSales";
import ConsultationSection from "@/components/site/ConsultationSection";
import SiteFooter from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jackie Chang | Central Florida Real Estate" },
      {
        name: "description",
        content:
          "Stop searching and start living in Central Florida. Jackie Chang helps Orlando move-up buyers in Winter Park, Lake Nona, Windermere, Dr. Phillips and Kissimmee.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Listings />
        <Guidance />
        <Process />
        <AboutJackie />
        <RecentSales />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </div>
  );
}