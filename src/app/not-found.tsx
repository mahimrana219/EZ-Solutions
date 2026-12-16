import { MagneticButton } from "@/components/ui/MagneticButton";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(221_231_255/0.9),transparent)]" />
      <div className="container-x relative text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="display-xl mt-6 text-accent-gradient">Not found.</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          This page isn&apos;t part of the new site yet — or it never existed.
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <MagneticButton href="/" arrow>Back home</MagneticButton>
          <MagneticButton href="/contact" variant="ghost">Contact us</MagneticButton>
        </div>
      </div>
    </section>
  );
}
