import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Helmet } from 'react-helmet-async';
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { InstagramBand } from "@/components/site/InstagramBand";
import { GoogleAdBanner } from "@/components/site/GoogleAdBanner";
import { OpeningStatus } from "@/components/site/OpeningStatus";
import { ContactForm } from "@/components/site/ContactForm";
import { MapPin, Phone, Clock, ArrowRight, Navigation, Quote, CheckCircle2 } from "lucide-react";

const MAPS_URL = "https://maps.app.goo.gl/pyZQw9YWaBreDnDaA";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit us | The Study Zone Library" },
      { name: "description", content: "Address, hours and directions for The Study Zone Library on Badnera Road, Amravati. Open daily 7:30 am – 10:30 pm." },
      { property: "og:title", content: "Visit Us — The Study Zone Library, Amravati" },
      { property: "og:description", content: "Badnera Rd, behind Durga Motors, Amravati. Open daily 7:30 am – 10:30 pm. Call 094221 55232." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitPage,
});

const siteUrl = "https://thestudyzonelibrary.onrender.com";
const ogImageUrl = `${siteUrl}/og-image.webp`;

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Study Zone Library",
  image: ogImageUrl,
  url: siteUrl,
  telephone: "+91 94221 55232",
  description: "Reading library near Badnera Road, Amravati with quiet study rooms, private cubicles, Wi‑Fi, CCTV, parking, and daily opening hours.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Badnera Road, behind Durga Motors, Sharda Vihar",
    addressLocality: "Amravati",
    addressRegion: "Maharashtra",
    postalCode: "444605",
    addressCountry: "IN",
  },
  areaServed: "Amravati",
  openingHours: "Mo-Su 07:30-22:30",
};

const hours = [
  ["Sunday", "7:30 am – 10:30 pm"],
  ["Monday", "7:30 am – 10:30 pm"],
  ["Tuesday", "7:30 am – 10:30 pm"],
  ["Wednesday", "7:30 am – 10:30 pm"],
  ["Thursday", "7:30 am – 10:30 pm"],
  ["Friday", "7:30 am – 10:30 pm"],
  ["Saturday", "7:30 am – 10:30 pm"],
] as const;

const testimonials = [
  { text: "Genuinely peaceful and well-maintained — my favourite place to study in the city.", by: "a regular member" },
  { text: "The separation between silent zone and discussion area is what sold me.", by: "a long-time member" },
  { text: "The atmosphere alone keeps me disciplined. I get so much more done here.", by: "a member preparing for exams" },
];

