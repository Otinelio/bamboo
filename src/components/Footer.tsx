import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Clock, MessageCircle } from "lucide-react";
import { BambooLogo } from "./BambooLogo";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <BambooLogo size={44} />
              <span className="font-serif text-2xl tracking-[0.15em]">BAMBOO</span>
            </div>
            <p className="mt-4 font-caps text-sm uppercase tracking-[0.15em] text-ivory/60">
              Luxe végétal · Cuisine fusion · Élégance calme
            </p>
            <div className="mt-5 flex gap-4">
              <a href="https://instagram.com" aria-label="Instagram" className="text-ivory/70 hover:text-gold">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" className="text-ivory/70 hover:text-gold">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-caps text-sm uppercase tracking-[0.15em] text-gold">Navigation</h4>
            <ul className="mt-4 space-y-2 text-sm text-ivory/80">
              {[
                { to: "/", label: "Home" },
                { to: "/menu", label: "Menu" },
                { to: "/gallery", label: "Gallery" },
                { to: "/reserve", label: "Reserve" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-caps text-sm uppercase tracking-[0.15em] text-gold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                Maison Mayaki, Adidogomé, Lomé, Togo
              </li>
              <li className="flex items-start gap-2">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
                Lun–Dim · 12h00–15h00 et 19h00–23h00
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle size={18} className="mt-0.5 shrink-0 text-gold" />
                <a href="https://wa.me/22890000000" className="hover:text-gold">
                  +228 XX XX XX XX
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-10 h-px w-full" style={{ backgroundColor: "rgba(200,169,106,0.2)" }} />
        <p className="text-center text-xs uppercase tracking-[0.15em] text-ivory/40">
          © 2025 BAMBOO — Maison Mayaki
        </p>
      </div>
    </footer>
  );
}