import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { INSTAGRAM_URL } from "./SiteFooter";
import { ImageCarousel } from "./ImageCarousel";
import sz1 from "@/assets/StudyZone1.webp";
import sz2 from "@/assets/StudyZone2.webp";
import sz3 from "@/assets/StudyZone3.webp";
import sz4 from "@/assets/StudyZone4.webp";
import { Reveal } from "./Reveal";

export function InstagramBand({ compact = false }: { compact?: boolean }) {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-24 pb-8 md:pb-12">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end mb-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">@thestudy_zonelibrary</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl text-balance">Follow our journey.</h2>
          <p className="mt-3 max-w-lg text-muted-foreground">
            Quiet mornings, focused evenings, and the disciplined rhythm of a
            reading library — captured in glimpses from inside The Study Zone.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <Button asChild size="lg" bg-gold text-primary-foreground hover:bg-gold-soft>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="gap-2">
              <Instagram className="h-4 w-4" /> Follow on Instagram
            </a>
          </Button>
        </Reveal>
      </div>
      <Reveal>
        <ImageCarousel
          images={[sz1, sz2, sz3, sz4]}
          alt="Inside The Study Zone Library"
          className="max-w-2xl mx-auto"
        />
      </Reveal>
    </section>
  );
}

