import { PageContainer } from "./PageContainer";

type ContactIconType = "email" | "whatsapp" | "github" | "linkedin";

function ContactIcon({ type }: { type: ContactIconType }) {
  return (
    <svg
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
    >
      {type === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      ) : type === "whatsapp" ? (
        <>
          <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5Z" />
          <path d="M9 8.5c.2 2.8 2.1 4.7 4.9 5.1l1.4-1.2 1.7.9c-.5 1.6-1.8 2.2-3.3 1.9-3.5-.7-6-3.2-6.7-6.5-.3-1.5.3-2.8 1.8-3.3l.9 1.7L9 8.5Z" />
        </>
      ) : type === "github" ? (
        <>
          <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.5M9 22v-3.5a3 3 0 0 0-.8-2.3C5.4 15.9 3 14.8 3 10a5 5 0 0 1 1.3-3.4A4.5 4.5 0 0 1 4.4 3s1-.3 3.6 1.4a13 13 0 0 1 8 0C18.6 2.7 19.6 3 19.6 3a4.5 4.5 0 0 1 .1 3.6A5 5 0 0 1 21 10c0 4.8-2.4 5.9-5.2 6.2a3 3 0 0 0-.8 2.3V22" />
        </>
      ) : (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 10v7M11 17v-7M11 13a3 3 0 0 1 6 0v4" />
          <circle cx="7" cy="7" r=".6" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

const whatsappMessage = "Halo Muhammad Aidil, saya ingin berdiskusi tentang proyek web.\n\nKebutuhan saya: ";
const whatsappChatHref = `https://wa.me/6289530900011?text=${encodeURIComponent(whatsappMessage)}`;

const contacts: { label: string; href: string; icon: ContactIconType; external?: boolean }[] = [
  { label: "muhammad.aidil09767@gmail.com", href: "mailto:muhammad.aidil09767@gmail.com", icon: "email" },
  { label: "WhatsApp: 089530900011 ↗", href: "https://wa.me/6289530900011", icon: "whatsapp", external: true },
  { label: "GitHub ↗", href: "https://github.com/MuhammadAidil-dev", icon: "github", external: true },
  { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/muhammad-aidil-71871233a", icon: "linkedin", external: true },
];

export function ContactSection() {
  return (
    <section className="bg-[var(--ink)] py-[clamp(72px,9vw,116px)] text-white" id="kontak">
      <PageContainer className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div data-reveal-item="">
          <p className="mb-6 inline-flex w-fit bg-[var(--accent)] px-[9px] py-[6px] font-[var(--font-mono)] text-xs uppercase tracking-[.075em] text-[var(--ink)]">
            08 / Kontak
          </p>
          <h2 className="max-w-[620px] font-[var(--font-display)] text-[clamp(38px,5.7vw,68px)] font-bold leading-[.99] tracking-[-.06em]">
            Mari wujudkan proyek web Anda.
          </h2>
        </div>
        <div data-reveal-item="" className="min-w-0 text-white/90">
          <p className="max-w-[38ch]">Saya terbuka untuk membahas pengembangan website, fitur baru, dan peluang kolaborasi.</p>
          <p className="mt-3.5 max-w-[38ch]">Kirim ringkasan kebutuhan Anda lewat email atau WhatsApp, atau lihat profil profesional saya.</p>
          <div className="mt-[26px] flex flex-wrap gap-x-6 gap-y-2.5">
            {contacts.map((contact) => (
              <a
                className={"inline-flex min-h-11 max-w-full items-center gap-2 font-[var(--font-mono)] text-[13px] underline underline-offset-4" + (contact.icon === "email" ? " basis-full" : "")}
                href={contact.href}
                key={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
              >
                <ContactIcon type={contact.icon} />
                <span className="min-w-0 break-all">{contact.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-[var(--accent)] bg-[var(--accent)] px-[19px] font-[var(--font-mono)] text-[13px] font-bold text-[var(--ink)] transition hover:-translate-y-0.5 hover:bg-[#d1b600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-sm:px-[13px] max-sm:text-[11px]"
              href={whatsappChatHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ContactIcon type="whatsapp" />
              Kirim chat WhatsApp ↗
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-[var(--accent)] px-[19px] font-[var(--font-mono)] text-[13px] font-bold transition hover:-translate-y-0.5 hover:bg-white hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white max-sm:px-[13px] max-sm:text-[11px]"
              href="mailto:muhammad.aidil09767@gmail.com"
            >
              <ContactIcon type="email" />
              Kirim email ↗
            </a>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

