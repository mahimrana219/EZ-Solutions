import type { Metadata } from "next";
import { ogImage } from "@/lib/og";
import { DemoScheduler } from "@/components/sections/DemoScheduler";
import { PageHero } from "@/components/sections/PageHero";

const description = "Pick a date and time, then enter your details. You and our team will both receive a Google Meet link by email.";

export const metadata: Metadata = {
  title: "Schedule a Demo",
  description,
  alternates: { canonical: "/schedule-demo" },
  openGraph: { title: "Schedule a Demo | EZ Solutions", description, url: "/schedule-demo", images: [ogImage] },
};

export default function ScheduleDemoPage() {
  return (
    <>
      <PageHero eyebrow="Book a Demo" title="Schedule a 1-on-1 demo of EZ Solutions" description={description} />
      <section aria-label="Demo booking" className="container-x pb-28">
        <DemoScheduler />
      </section>
    </>
  );
}
