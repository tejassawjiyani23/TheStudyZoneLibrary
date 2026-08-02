import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@/lib/SimpleLink";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { ImageCarousel } from "@/components/site/ImageCarousel";
import { GoogleAdBanner } from "@/components/site/GoogleAdBanner";
import { Star, VolumeX, Users2, LayoutGrid, Leaf, Wifi, Thermometer, Droplet, Shield, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import photo1 from "@/assets/StudyZone1.webp";
import photo2 from "@/assets/StudyZone2.webp";
import photo3 from "@/assets/StudyZone3.webp";
import photo4 from "@/assets/StudyZone4.webp";
import { Helmet } from 'react-helmet-async';

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About us | The Study Zone Library" },
      { name: "description", content: "The philosophy behind The Study Zone Library: a quiet, disciplined reading library designed for serious students in Amravati." },
      { property: "og:title", content: "About — The Study Zone Library, Amravati" },
      { property: "og:description", content: "Quiet by design, disciplined by intention. Meet the reading library rated 5.0 by its members." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const STATIC_RATING = 5.0;
const STATIC_REVIEW_COUNT = 27;
const siteUrl = "https://thestudyzonelibrary.onrender.com";
const ogImageUrl = `${siteUrl}/og-image.webp`;

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Library",
  name: "The Study Zone Library",
  image: ogImageUrl,
  url: siteUrl,
  telephone: "+91 94221 55232",
  description: "Disciplined reading library and silent study room in Amravati with private study cubicles, discussion area, AC, Wi‑Fi, CCTV, and parking.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Badnera Road, behind Durga Motors, Sharda Vihar",
    addressLocality: "Amravati",
    addressRegion: "Maharashtra",
    postalCode: "444605",
    addressCountry: "IN",
  },
  areaServed: "Amravati",
};

const pillars = [
  { icon: VolumeX, title: "Silence as a service", copy: "The silent zone is treated as sacred. Phones on silent, headphones optional, ambient chatter kept to zero — because the deepest work happens when nothing is competing for your attention." },
  { icon: Users2, title: "Group Discussion Area", copy: "Make the most of our spacious outdoor area, thoughtfully designed for group discussions, collaborative learning, and exam preparation in a calm and refreshing setting." },
  { icon: LayoutGrid, title: "A desk that's yours", copy: "Numbered, dividered cubicles give you a small, familiar corner to return to. Consistency is quietly one of the most underrated study tools." },
  { icon: Leaf, title: "Open-Air Refreshment Area", copy: "A comfortable outdoor area for members to enjoy meals, snacks, and short breaks while taking a refreshing pause from their study sessions." },
  { icon: Wifi, title: "Free Wi‑Fi", copy: "Reliable high-speed Wi‑Fi to support online research, study resources, and digital coursework." },
  { icon: Thermometer, title: "Air Conditioning", copy: "Comfortable, climate-controlled interiors to help you focus through long study sessions." },
  { icon: Droplet, title: "RO Water Cooler", copy: "Clean drinking water available on-site through an RO-filtered water cooler." },
  { icon: Shield, title: "Security & CCTV", copy: "CCTV coverage and a secure premises to ensure member safety and protect personal belongings." },
  { icon: MapPin, title: "Parking", copy: "On-site parking available for members and visitors for convenience and peace of mind." },
];

function AboutPage() {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Disciplined Reading Library in Amravati | The Study Zone Library</title>
        <meta name="description" content="Disciplined reading library and silent study room in Amravati with private study cubicles, discussion areas, Wi‑Fi, AC, and a secure study environment for students." />
        <link rel="canonical" href={`${siteUrl}/about`} />
        <meta property="og:title" content="Disciplined Reading Library in Amravati | The Study Zone Library" />
        <meta property="og:description" content="Disciplined reading library and silent study room in Amravati with private study cubicles, discussion areas, Wi‑Fi, AC, and a secure study environment for students." />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:url" content={`${siteUrl}/about`} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <SiteHeader />

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pt-8 pb-8 md:pt-12 md:pb-12">
        <div className="grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">About the library</p>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-4 font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-balance">
                A disciplined reading library for serious study in Amravati.
              </h1>
            </Reveal>
          </div>
          <Reveal delay={180} className="md:col-span-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
             The Study Zone Library is a quiet study room in Amravati built for students who want a distraction-free study environment, trusted privacy, and a space that supports focused reading, deep prep, and consistent effort.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="mx-auto max-w-7xl px-6">
        <Reveal>
          <ImageCarousel
            images={[photo1, photo2, photo3, photo4]}
            alt="The Study Zone Library"
            className=""
          />
        </Reveal>
      </section>

      {/* PILLARS */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-end mb-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">WHY CHOOSE STUDY ZONE</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl text-balance">Everything you need to stay focused.</h2>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <article className="card-lift shell-card h-full rounded-lg p-8">
                <div className="flex items-center gap-4">
                  <span className="h-11 w-11 rounded-md bg-gold/10 flex items-center justify-center ring-1 ring-gold/30">
                    <p.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-serif text-2xl">{p.title}</h3>
                </div>
                <p className="mt-5 text-muted-foreground leading-relaxed">{p.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <GoogleAdBanner />

      {/* TRUST */}
      <section className="mx-auto max-w-7xl px-6 pb-12 md:pb-16">
        <Reveal className="shell-card rounded-2xl p-10 md:p-14">
          <div className="grid gap-8 md:grid-cols-[auto_1fr_auto] md:gap-10 md:items-center">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 md:h-6 md:w-6 fill-current" />)}
              </div>
              <p className="mt-3 font-serif text-5xl leading-none">{STATIC_RATING.toFixed(1)}</p>
              <p className="mt-4 text-sm text-muted-foreground">{STATIC_REVIEW_COUNT}+ Google reviews</p>
            </div>
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-balance">Trusted by the members who use us most.</h3>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Rated {STATIC_RATING.toFixed(1)} by {STATIC_REVIEW_COUNT}+ reviewers on Google — Amravati students who spend whole days here and keep coming back.
              </p>
            </div>
            <Button asChild size="lg" bg-gold text-primary-foreground hover:bg-gold-soft>
              <a href="https://maps.app.goo.gl/pyZQw9YWaBreDnDaA" target="_blank" rel="noreferrer" className="gap-2">
                Read Reviews <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-12 md:pb-16">
        <Reveal className="text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-balance">A room, and the discipline to use it.</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Come by, take a look around, and pick the desk that will become yours.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button asChild size="lg" bg-gold text-primary-foreground hover:bg-gold-soft>
              <Link to="/visit" className="gap-2">Plan your visit <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </Reveal>
      </section>

      <SiteFooter />
    </div>
  );
}

export default AboutPage;