function VisitPage() {
  const [currentDay, setCurrentDay] = useState<number | null>(null);

  useEffect(() => {
    setCurrentDay(new Date().getDay());
  }, []);

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Reading Library near Badnera Road, Amravati | The Study Zone Library</title>
        <meta name="description" content="Reading library near Badnera Road, Amravati with a quiet study room, private cubicles, free Wi‑Fi, AC, CCTV, parking, and open hours from 7:30 am to 10:30 pm." />
        <link rel="canonical" href={`${siteUrl}/visit`} />
        <meta property="og:title" content="Reading Library near Badnera Road, Amravati | The Study Zone Library" />
        <meta property="og:description" content="Reading library near Badnera Road, Amravati with a quiet study room, private cubicles, free Wi‑Fi, AC, CCTV, parking, and open hours from 7:30 am to 10:30 pm." />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:url" content={`${siteUrl}/visit`} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <SiteHeader />

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pt-12 pb-8 md:pt-16 md:pb-12">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Visit us</p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-balance">
                Study zone in Sharda Vihar, Amravati
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
                Walk in, look around, and pick a private study cubicle. We are a quiet study room and reading library near Badnera Road, behind Durga Motors, open every day of the week for serious learners.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" bg-gold text-primary-foreground hover:bg-gold-soft>
                  <a href="tel:+919422155232" className="gap-2">
                    <Phone className="h-4 w-4" /> Call +91 94221 55232
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border">
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" className="gap-2">
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="md:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-elevated/70 p-8 shadow-[var(--shadow-elevated)]">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold mt-1" />
                <div>
                  <p className="font-serif text-xl">Address</p>
                  <p className="mt-1 text-muted-foreground leading-relaxed">
                    Badnera Rd, behind Durga Motors, Sharda Vihar, Amravati, Maharashtra 444605
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">Plus Code · WQ83+WJ Amravati</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border flex items-start gap-3">
                <Clock className="h-5 w-5 text-gold mt-1" />
                <div>
                  <p className="font-serif text-xl">Hours</p>
                  <p className="mt-2 text-sm font-medium text-gold">
                    <OpeningStatus openText="Open now" closedText="Closed now" />
                  </p>
                  <p className="mt-1 text-muted-foreground">Open every day · 7:30 am – 10:30 pm</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-border flex items-start gap-3">
                <Phone className="h-5 w-5 text-gold mt-1" />
                <div>
                  <p className="font-serif text-xl">Phone</p>
                  <a
                    href="tel:+919422155232"
                    className="mt-1 inline-block text-foreground hover:text-gold transition-colors"
                  >
                    +91 94221 55232
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MAP + HOURS */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="rounded-lg overflow-hidden ring-1 ring-border h-full min-h-[380px] bg-surface">
              <iframe
                title="Map to The Study Zone Library"
                src="https://www.google.com/maps?q=The+Study+Zone+Library,+Badnera+Road,+Amravati&output=embed"
                className="w-full h-full min-h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-lg border border-border bg-surface/60 p-8 h-full">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Weekly hours</p>
              <h2 className="mt-2 font-serif text-3xl">Open every day of the week.</h2>
              <p className="mt-3 text-sm font-medium text-gold">
                Today: <OpeningStatus openText="Open now" closedText="Closed now" />
              </p>
              <ul className="mt-6 divide-y divide-border">
                {hours.map(([day, time], index) => {
                  const isToday = currentDay === index;
                  return (
                    <li
                      key={day}
                      className={`flex items-center justify-between py-3 text-sm ${isToday ? "font-semibold" : ""}`}
                    >
                      <span
                        className={`flex items-center gap-2 ${isToday ? "text-foreground" : "text-foreground/90"}`}
                      >
                        {isToday && <CheckCircle2 className="h-4 w-4 text-gold" />}
                        {day}
                      </span>
                      <span className={`${isToday ? "text-foreground" : "text-muted-foreground"}`}>{time}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6">
                <Button asChild variant="outline" className="border-border w-full">
                  <a href={MAPS_URL} target="_blank" rel="noreferrer" className="gap-2">
                    <Navigation className="h-4 w-4" /> Open in Google Maps
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <GoogleAdBanner />

      {/* REVIEWS RECAP */}
      <section className="mx-auto max-w-7xl px-6 pb-4 pt-16 md:pt-20">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">In members' words</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl text-balance max-w-2xl">
            Rated 5.0 by the people who use it every day.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <article className="card-lift h-full rounded-lg border border-border bg-surface/60 p-8">
                <Quote className="h-6 w-6 text-gold" />
                <p className="mt-4 font-serif text-lg text-foreground/90 italic leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
                <p className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">— {t.by}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <InstagramBand compact />

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-12 md:pb-16">
        <Reveal className="rounded-2xl border border-gold/25 bg-gradient-to-br from-surface-elevated to-surface p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-balance">
                Ready to focus? Visit The Study Zone Library today.
              </h2>
              <p className="mt-4 text-muted-foreground max-w-xl">
                Badnera Rd, behind Durga Motors, Sharda Vihar, Amravati 444605.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Button asChild size="lg" bg-gold text-primary-foreground hover:bg-gold-soft>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="gap-2">
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-border">
                <a href="tel:+919422155232" className="gap-2">
                  <Phone className="h-4 w-4" /> Call Now <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT FORM */}
      <section className="mx-auto max-w-4xl px-6 pb-0">
        <Reveal>
          <div className="rounded-2xl border border-border/50 bg-surface/60 p-10 md:p-14">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Get in touch</p>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl text-balance">Have questions? Send us a message.</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}

export default VisitPage;
