import { pricingPackages } from "../data/portfolio-content";
import { PageContainer } from "./PageContainer";
import { SectionHeading } from "./SectionHeading";

export function PricingSection() {
  return (
    <section className="bg-[var(--surface)] py-[clamp(76px,10vw,136px)]" id="harga">
      <PageContainer>
        <SectionHeading
          index="04 / Harga"
          title="Pilih sesuai kebutuhan Anda."
          description="Mulai dari halaman promosi hingga aplikasi untuk pekerjaan bisnis. Harga akhir mengikuti lingkup pekerjaan."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pricingPackages.map((pricingPackage, index) => {
            const message = `Halo Muhammad Aidil, saya tertarik dengan paket ${pricingPackage.name}. Saya ingin berdiskusi tentang kebutuhan saya.`;
            const whatsappHref = `https://wa.me/6289530900011?text=${encodeURIComponent(message)}`;

            return (
              <article
                className="flex min-w-0 flex-col border border-[var(--ink)] bg-white p-5 sm:p-6"
                data-reveal-item=""
                key={pricingPackage.name}
              >
                <span className="mb-8 font-[var(--font-mono)] text-xs text-[#625f54]">0{index + 1} / PAKET</span>
                <h3 className="font-[var(--font-display)] text-[clamp(25px,2.2vw,31px)] font-bold leading-[1.05] tracking-[-.045em]">
                  {pricingPackage.name}
                </h3>
                <p className="mt-4 font-[var(--font-mono)] text-[20px] font-bold leading-tight tracking-[-.04em]">
                  {pricingPackage.price}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[#514f47]">{pricingPackage.description}</p>
                <ul className="mt-6 grid gap-3 border-t border-[var(--border)] pt-5 text-sm">
                  {pricingPackage.features.map((feature) => (
                    <li className="flex gap-2" key={feature}>
                      <span aria-hidden="true" className="text-[#8a6f00]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <p className="mb-4 text-xs text-[#625f54]">Harga belum termasuk biaya domain dan hosting.</p>
                  <a
                    className="inline-flex min-h-12 w-full items-center justify-center border border-[var(--ink)] bg-[var(--accent)] px-4 text-center font-[var(--font-mono)] text-xs font-bold transition hover:-translate-y-0.5 hover:bg-[#d1b600] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink)]"
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tanya paket ↗
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
