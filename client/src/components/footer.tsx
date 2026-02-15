import { Link } from "wouter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SiWhatsapp, SiFacebook, SiInstagram, SiYoutube } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: "#4A5F7F" }} data-testid="footer">
      <div className="max-w-[1200px] mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="font-bold text-2xl block mb-3" style={{ color: "#8B9D83" }}>
              VPP<span className="text-white"> Group</span>
            </span>
            <p className="text-white/70 text-sm leading-relaxed mb-5">
              Financial education that transforms families — from foundation to freedom.
            </p>
            <div className="flex gap-3">
              {[
                { icon: SiFacebook, label: "Facebook" },
                { icon: SiInstagram, label: "Instagram" },
                { icon: SiYoutube, label: "YouTube" },
                { icon: SiWhatsapp, label: "WhatsApp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                  className="w-9 h-9 rounded-md flex items-center justify-center bg-white/10 text-white/80 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/90">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Programs", href: "/programs" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <span className="text-white/60 text-sm cursor-pointer transition-colors" data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}>
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/90">Programs</h3>
            <nav className="flex flex-col gap-2">
              {["VPP for Adults", "EKNAAM for Children", "Workshops", "Coaching"].map((item) => (
                <Link key={item} href="/programs">
                  <span className="text-white/60 text-sm cursor-pointer transition-colors" data-testid={`link-footer-${item.toLowerCase().replace(/\s/g, "-")}`}>
                    {item}
                  </span>
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-white/90">Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-white/50 shrink-0" />
                <span className="text-white/60 text-sm">Pune, Maharashtra, India</span>
              </div>
              <a href="tel:+919999999999" className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-white/50 shrink-0" />
                <span className="text-white/60 text-sm">+91 99999 99999</span>
              </a>
              <a href="mailto:info@vppgroup.in" className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-white/50 shrink-0" />
                <span className="text-white/60 text-sm">info@vppgroup.in</span>
              </a>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-white/50 shrink-0" />
                <span className="text-white/60 text-sm">Mon-Sat: 10AM - 7PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 flex-wrap">
          <p className="text-white/40 text-xs">&copy; {new Date().getFullYear()} VPP Group. All rights reserved.</p>
          <div className="flex gap-4 flex-wrap">
            <span className="text-white/40 text-xs cursor-pointer">Privacy Policy</span>
            <span className="text-white/40 text-xs cursor-pointer">Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
