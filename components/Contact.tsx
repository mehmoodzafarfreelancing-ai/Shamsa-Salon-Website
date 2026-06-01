import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ADDRESS,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  TEL_URL,
  WHATSAPP_URL,
} from "@/lib/constants";

export function Contact() {
  return (
    <section id="contact" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-dark">
            Get in Touch
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Visit Us
          </h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex gap-4 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-dark">
                <Phone className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Phone
                </h3>
                <p className="mt-1 text-muted">{PHONE_DISPLAY}</p>
                <Button href={TEL_URL} variant="outline" className="mt-4">
                  Click to Call
                </Button>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-dark">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Address
                </h3>
                <p className="mt-1 leading-relaxed text-muted">{ADDRESS}</p>
              </div>
            </div>

            <Button href={WHATSAPP_URL} external className="w-full sm:w-auto">
              <MessageCircle className="mr-2 h-5 w-5" aria-hidden />
              Message on WhatsApp
            </Button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-card-border shadow-sm">
            <iframe
              title="Shamsa Beauty Salon location on Google Maps"
              src={MAPS_EMBED_URL}
              className="aspect-video h-full min-h-[280px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
