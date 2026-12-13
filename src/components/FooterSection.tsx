import type { ProjectEnquiryType } from "../data/projects";
import { useStudioStore } from "../hooks/useScrollStore";
import { useSmoothScroll } from "./SmoothScrollProvider";

const EXPLORE_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_SERVICES: { label: string; enquiryType: ProjectEnquiryType }[] = [
  { label: "Living Room", enquiryType: "Living Room" },
  { label: "Bedroom", enquiryType: "Bedroom" },
  { label: "Modular Kitchen", enquiryType: "Modular Kitchen" },
  { label: "Office Interiors", enquiryType: "Office / Commercial" },
];

export function FooterSection() {
  const triggerEnquiryFocus = useStudioStore((s) => s.triggerEnquiryFocus);
  const { scrollTo, handleAnchorClick } = useSmoothScroll();

  return (
    <footer className="bg-[#2B231D] text-[#FAF7F2] pt-16 pb-10 px-4 sm:px-8">
      <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F2]/15">
        {/* Brand Column */}
        <div className="md:col-span-6 space-y-4">
          <a
            href="#hero"
            onClick={(e) => handleAnchorClick(e, "#hero")}
            className="inline-block font-serif-display text-3xl tracking-tight text-[#FAF7F2]"
          >
            Interior<span className="text-[#D99B72]">Scoop</span>
          </a>
          <p className="text-sm text-[#EFEAE2]/75 max-w-md leading-relaxed">
            Thoughtfully designed interiors for homes and workspaces - crafted
            with care, delivered with trust.
          </p>
        </div>

        {/* EXPLORE Links */}
        <div className="md:col-span-3 space-y-4">
          <h3 className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#D9B48F]">
            EXPLORE
          </h3>
          <ul className="space-y-2.5 text-sm">
            {EXPLORE_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-[#EFEAE2]/80 hover:text-[#FAF7F2] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICES Links (scroll to #contact & pre-select matching project type) */}
        <div className="md:col-span-3 space-y-4">
          <h3 className="font-mono-spec text-[10px] uppercase tracking-[0.2em] text-[#D9B48F]">
            SERVICES
          </h3>
          <ul className="space-y-2.5 text-sm">
            {FOOTER_SERVICES.map((srv) => (
              <li key={srv.label}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    triggerEnquiryFocus(srv.enquiryType);
                    scrollTo("#contact", "#contact");
                  }}
                  className="text-[#EFEAE2]/80 hover:text-[#FAF7F2] transition-colors"
                >
                  {srv.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-360 mx-auto pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono-spec text-[11px] text-[#EFEAE2]/60">
        <span>© 2026 Interior Scoop. All rights reserved.</span>
        <span>hello@interiorscoop.com · www.interiorscoop.com</span>
      </div>
    </footer>
  );
}
