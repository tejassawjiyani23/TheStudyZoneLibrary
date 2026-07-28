import { Link } from "@/lib/SimpleLink";
import { Instagram, MapPin, Phone, Clock } from "lucide-react";
import { OpeningStatus } from "./OpeningStatus";

const INSTAGRAM_URL = "https://www.instagram.com/thestudy_zonelibrary";
const Whatsapp_URL = "https://wa.me/919422155232?text=Hello%20Study%20Zone%2C%20I%20would%20like%20to%20know%20more%20about%20your%20library.";

export function SiteFooter() {
  return (
    <footer className="mt-12 md:mt-16 border-t border-border/60 bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl">The Study Zone Library</p>
          <p className="mt-6 max-w-sm text-sm text-muted-foreground leading-relaxed">
            A disciplined, quiet reading library in Amravati — built for people
            who take their studying seriously.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Visit</p>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-gold shrink-0" /> Badnera Rd, behind Durga Motors, Sharda Vihar, Amravati 444605</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 text-gold shrink-0" /> <a href="tel:+919422155232" className="hover:text-foreground">+91 94221 55232</a></li>
            <li className="flex gap-2"><Clock className="h-4 w-4 mt-0.5 text-gold shrink-0" /><div><p className="font-medium text-foreground"><OpeningStatus openText="Open now" closedText="Closed now" /></p><p className="mt-1 text-muted-foreground">Open daily · 7:30 am – 10:30 pm</p></div></li>
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Explore</p>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
            <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
            <li><Link to="/visit" className="text-muted-foreground hover:text-foreground">Visit Us</Link></li>
            <li>
              <a href={Whatsapp_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} The Study Zone Library. All rights reserved.</p>
          <p>Call us: <a href="tel:+919422155232" className="text-muted-foreground hover:text-foreground">+91 94221 55232</a></p>
        </div>
      </div>
    </footer>
  );
}

export { INSTAGRAM_URL };
