import { createFileRoute } from "@tanstack/react-router";
import { Helmet } from 'react-helmet-async';
import { Link } from "@/lib/SimpleLink";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { InstagramBand } from "@/components/site/InstagramBand";
import { GoogleAdBanner } from "@/components/site/GoogleAdBanner";
import { Star, VolumeX, Users2, LayoutGrid, Leaf, MapPin, Wifi, Thermometer, Droplet, Shield, Clock, ArrowRight, Quote } from "lucide-react";
import hero from "@/assets/StudyZone3.webp";
import photo2 from "@/assets/StudyZone2.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Study Zone Library" },
      { name: "description", content: "A disciplined reading library in Amravati with silent zones, cubicles and a dedicated group discussion area. Rated 5.0 by members." },
      { property: "og:title", content: "The Study Zone Library — A Quiet Place to Focus in Amravati" },
      { property: "og:description", content: "Silent zones, organized cubicles, and a calm environment designed for people serious about studying." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const STATIC_RATING = 5.0;
const STATIC_REVIEW_COUNT = 27;
const siteUrl = "https://thestudyzonelibrary.onrender.com";
const ogImageUrl = `${siteUrl}/og-image.webp`;

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Study Zone Library",
  image: ogImageUrl,
  url: siteUrl,
  telephone: "+91 94221 55232",
  description: "Study room in Amravati and disciplined reading library with silent zones, private study cubicles, Wi‑Fi, AC, CCTV, parking, and a discussion area.",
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
  sameAs: ["https://maps.app.goo.gl/pyZQw9YWaBreDnDaA"],
};

const facilities = [
  { icon: VolumeX, title: "Silent Zone", copy: "A hushed floor where the only sound is the turn of a page — engineered for deep, uninterrupted focus." },
  { icon: Users2, title: "Group Discussion Area", copy: "Enjoy a dedicated open-air space where study groups can discuss concepts, solve problems, and prepare together in a comfortable and refreshing environment." },
  { icon: LayoutGrid, title: "Organized Cubicles", copy: "Personal, numbered desks with dividers — your own private corner every single visit." },
  { icon: Leaf, title: "Open-Air Refreshment Area", copy: "A dedicated outdoor space where members can enjoy meals, refreshments, and short breaks in a relaxing environment while staying connected to the library experience." },
  { icon: Wifi, title: "Free Wi‑Fi", copy: "High-speed internet across the library for quick research, downloads, and online learning." },
  { icon: Thermometer, title: "Air Conditioning", copy: "Climate-controlled interiors keep the space comfortable during long study sessions." },
  { icon: Droplet, title: "RO Water Cooler", copy: "RO-filtered drinking water is available so members can stay refreshed without leaving the premises." },
  { icon: Shield, title: "Security & CCTV", copy: "CCTV monitoring and secure access to help protect members and their belongings." },
  { icon: MapPin, title: "Parking", copy: "On-site parking for members and visitors, convenient and close to the entrance." },
];

const quotes = [
  { text: "The most peaceful place I've studied in — clean, organized, and genuinely quiet.", by: "a long-time member" },
  { text: "Separate silent zone and discussion area make a real difference to how much I get done.", by: "a regular member" },
  { text: "Something about the environment just keeps me coming back and staying disciplined.", by: "a member preparing for exams" },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Study Room in Amravati | The Study Zone Library</title>
        <meta name="description" content="Quiet study room and reading library in Amravati with private cubicles, silent zones, Wi‑Fi, AC, CCTV, and parking near Badnera Road." />
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta property="og:title" content="Study Room in Amravati | The Study Zone Library" />
        <meta property="og:description" content="Quiet study room and reading library in Amravati with private cubicles, silent zones, Wi‑Fi, AC, CCTV, and parking near Badnera Road." />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
      </Helmet>
      <SiteHeader />
      <main>
        <section className="mx-auto max-w-7xl px-6 pt-8 md:pt-12 lg:pt-16 pb-20 md:pb-28 lg:pb-36">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-gold">A disciplined reading library</p>
                <h1 className="mt-4 font-serif text-4xl md:text-6xl lg:text-7xl leading-tight text-balance">
                  Study room in Amravati for focused learning.
                </h1>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                  The Study Zone Library is a quiet study room in Amravati created for students who want a distraction-free study environment, private cubicles, and a disciplined reading library atmosphere that supports real momentum.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg" bg-gold text-white hover:bg-gold-soft>
                    <Link to="/visit">Plan Your Visit</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/about">Learn more about the library</Link>
                  </Button>
                </div>
                <div className="mt-8 flex flex-col gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-gold" />
                    <span>Rated {STATIC_RATING.toFixed(1)} by {STATIC_REVIEW_COUNT}+ members on Google</span>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="relative">
                  <img src={hero} alt="Reading desks and study space inside The Study Zone" width={1600} height={1000} loading="eager" className="w-full rounded-[2rem] border border-border/60 object-cover shadow-[0_30px_80px_rgba(0,0,0,0.16)]" />
                </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-10">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {facilities.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="h-full">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-gold">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-serif text-xl">{item.title}</h2>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <GoogleAdBanner />

        <section className="mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/70 p-3 shadow-[0_12px_60px_rgba(0,0,0,0.08)]">
                <img src={photo2} alt="A quiet study corner at The Study Zone" width={1600} height={900} loading="lazy" className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover" />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-gold">Why members return</p>
                <h2 className="mt-3 font-serif text-3xl md:text-4xl text-balance">A setting designed for discipline, not distraction.</h2>
                <p className="mt-4 text-lg leading-8 text-muted-foreground">
                  From silent study seating to an environment that encourages consistency, every detail is meant to make deep work easier.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.3rem] border border-border/60 bg-background/80 p-5">
                    <div className="flex items-center gap-2 text-gold">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-medium">Prime location</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">Easy to reach and calm from the moment you walk in.</p>
                  </div>
                  <div className="rounded-[1.3rem] border border-border/60 bg-background/80 p-5">
                    <div className="flex items-center gap-2 text-gold">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm font-medium">Flexible hours</span>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted-foreground">A routine that fits your exam prep and work schedule.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20">
          <div className="rounded-[2rem] border border-border/70 bg-card/70 px-8 py-12 shadow-[0_12px_60px_rgba(0,0,0,0.06)]">
            <Reveal>
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm uppercase tracking-[0.35em] text-gold">Member voices</p>
                  <h2 className="mt-3 font-serif text-3xl md:text-4xl text-balance">What students say when they walk in each day.</h2>
                </div>
                <Button asChild variant="outline" className="w-fit">
                  <Link to="/visit">Visit us today</Link>
                </Button>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {quotes.map((quote, index) => (
                <Reveal key={quote.by} delay={index * 90}>
                  <div className="h-full">
                    <div className="flex items-center gap-1 text-gold">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-4 text-base leading-8 text-muted-foreground">"{quote.text}"</p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-soft text-gold">
                        <Quote className="h-4 w-4" />
                      </div>
                      <p className="text-sm font-medium text-foreground">{quote.by}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <InstagramBand />
      </main>
      <SiteFooter />
    </div>
  );
}

export default HomePage;
