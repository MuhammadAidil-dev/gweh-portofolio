"use client";

import { useEffect, useState } from "react";

const navigation = [
  { label: "Proyek", href: "#karya" },
  { label: "Layanan", href: "#layanan" },
  { label: "Harga", href: "#harga" },
  { label: "Profil", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export function PortfolioNavigation() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);
    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) {
            visibleSections.add(sectionId);
          } else {
            visibleSections.delete(sectionId);
          }
        });

        const currentSection = sections
          .filter((section) => visibleSections.has(section.id))
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0];

        setActiveSection(currentSection?.id ?? null);
      },
      { rootMargin: "-22% 0px -68% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigasi utama"
      className="flex items-center gap-[clamp(16px,3vw,38px)] text-sm max-md:w-full max-md:justify-between max-md:gap-1 max-md:text-xs"
    >
      {navigation.map((item) => {
        const sectionId = item.href.slice(1);
        const isActive = activeSection === sectionId;

        return (
          <a
            aria-current={isActive ? "location" : undefined}
            className="relative inline-flex min-h-11 items-center after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[var(--accent)] after:content-[''] after:transition-transform hover:after:scale-x-100 aria-[current=location]:font-bold aria-[current=location]:after:scale-x-100"
            href={item.href}
            key={item.href}
            onClick={() => setActiveSection(sectionId)}
          >
            {item.label}
          </a>
        );
      })}
      <a
        aria-label="Lihat atau unduh CV Muhammad Aidil"
        className="inline-flex min-h-10 shrink-0 items-center justify-center border border-[var(--ink)] bg-[var(--accent)] px-3 font-[var(--font-mono)] text-xs font-bold transition duration-150 hover:-translate-y-0.5 hover:bg-[#d1b600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
        href="/cv-muhammad-aidil.pdf"
        rel="noreferrer"
        target="_blank"
      >
        Lihat CV
      </a>
    </nav>
  );
}
