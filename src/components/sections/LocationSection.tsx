import { MapPin, Phone, MessageCircle, Clock, Instagram } from "lucide-react";
import { site, wa } from "@/config/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
const dirSrc = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`;

export default function LocationSection() {
  return (
    <section className="border-t border-line px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="10"
            eyebrow="Find Us"
            title={<>Shobhagpura.<br />Udaipur.</>}
            lede="Walk in, call ahead, or message us on WhatsApp — the fastest way to reach the club."
          />
          <ul className="mt-10">
            <li className="flex items-start gap-4 border-t border-line py-5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Address</p>
                <p className="mt-1 text-white/90">
                  {site.street ? `${site.street}, ` : ""}
                  {site.locality}
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4 border-t border-line py-5">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Phone</p>
                <a href={site.phoneHref} className="mt-1 block text-white/90 transition-colors hover:text-accent">
                  {site.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4 border-t border-line py-5">
              <MessageCircle className="mt-1 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">WhatsApp</p>
                <a
                  href={wa("Hi VS Fitness Club! I have an enquiry about membership.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-white/90 transition-colors hover:text-[#8ce0ac]"
                >
                  Message us — replies in minutes
                </a>
              </div>
            </li>
            {site.hours && (
              <li className="flex items-start gap-4 border-t border-line py-5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Opening Hours</p>
                  <ul className="mt-1">
                    {site.hours.map((h) => (
                      <li key={h.days} className="text-white/90">
                        {h.days}: <span className="text-mute">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )}
            <li className="flex items-start gap-4 border-y border-line py-5">
              <Instagram className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">Instagram</p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-white/90 transition-colors hover:text-accent"
                >
                  @vsfitness_udaipur
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <div className="relative min-h-[360px] flex-1 border border-line">
            <iframe
              title={`Map — ${site.name}, Shobhagpura, Udaipur`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale transition-all duration-700 hover:grayscale-0"
            />
          </div>
          <div className="mt-4">
            <Button href={dirSrc} external variant="ghost">
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}