import { SERVICES } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-dark">
            Our Services
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Beauty Treatments Tailored for You
          </h2>
          <p className="mt-4 text-muted">
            From everyday grooming to your dream bridal look, we offer expert
            care in a welcoming, luxurious setting.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.name}
                className="group rounded-2xl border border-card-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex rounded-xl bg-primary/15 p-3 text-primary-dark transition-colors group-hover:bg-primary/25">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
