import { Sparkles } from "lucide-react";

export function About() {
  return (
    <section id="about" className="bg-background-alt py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-6 inline-flex rounded-full bg-primary/15 p-3 text-primary-dark">
            <Sparkles className="h-6 w-6" aria-hidden />
          </div>
          <p className="text-sm font-medium uppercase tracking-widest text-primary-dark">
            About Us
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
            Your Trusted Beauty Destination in Walton
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            At Shamsa Beauty Salon, we believe every client deserves to feel
            confident and radiant. Our experienced team combines professional
            techniques with a warm, personalized approach — whether you are
            preparing for your wedding day or treating yourself to a relaxing
            facial.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Conveniently located in Railway Officers Colony, Walton Lahore Cantt,
            we welcome you to experience beauty care that feels luxurious,
            feminine, and truly attentive to you.
          </p>
        </div>
      </div>
    </section>
  );
}
