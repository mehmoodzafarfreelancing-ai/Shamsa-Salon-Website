import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background-alt">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-light/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8 lg:gap-16">
        <div className="animate-fade-in-up order-1 flex flex-col gap-6">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-dark">
            Welcome to Shamsa
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            Enhance Your Natural Beauty at Shamsa Beauty Salon.
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-muted">
            Expert bridal makeup, skin care, and hair styling in the heart of
            Walton.
          </p>
          <div className="pt-2">
            <Button href={WHATSAPP_URL} external className="text-base">
              Book Your Appointment
            </Button>
          </div>
        </div>

        <div className="animate-fade-in-up order-2 md:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-card-border bg-gradient-to-br from-primary-light/40 via-background to-accent/30 shadow-xl md:max-w-none">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
              alt="Elegant beauty salon interior with soft lighting"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
